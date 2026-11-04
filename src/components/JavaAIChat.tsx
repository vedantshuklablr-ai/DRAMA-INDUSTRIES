'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User as UserIcon, 
  Play, 
  Plus, 
  Check, 
  Info, 
  Star, 
  Tv, 
  RefreshCw,
  HelpCircle,
  Clapperboard
} from 'lucide-react';
import { TitleItem, AIChatMessage } from '@/types';
import { usePreferences } from '@/context/PreferencesContext';
import { useAuth } from '@/context/AuthContext';
import { formatRating } from '@/lib/utils';
import { OTTBadge } from './OTTBadge';

export const JavaAIChat: React.FC = () => {
  const { user } = useAuth();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = usePreferences();
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'init-1',
      sender: 'java-ai',
      text: `Hello ${user?.displayName || 'there'}! I am **JAVA AI — YOUR MOVIE COMPANION** at **DRAMA INDUSTRIES**.

I analyze cinematic storytelling, director styles, streaming availability and historical timelines across Marvel, Hollywood, Bollywood, and Tollywood.

What kind of cinema experience are you craving right now?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPrompts: [
        'Recommend movies like Interstellar',
        'Marvel movies in chronological order',
        'Best Hindi action movies',
        'Recommend something under two hours',
        'Show top rated Tollywood hits'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isLoading) return;

    const userMsg: AIChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          userPreferences: {
            industries: user?.industries,
            contentTypes: user?.contentTypes
          }
        })
      });

      if (!res.ok) throw new Error('API failed');

      const data = await res.json();
      const aiReply: AIChatMessage = {
        id: 'reply-' + Date.now(),
        sender: 'java-ai',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedTitles: data.recommendedTitles,
        suggestedPrompts: data.suggestedPrompts,
        streamingAdvice: data.streamingAdvice
      };

      setMessages(prev => [...prev, aiReply]);
    } catch (err) {
      const fallbackReply: AIChatMessage = {
        id: 'err-' + Date.now(),
        sender: 'java-ai',
        text: `I ran into an issue connecting to the central neural hub, but I can recommend checking out **Interstellar**, **RRR**, or **Avengers: Endgame**!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts: ['Recommend movies like Interstellar', 'Marvel movies in chronological order']
      };
      setMessages(prev => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] min-h-[550px] max-w-4xl mx-auto bg-[#10121a] border border-[#222638] rounded-2xl shadow-2xl overflow-hidden">
      
      {/* Chat Header */}
      <div className="px-5 py-4 bg-[#141722] border-b border-[#222638] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-electric-glow">
            <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-black text-white text-base tracking-wide">
                JAVA AI
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950 text-cyan-300 border border-cyan-700/50 px-2 py-0.5 rounded-full">
                YOUR MOVIE COMPANION
              </span>
            </div>
            <p className="text-xs text-gray-400">Intelligent Cinephile Recommendation Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMessages([
                {
                  id: 'init-fresh',
                  sender: 'java-ai',
                  text: 'Chat history cleared. What cinematic journey should we embark on next?',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  suggestedPrompts: ['Recommend movies like Interstellar', 'Marvel movies in chronological order']
                }
              ]);
            }}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors text-xs flex items-center gap-1.5"
            title="Reset conversation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 sm:gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'java-ai' && (
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-1 shadow-electric-glow">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-[85%] sm:max-w-[78%] space-y-3`}>
              {/* Message Bubble */}
              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-tr-none shadow-md'
                    : 'bg-[#181b26] text-gray-200 border border-[#252a3d] rounded-tl-none shadow-md'
                }`}
              >
                <div className="whitespace-pre-line prose-invert">
                  {msg.text}
                </div>
                <div className="text-[10px] text-gray-400 mt-2 text-right">
                  {msg.timestamp}
                </div>
              </div>

              {/* Streaming advice banner */}
              {msg.streamingAdvice && (
                <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-800/40 text-[11px] text-cyan-300 flex items-center gap-2">
                  <Tv className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{msg.streamingAdvice}</span>
                </div>
              )}

              {/* Interactive Movie Recommendation Cards */}
              {msg.recommendedTitles && msg.recommendedTitles.length > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Clapperboard className="w-3.5 h-3.5" />
                    Recommended Titles
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {msg.recommendedTitles.map((title) => {
                      const inWatchlist = isInWatchlist(title.id);
                      return (
                        <div
                          key={title.id}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-[#131622] border border-[#22283d] hover:border-cyan-400/50 transition-all hover:shadow-lg group"
                        >
                          <img
                            src={title.posterUrl}
                            alt={title.title}
                            className="w-12 h-16 object-cover rounded-md flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-bold text-xs truncate group-hover:text-cyan-400 transition-colors">
                              {title.title}
                            </h4>
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mt-0.5">
                              <span>{title.releaseYear}</span>
                              <span>•</span>
                              <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                                <Star className="w-2.5 h-2.5 fill-amber-400" />
                                {formatRating(title.rating)}
                              </span>
                            </div>
                            {title.ottAvailability?.[0] && (
                              <div className="mt-1">
                                <OTTBadge item={title.ottAvailability[0]} size="sm" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-col gap-1">
                            <Link
                              href={`/watch/${title.id}`}
                              className="w-7 h-7 rounded-full bg-cyan-400 text-black flex items-center justify-center hover:bg-cyan-300 transition-transform hover:scale-110 shadow-electric-glow"
                              title="Play"
                            >
                              <Play className="w-3 h-3 fill-black ml-0.5" />
                            </Link>
                            <button
                              onClick={() => inWatchlist ? removeFromWatchlist(title.id) : addToWatchlist(title.id)}
                              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                                inWatchlist ? 'bg-cyan-950 border-cyan-400 text-cyan-300' : 'bg-black/50 border-gray-700 text-gray-300 hover:text-white'
                              }`}
                              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
                            >
                              {inWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Prompts Suggestions */}
              {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {msg.suggestedPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-2.5 py-1 rounded-full bg-[#1e2233] hover:bg-cyan-950/70 hover:border-cyan-500/50 border border-[#2d334d] text-[11px] text-cyan-300 font-medium transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center flex-shrink-0 mt-1">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {/* Loading Spinner */}
        {isLoading && (
          <div className="flex gap-3 items-center">
            <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 text-cyan-400 flex items-center justify-center animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 bg-[#181b26] rounded-2xl rounded-tl-none border border-[#252a3d] text-xs text-cyan-300 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
              <span className="font-medium ml-1">JAVA AI is analyzing the cinematic catalogue...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-3 sm:p-4 bg-[#141722] border-t border-[#222638]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask JAVA AI (e.g. 'Recommend movies like Interstellar', 'Marvel timeline')..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            data-tv-focusable="true"
            className="flex-1 bg-[#1a1d2c] text-white placeholder-gray-500 text-xs sm:text-sm rounded-xl px-4 py-3 border border-[#2c324b] focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            data-tv-focusable="true"
            className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:bg-gray-800 disabled:text-gray-500 text-black font-extrabold text-sm flex items-center gap-2 transition-all shadow-electric-glow"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>

    </div>
  );
};
