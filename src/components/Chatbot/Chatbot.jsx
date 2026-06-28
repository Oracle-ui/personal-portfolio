import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import './Chatbot.css';

const predefinedQA = {
  "default": "Hi there! I'm Nana's AI Assistant. Ask me about his projects, skills, or contact info!",
  "tell me about nana": "Nana is an aspiring AI Engineer and Computer Science student. He is passionate about machine learning, research, and building intelligent digital solutions.",
  "projects": "Nana has built several awesome projects, including a Reminder App, a Grant Tracking Tool, an AI Salary Predictor, and a Job Insight Platform.",
  "certifications": "Nana holds certifications in Google AI Fundamentals and AI for Research and Insight.",
  "technologies": "Nana's tech stack includes Python, Flutter, FastAPI, JavaScript, React, TensorFlow, Scikit-Learn, Pandas, and more!",
  "contact": "You can reach Nana via email or connect with him on LinkedIn and X. Feel free to use the Contact Form below!",
  "internships": "Yes! Nana is actively seeking internship opportunities where he can apply his skills in software development and AI."
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: predefinedQA["default"], sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
    setInput('');

    // Simulate AI thinking
    setTimeout(() => {
      let botResponse = "I'm still learning! Could you try asking about Nana's projects, skills, or if he's available for internships?";
      
      const lowerInput = userMessage.toLowerCase();
      for (const [key, answer] of Object.entries(predefinedQA)) {
        if (key !== "default" && lowerInput.includes(key)) {
          botResponse = answer;
          break;
        }
      }

      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 600);
  };

  return (
    <>
      <motion.button
        className="chatbot-toggle glass"
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <MessageSquare size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window glass"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
          >
            <div className="chatbot-header">
              <div className="chatbot-title">
                <Bot size={20} className="chatbot-icon" />
                <span>AI Assistant</span>
              </div>
              <button className="chatbot-close" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message-wrapper ${msg.sender}`}>
                  <div className={`message-bubble ${msg.sender}`}>
                    {msg.sender === 'bot' ? <Bot size={14} className="msg-icon" /> : <User size={14} className="msg-icon" />}
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} className="send-btn">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
