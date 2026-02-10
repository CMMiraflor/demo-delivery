import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SupportChat() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { text: 'Hello! Welcome to KaeruBox support. How can I help you today?', sender: 'agent', time: '10:30 AM' }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, sender: 'user', time: 'Now' }]);
      setMessage('');
      
      // Simulate agent response
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          text: 'Thank you for your message. An agent will respond shortly.', 
          sender: 'agent', 
          time: 'Now' 
        }]);
      }, 1000);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button 
            onClick={() => navigate('/kaeru/help-center')}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-full bg-primary-kaeru flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-sm">support_agent</span>
            </div>
            <div>
              <h1 className="text-sm font-bold">KaeruBox Support</h1>
              <p className="text-xs text-green-600 dark:text-green-400">Online</p>
            </div>
          </div>
          <div className="size-10"></div>
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] ${msg.sender === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`p-3 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-primary-kaeru text-white rounded-br-none' 
                    : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-bl-none'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
                <p className="text-xs text-gray-400 mt-1 px-2">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Message Input */}
      <footer className="sticky bottom-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="max-w-md mx-auto flex gap-2">
          <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors">
            <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">add</span>
          </button>
          <input 
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-slate-700 border-none rounded-full text-sm focus:ring-2 focus:ring-primary-kaeru/20 outline-none"
          />
          <button 
            onClick={handleSend}
            className="size-10 flex items-center justify-center rounded-full bg-primary-kaeru hover:bg-red-600 transition-colors"
          >
            <span className="material-symbols-outlined text-white">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
