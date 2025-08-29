import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Bot, User, Loader2, RotateCcw, Copy, Check } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([
    { 
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you today?", 
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    // Check if API key is configured
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      const errorMessage = { 
        id: Date.now(),
        text: "⚠️ **API Key Missing**\n\nPlease configure your Gemini API key:\n1. Create a `.env` file in your project root\n2. Add: `VITE_GEMINI_API_KEY=your_api_key_here`\n3. Get your API key from [Google AI Studio](https://aistudio.google.com/)", 
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    const userMessage = { 
      id: Date.now(),
      text: input.trim(), 
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input.trim();
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: currentInput }] }]
          })
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      const botReply = result?.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, but I'm having trouble processing your request right now.";
      
      const botMessage = { 
        id: Date.now() + 1,
        text: botReply, 
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("API Error:", error);
      const errorMessage = { 
        id: Date.now() + 1,
        text: "I'm sorry, I'm experiencing some technical difficulties. Please try again in a moment.", 
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      // Refocus input after sending
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      { 
        id: 1,
        text: "Hello! I'm your AI assistant. How can I help you today?", 
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  const copyToClipboard = async (text, messageId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3 sm:p-4 shadow-xl border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center">
              <Bot size={16} className="sm:hidden text-white" />
              <Bot size={20} className="hidden sm:block text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold">AI Assistant</h1>
              <p className="text-blue-100 text-xs sm:text-sm hidden sm:block">Powered by Gemini</p>
            </div>
          </div>
          
          <button
            onClick={clearChat}
            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-200"
            title="Clear conversation"
          >
            <RotateCcw size={14} className="sm:hidden" />
            <RotateCcw size={16} className="hidden sm:block" />
            <span className="text-xs sm:text-sm hidden sm:block">Clear</span>
          </button>
        </div>
      </header>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-4 sm:space-y-6 max-w-7xl mx-auto w-full">
        {messages.length === 1 && (
          <div className="text-center text-gray-500 mt-8 sm:mt-20 px-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <Bot size={24} className="sm:hidden text-white" />
              <Bot size={32} className="hidden sm:block text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-2">Welcome to AI Assistant</h2>
            <p className="text-base sm:text-lg text-gray-500 mb-4 sm:mb-6">Start a conversation and let's explore ideas together!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
              <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-xs sm:text-sm font-medium text-gray-700">💡 Ask me anything</p>
                <p className="text-xs text-gray-500 mt-1">From creative writing to problem solving</p>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-xs sm:text-sm font-medium text-gray-700">🧠 Get explanations</p>
                <p className="text-xs text-gray-500 mt-1">Complex topics made simple</p>
              </div>
            </div>
          </div>
        )}
        
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} group px-2 sm:px-0`}>
            <div className={`flex items-start space-x-2 sm:space-x-3 max-w-[85%] sm:max-w-xs md:max-w-md lg:max-w-2xl ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              {/* Avatar */}
              <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                  : 'bg-gradient-to-br from-gray-600 to-gray-700'
              }`}>
                <User size={12} className={`sm:hidden text-white ${msg.sender === 'user' ? 'block' : 'hidden'}`} />
                <Bot size={12} className={`sm:hidden text-white ${msg.sender === 'bot' ? 'block' : 'hidden'}`} />
                <User size={16} className={`hidden sm:block text-white ${msg.sender === 'user' ? 'block' : 'hidden'}`} />
                <Bot size={16} className={`hidden sm:block text-white ${msg.sender === 'bot' ? 'block' : 'hidden'}`} />
              </div>
              
              {/* Message Bubble */}
              <div className={`relative px-3 sm:px-4 py-2 sm:py-3 rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' 
                  : 'bg-white text-gray-800 border border-gray-100'
              }`}>
                {msg.sender === 'bot' ? (
                  <div className="prose prose-xs sm:prose-sm max-w-none leading-relaxed text-sm sm:text-base">
                    <ReactMarkdown
                      components={{
                        // Enhanced headings with colors
                        h1: ({children}) => <h1 className="text-lg sm:text-xl font-bold text-blue-700 mb-2 sm:mb-3 border-b-2 border-blue-200 pb-1">{children}</h1>,
                        h2: ({children}) => <h2 className="text-base sm:text-lg font-bold text-indigo-600 mb-2 mt-3">{children}</h2>,
                        h3: ({children}) => <h3 className="text-sm sm:text-base font-semibold text-purple-600 mb-1 sm:mb-2 mt-2">{children}</h3>,
                        
                        // Enhanced paragraphs
                        p: ({children}) => <p className="text-gray-700 mb-2 leading-relaxed">{children}</p>,
                        
                        // Colorful bullet points and numbered lists
                        ul: ({children}) => <ul className="space-y-1 sm:space-y-2 mb-3 ml-2">{children}</ul>,
                        ol: ({children}) => <ol className="space-y-1 sm:space-y-2 mb-3 ml-2 list-none">{children}</ol>,
                        li: ({children, index, ordered}) => {
                          if (ordered) {
                            return (
                              <li className="flex items-start space-x-2">
                                <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                                  {(index || 0) + 1}
                                </span>
                                <span className="text-gray-700 leading-relaxed">{children}</span>
                              </li>
                            );
                          }
                          return (
                            <li className="flex items-start space-x-2">
                              <span className="text-blue-500 font-bold text-base mt-0.5">•</span>
                              <span className="text-gray-700 leading-relaxed">{children}</span>
                            </li>
                          );
                        },
                        
                        // Strong text with colors
                        strong: ({children}) => <strong className="font-semibold text-blue-700">{children}</strong>,
                        
                        // Emphasized text
                        em: ({children}) => <em className="text-purple-600 font-medium">{children}</em>,
                        
                        // Code blocks
                        code: ({children, inline}) => {
                          if (inline) {
                            return <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-xs sm:text-sm font-mono">{children}</code>;
                          }
                          return <pre className="bg-gray-50 border-l-4 border-blue-400 p-3 rounded-r-lg text-xs sm:text-sm font-mono overflow-x-auto"><code className="text-gray-800">{children}</code></pre>;
                        },
                        
                        // Blockquotes
                        blockquote: ({children}) => (
                          <blockquote className="border-l-4 border-indigo-400 bg-indigo-50 pl-4 py-2 my-3 rounded-r-lg">
                            <div className="text-indigo-800">{children}</div>
                          </blockquote>
                        ),
                        
                        // Tables
                        table: ({children}) => (
                          <div className="overflow-x-auto my-3">
                            <table className="min-w-full border-collapse border border-gray-300 rounded-lg">{children}</table>
                          </div>
                        ),
                        th: ({children}) => <th className="border border-gray-300 bg-blue-50 px-3 py-2 text-left font-semibold text-blue-800 text-sm">{children}</th>,
                        td: ({children}) => <td className="border border-gray-300 px-3 py-2 text-sm text-gray-700">{children}</td>,
                        
                        // Links
                        a: ({children, href}) => <a href={href} className="text-blue-600 hover:text-blue-800 underline font-medium" target="_blank" rel="noopener noreferrer">{children}</a>
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">{msg.text}</div>
                )}
                
                {/* Timestamp and Actions */}
                <div className={`flex items-center justify-between mt-1 sm:mt-2 pt-1 sm:pt-2 border-t ${
                  msg.sender === 'user' ? 'border-blue-400/30' : 'border-gray-200'
                }`}>
                  <span className={`text-xs ${
                    msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'
                  }`}>
                    {formatTime(msg.timestamp)}
                  </span>
                  
                  {msg.sender === 'bot' && (
                    <button
                      onClick={() => copyToClipboard(msg.text, msg.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 hover:bg-gray-100 rounded"
                      title="Copy message"
                    >
                      {copiedMessageId === msg.id ? (
                        <Check size={14} className="text-green-500" />
                      ) : (
                        <Copy size={14} className="text-gray-400" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-3 max-w-xs md:max-w-md lg:max-w-2xl">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-md border border-gray-100">
                <div className="flex items-center space-x-3">
                  <Loader2 size={16} className="animate-spin text-blue-500" />
                  <span className="text-gray-600 text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 sm:p-4 bg-white/80 backdrop-blur border-t border-gray-200/50 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end space-x-2 sm:space-x-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                className="w-full border-2 border-gray-200 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 pr-12 sm:pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 resize-none text-sm sm:text-base"
                placeholder="Type your message... (Enter to send)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                rows={1}
                style={{
                  minHeight: '2.5rem',
                  maxHeight: '6rem',
                  height: 'auto'
                }}
                onInput={(e) => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px';
                }}
              />
              <div className="absolute right-2 sm:right-4 bottom-2 sm:bottom-3 flex items-center space-x-1 sm:space-x-2">
                <span className="text-xs text-gray-400 hidden sm:block">{input.length}</span>
                {input.length > 1000 && (
                  <span className="text-xs text-orange-500 font-medium">Long</span>
                )}
              </div>
            </div>
            
            <button
              className={`p-2 sm:p-3 rounded-2xl font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center ${
                isLoading || input.trim() === ''
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
              }`}
              onClick={handleSend}
              disabled={isLoading || input.trim() === ''}
              title="Send message"
            >
              {isLoading ? (
                <Loader2 size={16} className="sm:hidden animate-spin" />
              ) : (
                <Send size={16} className="sm:hidden" />
              )}
              {isLoading ? (
                <Loader2 size={20} className="hidden sm:block animate-spin" />
              ) : (
                <Send size={20} className="hidden sm:block" />
              )}
            </button>
          </div>
          
          <div className="mt-2 sm:mt-3 flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <span className="hidden sm:block">💡 Tip: Use Shift+Enter for new lines</span>
              <span className="sm:hidden">💡 Shift+Enter for lines</span>
              {messages.length > 1 && (
                <span className="hidden sm:block">💬 {messages.length - 1} message{messages.length > 2 ? 's' : ''} sent</span>
              )}
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs">Connected</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Smooth scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}

export default App;