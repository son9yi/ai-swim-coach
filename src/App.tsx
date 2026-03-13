/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Waves, User, Info, RefreshCw, ChevronRight, Droplets, MessageSquare, BookOpen, Trash2, Dumbbell, X, History, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { getGeminiChatResponseStream, type ChatMessage } from './services/geminiService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { COMMON_CONSULTATIONS } from './constants/consultations';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [input, setInput] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Freestyle');
  const [selectedLevel, setSelectedLevel] = useState('Beginner');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showCases, setShowCases] = useState(false);
  const [showRecentPanel, setShowRecentPanel] = useState(false);
  const [showEndSummary, setShowEndSummary] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [recentQuestions, setRecentQuestions] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('recentQuestions');
    if (saved) {
      try {
        setRecentQuestions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse recent questions", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('recentQuestions', JSON.stringify(recentQuestions));
  }, [recentQuestions]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addRecentQuestion = (q: string) => {
    if (!q.trim()) return;
    setRecentQuestions(prev => {
      const filtered = prev.filter(item => item !== q);
      return [q, ...filtered].slice(0, 6);
    });
  };

  const clearRecentQuestions = () => {
    setRecentQuestions([]);
  };

  const handleRecommendTraining = () => {
    const levelLabel = levels.find(l => l.id === selectedLevel)?.label || selectedLevel;
    const styleLabel = swimStyles.find(s => s.id === selectedStyle)?.label || selectedStyle;
    const prompt = `오늘의 ${levelLabel} ${styleLabel} 추천 훈련 루틴을 알려주세요. 워밍업, 기술 드릴, 메인 세트, 쿨다운을 포함해서 상세하게 짜주세요.`;
    handleSubmit(undefined, prompt);
  };

  const swimStyles = [
    { id: 'Freestyle', label: '자유형', icon: '🏊' },
    { id: 'Backstroke', label: '배영', icon: '🦦' },
    { id: 'Breaststroke', label: '평영', icon: '🐸' },
    { id: 'Butterfly', label: '접영', icon: '🦋' },
  ];

  const levels = [
    { id: 'Beginner', label: '초급', icon: '🌱' },
    { id: 'Intermediate', label: '중급', icon: '🌿' },
    { id: 'Advanced', label: '상급', icon: '🌳' },
  ];

  const handleSubmit = async (e?: React.FormEvent, overrideInput?: string) => {
    e?.preventDefault();
    const messageToSend = overrideInput || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg = messageToSend.trim();
    if (!overrideInput) setInput('');
    addRecentQuestion(userMsg);
    setIsLoading(true);
    setError(null);
    setShowCases(false);
    setShowEndSummary(false);

    const newUserMessage: ChatMessage = { role: 'user', parts: [{ text: userMsg }] };
    const currentMessages = [...messages, newUserMessage];
    setMessages(currentMessages);

    try {
      const styleLabel = swimStyles.find(s => s.id === selectedStyle)?.label || selectedStyle;
      const levelLabel = levels.find(l => l.id === selectedLevel)?.label || selectedLevel;
      
      // Add a model message with loading text that we'll update with the stream
      const modelMsg: ChatMessage = { role: 'model', parts: [{ text: '분석 중...' }] };
      setMessages(prev => [...prev, modelMsg]);

      await getGeminiChatResponseStream(
        userMsg,
        styleLabel,
        levelLabel,
        currentMessages,
        (currentFullText) => {
          setMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = { 
              role: 'model', 
              parts: [{ text: currentFullText }] 
            };
            return updated;
          });
        }
      );
    } catch (err: any) {
      setError(err.message);
      // Remove the empty model message if it failed
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCaseSelect = (question: string, style: string) => {
    setSelectedStyle(style);
    setShowCases(false);
    setShowEndSummary(false);
    handleSubmit(undefined, question);
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    setInput('');
    setShowEndSummary(false);
  };

  const handleEndConversation = () => {
    setMessages([]);
    setError(null);
    setInput('');
    setShowEndSummary(true);
  };

  const quickExamples = [
    { label: "자유형 숨쉬기가 힘들어요", question: "자유형 숨쉬기가 힘들어요", icon: "🌬️" },
    { label: "자유형에서 다리가 가라앉아요", question: "자유형에서 다리가 가라앉아요", icon: "⚓" },
    { label: "발차기를 해도 앞으로 안 나가요", question: "발차기를 해도 앞으로 안 나가요", icon: "🚀" },
    { label: "팔이 금방 지쳐요", question: "팔이 너무 빨리 지쳐요", icon: "💪" },
    { label: "자유형 호흡 타이밍이 안 맞아요", question: "자유형 호흡 타이밍이 안 맞아요", icon: "⏱️" },
    { label: "평영 타이밍이 이상해요", question: "평영 타이밍이 이상해요", icon: "🐸" },
    { label: "평영 킥이 잘 안 나가요", question: "평영 킥이 잘 안 나가요", icon: "🦵" },
    { label: "접영이 너무 힘들어요", question: "접영이 너무 힘들어요", icon: "🦋" },
    { label: "배영에서 물이 코로 들어와요", question: "배영에서 물이 코로 들어와요", icon: "🦦" },
    { label: "자유형 스트로크가 짧아요", question: "자유형 스트로크가 짧아요", icon: "📏" },
    { label: "킥을 해도 속도가 안 나요", question: "킥을 해도 속도가 안 나요", icon: "⚡" },
    { label: "수영하면 숨이 너무 차요", question: "수영하면 숨이 너무 차요", icon: "😮‍💨" }
  ];

  return (
    <div className="min-h-screen bg-aquatic-bg text-[#1A2E44] font-sans selection:bg-blue-200 flex flex-col">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[30%] h-[30%] bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-2xl mx-auto w-full px-6 py-12 flex flex-col gap-8">
        {/* 1. App Title & 2. Short description */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 bg-white rounded-2xl shadow-xl shadow-primary/10 border border-blue-50 mb-2">
            <Waves className="text-primary" size={32} />
          </div>
          <h1 className="text-4xl font-black text-blue-900 tracking-tight">AI Swim Coach</h1>
          <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-xs">나만의 개인 AI 수영 코치</p>
          <p className="text-blue-700/60 max-w-md mx-auto text-[11px] sm:text-sm leading-relaxed pt-2 whitespace-nowrap">
            수영 실력 향상을 위한 맞춤형 조언과 훈련법을 제공합니다
          </p>
        </div>

        {/* 3. Settings (Level & Style) */}
        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-blue-50 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest whitespace-nowrap">레벨</span>
            <div className="flex flex-wrap gap-2">
              {levels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all border",
                    selectedLevel === level.id 
                      ? "bg-primary text-white border-primary shadow-sm" 
                      : "bg-white text-blue-400 border-blue-50 hover:border-blue-100"
                  )}
                >
                  {level.icon} {level.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-t border-blue-50/50 pt-3">
            <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest whitespace-nowrap">영법</span>
            <div className="flex flex-wrap gap-2">
              {swimStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all border",
                    selectedStyle === style.id 
                      ? "bg-primary text-white border-primary shadow-sm" 
                      : "bg-white text-blue-400 border-blue-50 hover:border-blue-100"
                  )}
                >
                  {style.icon} {style.label}
                </button>
              ))}
            </div>
          </div>
        </div>


        {/* 4. "자주 하는 질문 보기" & "오늘의 추천 훈련" & "최근 질문 보기" buttons */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <button
              type="button"
              onClick={() => setShowCases(!showCases)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary/10 rounded-2xl text-sm font-black hover:bg-primary hover:text-white hover:border-primary shadow-lg shadow-primary/5 transition-all active:scale-95 w-full sm:w-auto justify-center"
            >
              <BookOpen size={18} /> 자주 하는 질문 보기
            </button>
            <button
              type="button"
              onClick={handleRecommendTraining}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white border-2 border-primary rounded-2xl text-sm font-black hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-95 w-full sm:w-auto justify-center"
            >
              <Dumbbell size={18} /> 오늘의 추천 훈련
            </button>
            <button
              type="button"
              onClick={() => setShowRecentPanel(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-400 border-2 border-blue-50 rounded-2xl text-sm font-black hover:border-blue-200 shadow-lg shadow-blue-500/5 transition-all active:scale-95 w-full sm:w-auto justify-center"
            >
              <History size={18} /> 최근 질문 보기
            </button>
          </div>

          {/* Quick help cards (Hidden behind toggle) */}
          <AnimatePresence>
            {showCases && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="w-full overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1">
                  {quickExamples.map((ex, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        handleSubmit(undefined, ex.question);
                        setShowCases(false);
                      }}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border border-blue-50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all group text-left"
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">{ex.icon}</span>
                      <span className="text-xs font-bold text-blue-900 leading-tight">{ex.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 5. Chat conversation area (Conditional) */}
        {(messages.length > 0 || isLoading) && (
          <div className="space-y-8 pt-4 border-t border-blue-50">
            <div className="flex items-center justify-between border-b border-blue-100 pb-4 mb-6">
              <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest">대화 내용</h3>
              <button 
                onClick={clearChat}
                className="text-[10px] font-bold text-red-400 hover:text-red-600 uppercase tracking-widest"
              >
                대화 초기화
              </button>
            </div>

            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex w-full gap-4",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div className="flex-shrink-0">
                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm border",
                    msg.role === 'user' 
                      ? "bg-blue-50 text-primary border-blue-100" 
                      : "bg-white text-primary border-blue-50"
                  )}>
                    <User size={20} />
                  </div>
                </div>
                <div className={cn(
                  "max-w-[85%] rounded-2xl p-5 shadow-sm relative",
                  msg.role === 'user' 
                    ? "bg-primary text-white rounded-tr-none" 
                    : "bg-white text-blue-900 rounded-tl-none border border-blue-50"
                )}>
                  <div className={cn(
                    "prose max-w-none text-sm md:text-base leading-relaxed",
                    msg.role === 'user' ? "prose-invert" : "prose-blue"
                  )}>
                    {msg.role === 'model' && msg.parts[0].text === '분석 중...' ? (
                      <div className="flex items-center gap-4">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="text-[10px] text-blue-400 font-black uppercase tracking-widest">분석 중...</span>
                      </div>
                    ) : (
                      <div className="markdown-body">
                        <Markdown>{msg.parts[0].text}</Markdown>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            <div ref={scrollRef} />
          </div>
        )}

        {/* 6. Chat input field */}
        <div className="pt-6 border-t border-blue-100 space-y-2">
          <p className="text-[11px] font-bold text-blue-400/80 ml-1">수영하면서 생긴 고민을 자유롭게 물어보세요.</p>
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <div className="flex-1 relative group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="예: 자유형 숨쉬기가 힘들어요"
                className="w-full max-h-48 min-h-[60px] p-5 bg-white border-2 border-blue-50 focus:border-primary/20 rounded-2xl outline-none transition-all resize-none text-sm shadow-sm group-hover:shadow-md block"
                rows={1}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className={cn(
                "h-[60px] px-6 rounded-2xl transition-all flex items-center justify-center shadow-xl active:scale-95 flex-shrink-0",
                isLoading || !input.trim() 
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                  : "bg-primary text-white hover:bg-primary/90 shadow-primary/20"
              )}
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </main>

      {/* Recent Questions Panel */}
      <AnimatePresence>
        {showRecentPanel && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-blue-900/20 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[80vh] border border-blue-50"
            >
              <div className="p-8 border-b border-blue-50 flex items-center justify-between bg-gradient-to-r from-blue-50/50 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl text-primary">
                    <History size={20} />
                  </div>
                  <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest">최근 질문 기록</h3>
                </div>
                <button 
                  onClick={() => setShowRecentPanel(false)} 
                  className="p-2 hover:bg-blue-50 rounded-full text-blue-300 hover:text-blue-500 transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 overflow-y-auto flex-1 space-y-3 custom-scrollbar">
                {recentQuestions.length > 0 ? (
                  recentQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        handleSubmit(undefined, q);
                        setShowRecentPanel(false);
                      }}
                      className="w-full p-5 bg-blue-50/30 hover:bg-blue-50 border border-blue-100/50 rounded-2xl text-left text-sm font-bold text-blue-900 transition-all active:scale-[0.98] group flex items-center justify-between"
                    >
                      <span className="line-clamp-2">{q}</span>
                      <ChevronRight size={16} className="text-blue-200 group-hover:text-primary transition-colors" />
                    </button>
                  ))
                ) : (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                      <MessageSquare className="text-blue-200" size={32} />
                    </div>
                    <p className="text-xs font-bold text-blue-300 uppercase tracking-widest">최근 질문이 없습니다</p>
                  </div>
                )}
              </div>
              
              {recentQuestions.length > 0 && (
                <div className="p-6 bg-gray-50/50 border-t border-blue-50">
                  <button
                    onClick={() => {
                      clearRecentQuestions();
                      setShowRecentPanel(false);
                    }}
                    className="w-full py-4 bg-white text-red-400 border-2 border-red-50 rounded-2xl text-xs font-black hover:bg-red-50 hover:border-red-100 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Trash2 size={16} /> 전체 삭제
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[90] w-12 h-12 bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-center hover:bg-primary/90 transition-all active:scale-90 border border-white/20"
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 text-center">
        <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent mb-8" />
        <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.3em]">© 2026 AI Swim Coach</p>
      </footer>
    </div>
  );
}
