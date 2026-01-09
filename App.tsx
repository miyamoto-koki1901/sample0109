
import React, { useState, useCallback, useRef } from 'react';
import { GeminiService } from './services/geminiService';
import { AnalysisResult, ChatMessage } from './types';
import AnalysisCard from './components/AnalysisCard';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const gemini = new GeminiService();

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    try {
      const result = await gemini.analyzePresentation(url);
      setAnalysis(result);
      // Auto-populate chat context
      setMessages([
        {
          role: 'model',
          text: `Hi! I've analyzed "${result.title}". You can ask me anything about its content, design, or how to improve it.`,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze. Please ensure the link is public or provide more context.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || chatLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setChatLoading(true);

    try {
      const response = await gemini.chatAboutSlides([], inputValue);
      const modelMsg: ChatMessage = {
        role: 'model',
        text: response.text || "I'm sorry, I couldn't process that.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMsg]);
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      console.error(error);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <i className="fas fa-file-powerpoint text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              SlideSense AI
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500">
            Powered by Gemini 3 Flash
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-12 space-y-12">
        {/* URL Input Section */}
        <section className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Master Your Presentations
          </h2>
          <p className="text-slate-600 text-lg mb-8">
            Paste your Google Slides link or presentation topic to get instant feedback on content, design, and engagement.
          </p>
          <form onSubmit={handleAnalyze} className="relative group">
            <input
              type="text"
              placeholder="Paste Google Slides link or describe your topic..."
              className="w-full pl-6 pr-32 py-4 bg-white border-2 border-slate-200 rounded-2xl shadow-sm focus:border-blue-500 focus:outline-none transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:bg-slate-300 transition-colors flex items-center gap-2"
            >
              {loading ? (
                <i className="fas fa-circle-notch fa-spin"></i>
              ) : (
                <>
                  <i className="fas fa-bolt"></i>
                  <span>Analyze</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            {!analysis && !loading && (
              <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-3xl p-12 text-center text-blue-700">
                <i className="fas fa-cloud-upload-alt text-5xl mb-4 opacity-50"></i>
                <p className="text-xl font-medium">Your analysis will appear here</p>
                <p className="text-sm opacity-70 mt-2">Try pasting the link you provided in the prompt!</p>
              </div>
            )}

            {loading && (
              <div className="space-y-4 animate-pulse">
                <div className="h-48 bg-slate-200 rounded-2xl w-full"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-32 bg-slate-200 rounded-2xl"></div>
                  <div className="h-32 bg-slate-200 rounded-2xl"></div>
                </div>
              </div>
            )}

            {analysis && <AnalysisCard data={analysis} />}
          </div>

          {/* Chat Sidebar */}
          <aside className="lg:col-span-1 h-[600px] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden sticky top-24">
            <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <i className="fas fa-comment-dots text-blue-600"></i> AI Assistant
              </h3>
              <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="h-full flex items-center justify-center text-center p-6 text-slate-400">
                  <p>Start an analysis to chat about your slides</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                    m.role === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 text-slate-800'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 rounded-2xl px-4 py-2">
                    <i className="fas fa-ellipsis text-slate-400 animate-pulse"></i>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t bg-slate-50">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask a question..."
                  className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || chatLoading}
                  className="absolute right-2 top-2 bottom-2 px-3 text-blue-600 hover:text-blue-800 disabled:text-slate-300 transition-colors"
                >
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </form>
          </aside>
        </div>
      </main>

      {/* Floating Action Button (Optional/Footer) */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <div>© 2024 SlideSense AI • Built with Gemini 3</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
