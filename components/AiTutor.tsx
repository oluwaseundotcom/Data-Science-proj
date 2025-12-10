import React, { useState, useEffect, useRef } from 'react';
import { generateTutorResponse } from '../services/geminiService';
import { ChatMessage, IrisFlower } from '../types';

interface AiTutorProps {
  currentStep: string;
  data: IrisFlower[] | null;
  className?: string;
}

export const AiTutor: React.FC<AiTutorProps> = ({ currentStep, data, className }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial greeting based on step
  useEffect(() => {
    const greetings: Record<string, string> = {
      INTRODUCTION: "Hi! I'm your Data Science Tutor. I'm here to guide you through building a simple classification project. Ready to start?",
      DATA_LOADING: "Great! In data science, the first step is always getting the data. Click the 'Load Iris Dataset' button to pull in our sample data.",
      DATA_INSPECTION: "Now that we have data, we need to understand it. Look at the table. What do you think 'Sepal' and 'Petal' mean?",
      VISUALIZATION: "Data tables are hard to read. Charts are better! Try changing the X and Y axes to see if you can spot clusters of colors.",
      ANALYSIS: "You've visualized the data! Based on the charts, which species looks easiest to identify? Ask me anything about the patterns you found."
    };

    const text = greetings[currentStep] || "How can I help you today?";
    
    setMessages(prev => [
      ...prev,
      { role: 'model', text, timestamp: Date.now() }
    ]);
  }, [currentStep]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await generateTutorResponse(input, data);

    setMessages(prev => [...prev, { role: 'model', text: responseText, timestamp: Date.now() }]);
    setLoading(false);
  };

  return (
    <div className={`flex flex-col bg-white border-l border-slate-200 shadow-xl ${className}`}>
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <h2 className="font-semibold text-slate-700">AI Tutor</h2>
        </div>
        <span className="text-xs text-slate-400">Gemini 2.5 Flash</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm
                ${msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                }`}
            >
              {msg.text.split('\n').map((line, i) => (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-slate-500 px-4 py-3 rounded-2xl rounded-bl-none border border-slate-200 text-sm italic">
              Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 border border-slate-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-full p-2 transition-colors w-10 h-10 flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};