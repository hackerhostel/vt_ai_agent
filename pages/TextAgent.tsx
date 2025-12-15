import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse, Chat } from '@google/genai';
import { Send, Bot, User as UserIcon, Loader2, Info } from 'lucide-react';
import { useJobs } from '../contexts/JobsContext';
import { useCompany } from '../contexts/CompanyContext';
import { Message, ToolCallArgs } from '../types';
import { bookTransportJobTool, validateAddressTool } from '../services/geminiTools';

const TextAgent: React.FC = () => {
  const { addJob } = useJobs();
  const { systemInstruction } = useCompany();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the VT Transport AI Agent. I can help you book shipments or answer questions about our services.' }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Gemini Instance
  const ai = useRef(new GoogleGenAI({ apiKey: process.env.API_KEY })).current;
  const chatSession = useRef<Chat | null>(null);

  useEffect(() => {
    // Initialize Chat with dynamic system instructions
    chatSession.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        tools: [{ functionDeclarations: [bookTransportJobTool, validateAddressTool] }],
      },
    });
  }, [ai, systemInstruction]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading || !chatSession.current) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      let result = await chatSession.current.sendMessage({ message: userText });
      let response = result as GenerateContentResponse;
      
      // Handle Function Calls Loop
      while (response.functionCalls && response.functionCalls.length > 0) {
        let toolResponses: any[] = [];
        
        for (const call of response.functionCalls) {
          if (call.name === 'bookTransportJob') {
            const args = call.args as unknown as ToolCallArgs;
            const newId = addJob(args);
            
            toolResponses.push({
              functionResponse: {
                name: 'bookTransportJob',
                response: { result: `Booking successful. Job ID: ${newId}. Inform the user.` },
                id: call.id,
              }
            });
          } else if (call.name === 'validateAddress') {
             const address = call.args['address'] as string;
             // Mock Google Maps Validation Logic
             // In a real app, you would fetch from Google Places API here.
             const isValid = address.length > 5; // Simple mock check
             const mockFormatted = isValid ? `${address} (Verified)` : address;
             
             toolResponses.push({
                functionResponse: {
                    name: 'validateAddress',
                    response: { 
                        isValid: isValid,
                        formattedAddress: mockFormatted,
                        message: isValid ? "Address found." : "Address not found."
                    },
                    id: call.id
                }
             });
          }
        }
        
        // Send tool response back to model
        result = await chatSession.current.sendMessage({ message: toolResponses });
        response = result as GenerateContentResponse;
      }

      // Final text response
      setMessages(prev => [...prev, { role: 'model', text: response.text || "I've processed your request." }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please try again.", isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">VT Transport Agent</h3>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
              Online
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-blue-600 transition-colors">
            <Info size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-blue-100 text-blue-600'}`}>
                {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
              </div>
              <div 
                className={`p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : msg.isError 
                        ? 'bg-red-50 text-red-600 border border-red-200 rounded-tl-none'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
           <div className="flex w-full justify-start">
            <div className="flex gap-3">
              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-blue-600" />
                <span className="text-sm text-slate-500">Thinking...</span>
              </div>
            </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="relative flex items-center gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message..."
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={loading}
            />
            <button 
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors"
            >
                <Send size={18} />
            </button>
        </div>
        <p className="text-xs text-center text-slate-400 mt-2">
            AI can make mistakes. Please verify important information.
        </p>
      </div>
    </div>
  );
};

export default TextAgent;