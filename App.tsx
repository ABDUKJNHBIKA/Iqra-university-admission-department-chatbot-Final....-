
import React, { useState, useEffect, useRef } from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { Message, Role } from './types';
import { retrieveContext } from './services/ragService';
import { generateAnswer } from './services/geminiService';
import { UniversityIcon, BotIcon } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'bot',
      text: 'Hello! I am an AI assistant for Iqra University. How can I help you today?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      text: query,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const context = retrieveContext(query);
      const botResponseText = await generateAnswer(context, query);
      
      const botMessage: Message = {
        id: crypto.randomUUID(),
        role: 'bot',
        text: botResponseText,
      };
      setMessages((prev) => [...prev, botMessage]);

    } catch (err) {
      const errorMessage = 'Sorry, I encountered an error. Please check your API key or try again later.';
      setError(errorMessage);
      const botErrorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'bot',
        text: errorMessage,
      };
      setMessages((prev) => [...prev, botErrorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-800 text-white font-sans">
      <header className="bg-gray-900 p-4 shadow-md flex items-center space-x-4">
        <div className="bg-blue-600 p-2 rounded-lg">
          <UniversityIcon />
        </div>
        <div>
            <h1 className="text-xl font-bold">Iqra University AI Assistant</h1>
            <p className="text-sm text-gray-400">Your guide to University information</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <div className="space-y-4">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isLoading && (
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-blue-600 rounded-full flex-shrink-0">
                <BotIcon />
              </div>
              <div className="bg-gray-700 rounded-lg p-3 max-w-lg animate-pulse">
                <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="p-4 bg-gray-900/80 backdrop-blur-sm sticky bottom-0">
        {error && <p className="text-red-400 text-center text-sm mb-2">{error}</p>}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;
