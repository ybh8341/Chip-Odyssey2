import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { getGeminiExplanation, generateQuizForStage } from '../services/geminiService';
import { ChipStage, ChatMessage, QuizQuestion } from '../types';

interface AITutorProps {
  currentStage: ChipStage;
}

const AITutor: React.FC<AITutorProps> = ({ currentStage }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizQuestion | null>(null);
  const [quizState, setQuizState] = useState<'idle' | 'loading' | 'answered'>('idle');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial greeting when stage changes
  useEffect(() => {
    setMessages([{
      role: 'model',
      text: `你好！我是你的芯片向导。关于"${currentStage.title}"，你有什么想问的吗？或者我可以考考你！`
    }]);
    setQuiz(null);
    setQuizState('idle');
    setSelectedOption(null);
  }, [currentStage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await getGeminiExplanation(currentStage.title, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  const handleStartQuiz = async () => {
    if (quizState === 'loading') return;
    setQuizState('loading');
    setQuiz(null);
    setSelectedOption(null);
    
    const newQuiz = await generateQuizForStage(currentStage.title);
    if (newQuiz) {
      setQuiz(newQuiz);
      setQuizState('idle'); // Ready to show
    } else {
      setQuizState('idle');
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，生成题目失败了，请稍后再试。' }]);
    }
  };

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return; // Already answered
    setSelectedOption(index);
    setQuizState('answered');
  };

  return (
    <div className="flex flex-col h-full bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2 text-cyan-400 font-bold">
          <Bot size={20} />
          <span>AI 芯片专家</span>
        </div>
        <button 
          onClick={handleStartQuiz}
          disabled={quizState === 'loading'}
          className="text-xs px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded-full text-white transition-colors flex items-center gap-1"
        >
           <Sparkles size={12} /> {quizState === 'loading' ? '出题中...' : '我要挑战'}
        </button>
      </div>

      {/* Content Area (Chat or Quiz) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {quiz ? (
          <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 animate-fadeIn">
            <h3 className="font-bold text-white mb-3 text-lg">📝 知识挑战</h3>
            <p className="text-slate-200 mb-4">{quiz.question}</p>
            <div className="space-y-2">
              {quiz.options.map((option, idx) => {
                let btnClass = "w-full text-left p-3 rounded-lg transition-all border ";
                if (selectedOption === null) {
                   btnClass += "bg-slate-800 border-slate-600 hover:bg-slate-600 hover:border-slate-500 text-slate-200";
                } else {
                   if (idx === quiz.correctAnswerIndex) {
                     btnClass += "bg-green-600/20 border-green-500 text-green-200";
                   } else if (idx === selectedOption) {
                     btnClass += "bg-red-600/20 border-red-500 text-red-200";
                   } else {
                     btnClass += "bg-slate-800 border-slate-700 text-slate-500";
                   }
                }
                
                return (
                  <button 
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    className={btnClass}
                    disabled={selectedOption !== null}
                  >
                    {String.fromCharCode(65 + idx)}. {option}
                  </button>
                )
              })}
            </div>
            {selectedOption !== null && (
               <div className="mt-4 p-3 bg-slate-800 rounded border-l-4 border-blue-500 text-sm text-slate-300 animate-slideUp">
                 <span className="font-bold text-blue-400">解析：</span> {quiz.explanation}
                 <div className="mt-2 text-right">
                    <button onClick={() => setQuiz(null)} className="text-xs text-slate-400 underline hover:text-white">回到聊天</button>
                 </div>
               </div>
            )}
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-slate-700 text-slate-200 rounded-bl-none border border-slate-600'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-slate-800 border-t border-slate-700">
        <div className="flex gap-2 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={quiz ? "请先完成测试..." : "问问关于这步的问题..."}
            disabled={loading || !!quiz}
            className="flex-1 bg-slate-900 text-white rounded-full px-4 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim() || !!quiz}
            className="p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : <Send size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
