import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, HelpCircle, CornerDownLeft } from 'lucide-react';
import { ChatMessage, Lecture } from '../types';

interface StudyChatProps {
  lecture: Lecture;
}

export const StudyChat: React.FC<StudyChatProps> = ({ lecture }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I'm your AI Study Assistant for "${lecture.title}". Ask me any questions, request real-world examples, or ask me to explain a concept simpler!`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (questionText?: string) => {
    const textToSend = questionText || input.trim();
    if (!textToSend || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/lecture-qa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lectureTitle: lecture.title,
          summary: lecture.summary,
          lectureNotesMarkdown: lecture.lectureNotesMarkdown,
          targetLanguage: lecture.outputLanguage,
          userQuestion: textToSend,
          chatHistory: messages.slice(-6),
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch response');
      }

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer || "I'm sorry, I couldn't process that question right now.",
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error in study chat:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Apologies, I encountered an error retrieving the answer. Please try asking again.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs flex flex-col h-[520px]">
      
      {/* Header */}
      <div className="p-4 bg-gray-50/80 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 flex items-center gap-2">
              <span>Ask AI Lecture Tutor</span>
              <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100">
                Gemini 3.6
              </span>
            </h3>
            <p className="text-[11px] text-gray-500">Informed specifically by this lecture's notes, formulas & concepts</p>
          </div>
        </div>
      </div>

      {/* Suggested Questions Pill Row */}
      {lecture.suggestedQuestions && lecture.suggestedQuestions.length > 0 && (
        <div className="p-3 bg-gray-50 border-b border-gray-100 overflow-x-auto flex items-center gap-2 no-scrollbar">
          <span className="text-[11px] font-semibold text-gray-500 shrink-0 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-amber-500" /> Suggested:
          </span>
          {lecture.suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={isTyping}
              className="px-2.5 py-1 rounded-full bg-white hover:bg-gray-100 text-gray-700 text-[11px] whitespace-nowrap border border-gray-200 transition-colors shrink-0 cursor-pointer shadow-2xs"
            >
              {q}
            </button>
          ))}
          <button
            onClick={() => handleSend("List all formulas, functions, and keyboard shortcuts mentioned in this video")}
            disabled={isTyping}
            className="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-[11px] whitespace-nowrap border border-indigo-200 transition-colors shrink-0 cursor-pointer shadow-2xs"
          >
            📊 Extract All Formulas & Shortcuts
          </button>
        </div>
      )}

      {/* Messages Thread */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-3 ${
              m.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-indigo-600 border border-gray-200'
              }`}
            >
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-gray-50 text-gray-800 border border-gray-200 rounded-tl-none font-sans'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-indigo-600 bg-indigo-50/60 p-3 rounded-xl border border-indigo-100 w-fit">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
            <span>AI Tutor is analyzing lecture notes...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white border-t border-gray-200 flex items-center gap-2"
      >
        <input
          type="text"
          placeholder="Ask about formulas, shortcuts, concepts, or request step-by-step examples..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isTyping}
          className="flex-1 bg-gray-50 text-gray-900 text-xs px-3.5 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:bg-white focus:border-indigo-500 placeholder:text-gray-400"
        />

        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors cursor-pointer shadow-xs"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
