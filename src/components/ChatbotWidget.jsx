import { useState, useRef, useEffect } from 'react';
import { Send, CheckCircle, Sparkles } from 'lucide-react';
import { callGeminiAPI } from '../lib/chatbot-agent';

export default function ChatbotWidget({ doctor, onLeadSaved }) {
  const [messages, setMessages] = useState([]);
  const [apiHistory, setApiHistory] = useState([]); // format: {role: 'user'|'model', text: string}
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize chat when component mounts
  useEffect(() => {
    const initChat = async () => {
      setIsLoading(true);
      const initialPrompt = "Hello! I would like to book an appointment or leave a message.";
      setMessages([{ id: Date.now() + 1, sender: 'user', text: initialPrompt }]);

      const { reply } = await callGeminiAPI(doctor, [], initialPrompt);

      setMessages([{ id: Date.now(), sender: 'ai', text: reply }]);
      setApiHistory([
        { role: 'user', text: initialPrompt },
        { role: 'model', text: reply }
      ]);
      setIsLoading(false);
    };

    if (messages.length === 0) {
      initChat();
    }
  }, [doctor, messages.length]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userText = inputMessage;
    setInputMessage('');

    // Add user message to UI
    const newUserMsg = { id: Date.now(), sender: 'user', text: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setIsLoading(true);

    // Call API with history
    const { reply, leadData } = await callGeminiAPI(doctor, apiHistory, userText);

    // Add model message to UI
    setMessages(prev => [...prev, { id: Date.now(), sender: 'ai', text: reply }]);

    // Update API History
    setApiHistory(prev => [
      ...prev,
      { role: 'user', text: userText },
      { role: 'model', text: reply }
    ]);

    setIsLoading(false);

    // Handle lead saving
    if (leadData && !leadSaved) {
      if (onLeadSaved) {
        onLeadSaved(leadData);
      }
      setLeadSaved(true);
    }
  };

  return (
    <div id="chat-section" className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col flex-grow min-h-[400px] overflow-hidden">
      <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <h3 className="font-bold text-slate-800">
            Chat with AI Assistant
          </h3>
        </div>
        <div className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
          <Sparkles className="w-3 h-3" /> AI Active
        </div>
      </div>

      <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50/50">
        {leadSaved && (
          <div className="bg-green-100 border border-green-200 text-green-800 px-4 py-2 rounded-lg flex items-center gap-2 text-sm justify-center mb-4">
            <CheckCircle className="w-4 h-4" /> Your details have been saved
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${
              msg.sender === 'user'
                ? 'bg-primary text-white rounded-tr-none'
                : 'bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30 text-slate-800 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading}
          className="flex-grow rounded-full border-slate-200 bg-slate-50 px-4 py-2 focus:ring-primary focus:border-primary disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="bg-secondary hover:bg-secondary-light text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
