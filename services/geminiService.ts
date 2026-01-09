
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async analyzePresentation(context: string): Promise<AnalysisResult> {
    const response = await this.ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are a professional presentation consultant. Analyze the following presentation content or link description and provide a structured JSON response. 
      Content: ${context}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            tone: { type: Type.STRING },
            audienceEngagement: { type: Type.STRING },
          },
          required: ["title", "summary", "keyPoints", "suggestions", "tone", "audienceEngagement"]
        }
      }
    });

    try {
      return JSON.parse(response.text || '{}');
    } catch (e) {
      console.error("Failed to parse analysis result", e);
      throw new Error("Invalid response format from AI");
    }
  }

  async chatAboutSlides(history: { role: string, parts: { text: string }[] }[], message: string) {
    const chat = this.ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: "You are an expert presentation advisor. The user is asking questions about a specific slide deck or presentation topic. Provide clear, concise, and actionable advice.",
      }
    });

    // Note: We're simulating a simplified chat flow for this demo 
    // using direct model generation if history isn't perfectly formatted
    return await chat.sendMessage({ message });
  }
}
