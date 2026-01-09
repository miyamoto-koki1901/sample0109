
import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisCardProps {
  data: AnalysisResult;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">{data.title}</h2>
        <div className="flex gap-4 text-sm opacity-90">
          <span className="flex items-center gap-1">
            <i className="fas fa-bullhorn"></i> {data.tone}
          </span>
          <span className="flex items-center gap-1">
            <i className="fas fa-users"></i> {data.audienceEngagement}
          </span>
        </div>
      </div>
      
      <div className="p-8 space-y-8">
        <section>
          <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <i className="fas fa-align-left text-blue-500"></i> Executive Summary
          </h3>
          <p className="text-slate-600 leading-relaxed">{data.summary}</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <i className="fas fa-star text-yellow-500"></i> Key Insights
            </h3>
            <ul className="space-y-3">
              {data.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600">
                  <span className="bg-blue-50 text-blue-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <i className="fas fa-lightbulb text-orange-500"></i> Recommendations
            </h3>
            <ul className="space-y-3">
              {data.suggestions.map((suggestion, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600">
                  <i className="fas fa-check-circle text-green-500 mt-1"></i>
                  {suggestion}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;
