import React, { useState, useRef, useEffect } from 'react';

// Chatbot Component
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "👋 Hello! I'm the Thiran360AI assistant. How can I help you today? You can ask me about our services, products, company info, or anything else!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [showNotification, setShowNotification] = useState(true);

  // Knowledge base containing all website content
  const knowledgeBase = {
    company: {
      name: "Thiran360AI",
      description: "A global software powerhouse where innovation meets excellence.",
      story: "The name 'Thiran' symbolizes talent and ability. '360' represents our all-encompassing approach to development. 'AI' reflects our commitment to creating forward-thinking, transformative experiences.",
      vision: "To become a global leader in intelligent digital transformation.",
      mission: "To craft future-ready experiences by blending creativity, technology, and strategy.",
      values: ["Innovation", "Excellence", "Client-Centric", "Integrity"],
      branches: ["Gobichettipalayam", "Gobi Arts & Science", "Chennai", "Bengaluru"],
      stats: {
        projects: "60+",
        partnerships: "40+",
        teamMembers: "48+",
        years: "5+"
      }
    },
    services: [
      {
        name: "Web Development",
        description: "Responsive and scalable web applications built using React, Next.js, and Tailwind CSS.",
        details: "We build modern, high-performance websites and web applications."
      },
      {
        name: "Mobile Apps",
        description: "Cross-platform apps built with Flutter and React Native for seamless mobile experiences.",
        details: "Native and hybrid mobile applications for iOS and Android."
      },
      {
        name: "IoT Solutions",
        description: "Smart systems including GPS tracking, home automation, and industrial control.",
        details: "Home automation, smart monitoring systems, GPS tracking solutions."
      },
      {
        name: "Backend & DevOps",
        description: "RESTful APIs, database integration, Docker, Kubernetes, and CI/CD pipelines.",
        details: "Cloud infrastructure, deployment automation, and backend development."
      },
      {
        name: "Digital Marketing",
        description: "Data-driven strategies including SEO, SEM, and social media campaigns.",
        details: "SEO optimization, social media marketing, content strategy."
      }
    ],
    products: {
      iot: [
        "Home and Industry Automation",
        "Smart Monitoring System",
        "GPS Tracking & Automation"
      ],
      webApps: [
        "Capture360",
        "Ecom360",
        "Shine Laptops",
        "Kovais Beauty",
        "Spoken Hindi Academy",
        "Sithi Masala",
        "Coding Boss",
        "MSR Automation",
        "Ruby Wellness",
        "Thiran CRM",
        "Thiran POS Billing"
      ],
      mobileApps: [
        "Ecom360 Mobile",
        "Kovais Beauty App",
        "Thiran Mail",
        "Kaykar Logistics",
        "Thiran POS Mobile",
        "Thiran Attendance"
      ]
    },
    clients: [
      "MSR", "Kovais Beauty", "Shine", "Kaykar",
      "Spoken Hindi Academy", "Sithi", "Coding Boss", "Ruby Wellness"
    ],
    partnerships: [
      "AWS Partner (Advanced Partner)",
      "Microsoft Azure (Cloud Provider)",
      "Oracle (Gold Level Partner)",
      "CodingBoss (Tech Partner)"
    ],
    internships: [
      "Web Development",
      "Mobile App Development",
      "MERN Stack",
      "Full Stack",
      "IoT Development",
      "Cloud & DevOps"
    ],
    contact: {
      branches: ["Gobichettipalayam", "Gobi Arts & Science", "Chennai", "Bengaluru"],
      email: "contact@thiran360ai.com",
      phone: "+91 XXXXXXXXXX"
    }
  };

  // Function to find best response
  const getResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    // Check for greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! 👋 How can I assist you today?";
    }
    
    // Check for company info
    if (input.includes('company') || input.includes('about') || input.includes('thiran')) {
      return `**Thiran360AI**\n\n${knowledgeBase.company.description}\n\n**Our Story:** ${knowledgeBase.company.story}\n**Vision:** ${knowledgeBase.company.vision}\n**Mission:** ${knowledgeBase.company.mission}\n**Values:** ${knowledgeBase.company.values.join(', ')}\n**Branches:** ${knowledgeBase.company.branches.join(', ')}`;
    }
    
    // Check for services
    if (input.includes('service') || input.includes('what do you do') || input.includes('offer')) {
      const servicesList = knowledgeBase.services.map(s => `• **${s.name}:** ${s.description}`).join('\n');
      return `**Our Services:**\n\n${servicesList}\n\nYou can also ask about specific services like "Tell me about web development" or "What is IoT solutions?"`;
    }
    
    // Check for specific services
    for (const service of knowledgeBase.services) {
      if (input.includes(service.name.toLowerCase())) {
        return `**${service.name}**\n\n${service.details}\n\n${service.description}`;
      }
    }
    
    // Check for products
    if (input.includes('product') || input.includes('solution') || input.includes('app')) {
      return `**Our Products & Solutions:**\n\n**IoT Solutions:**\n${knowledgeBase.products.iot.map(p => `• ${p}`).join('\n')}\n\n**Web Applications:**\n${knowledgeBase.products.webApps.map(p => `• ${p}`).join('\n')}\n\n**Mobile Apps:**\n${knowledgeBase.products.mobileApps.map(p => `• ${p}`).join('\n')}`;
    }
    
    // Check for clients
    if (input.includes('client') || input.includes('customer') || input.includes('who uses')) {
      return `**Our Clients:**\n\n${knowledgeBase.clients.map(c => `• ${c}`).join('\n')}\n\nWe work with industry leaders across various sectors.`;
    }
    
    // Check for stats
    if (input.includes('stat') || input.includes('number') || input.includes('project')) {
      return `**Our Achievements:**\n\n• ${knowledgeBase.company.stats.projects} Projects Completed\n• ${knowledgeBase.company.stats.partnerships} Global Partnerships\n• ${knowledgeBase.company.stats.teamMembers} Expert Team Members\n• ${knowledgeBase.company.stats.years} Years of Excellence`;
    }
    
    // Check for partnerships
    if (input.includes('partner') || input.includes('aws') || input.includes('microsoft')) {
      return `**Our Technology Partners:**\n\n${knowledgeBase.partnerships.map(p => `• ${p}`).join('\n')}`;
    }
    
    // Check for internships
    if (input.includes('intern') || input.includes('career') || input.includes('job')) {
      return `**Internship Programs:**\n\n${knowledgeBase.internships.map(i => `• ${i}`).join('\n')}\n\nWe offer hands-on training and real project experience.`;
    }
    
    // Check for contact
    if (input.includes('contact') || input.includes('location') || input.includes('branch')) {
      return `**Contact Information:**\n\n**Branches:**\n${knowledgeBase.contact.branches.map(b => `• ${b}`).join('\n')}\n\n**Email:** ${knowledgeBase.contact.email}\n**Phone:** ${knowledgeBase.contact.phone}\n\nVisit our contact section for more details!`;
    }
    
    // Check for pricing
    if (input.includes('price') || input.includes('cost') || input.includes('rate')) {
      return "Pricing varies based on project requirements. Please contact our sales team for a customized quote.";
    }
    
    // Check for help
    if (input.includes('help') || input.includes('what can you do')) {
      return "I can help you with:\n• Company information\n• Our services\n• Products & solutions\n• Client portfolio\n• Statistics & achievements\n• Partnership details\n• Internship programs\n• Contact information\n\nJust ask me anything!";
    }
    
    // Default response
    const responses = [
      "I'm not sure I understand. Could you rephrase your question?",
      "That's an interesting question! Can you ask about our services, products, or company?",
      "I specialize in answering questions about Thiran360AI. Try asking about our services, products, or company information.",
      "Feel free to ask me about our web development services, IoT solutions, mobile apps, or any other aspect of Thiran360AI!"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const response = getResponse(input);
      const botMessage = { type: 'bot', text: response };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 300);
      setShowNotification(false);
    }
  }, [isOpen]);

  return (
    <>
      <style>{`
        /* Floating Button - Large and Clear */
        .chatbot-button {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 75px;
          height: 75px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 15px 35px rgba(99, 102, 241, 0.6);
          transition: all 0.3s ease;
          z-index: 10000;
          animation: float 3s ease-in-out infinite;
          overflow: visible;
        }

        .chatbot-button:hover {
          transform: scale(1.15);
          box-shadow: 0 20px 45px rgba(99, 102, 241, 0.8);
          animation: floatHover 1s ease-in-out infinite;
        }

        .chatbot-button img {
          width: 45px;
          height: 45px;
          filter: brightness(0) invert(1);
          transition: transform 0.3s ease;
        }

        .chatbot-button:hover img {
          transform: scale(1.1) rotate(15deg);
        }

        /* Notification - Large and Clear - FIXED ALIGNMENT */
        .notification {
          position: absolute;
          top: -60px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          padding: 12px 20px;
          border-radius: 25px;
          font-size: 1rem;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.5);
          animation: notificationPulse 2s ease-in-out infinite, slideInNotification 0.5s ease-out;
          pointer-events: none;
          display: ${showNotification ? 'block' : 'none'};
          text-align: center;
          min-width: 120px;
          z-index: 10001;
        }

        .notification::before {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          border: 8px solid transparent;
          border-top-color: #ef4444;
        }

      

        /* Chat Window - Larger and More Visible */
        .chatbot-window {
          position: fixed;
          bottom: 120px;
          right: 30px;
          width: 420px;
          height: 580px;
          background: white;
          border-radius: 25px;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.35);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 9999;
          transform: ${isOpen ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)'};
          opacity: ${isOpen ? '1' : '0'};
          pointer-events: ${isOpen ? 'auto' : 'none'};
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 3px solid rgba(99, 102, 241, 0.2);
        }

        /* Header with Gradient */
        .chatbot-header {
          background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
          color: white;
          padding: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .chatbot-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
          animation: shimmer 3s infinite;
        }

        .chatbot-header h3 {
          margin: 0;
          font-size: 1.3rem;
          font-weight: 700;
          text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .chatbot-header small {
          display: block;
          margin-top: 5px;
          opacity: 0.9;
          font-size: 0.9rem;
          text-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }

        .close-btn {
          background: rgba(255, 255, 255, 0.25);
          border: none;
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          font-size: 18px;
          font-weight: bold;
          backdrop-filter: blur(5px);
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.4);
          transform: rotate(90deg) scale(1.1);
          box-shadow: 0 4px 12px rgba(255,255,255,0.3);
        }

        /* Messages Area - Enhanced Visibility */
        .chatbot-messages {
          flex: 1;
          padding: 25px;
          overflow-y: auto;
          background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
          position: relative;
        }

        /* Custom Scrollbar */
        .chatbot-messages::-webkit-scrollbar {
          width: 8px;
        }

        .chatbot-messages::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.05);
          border-radius: 4px;
        }

        .chatbot-messages::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 4px;
        }

        .message {
          margin-bottom: 20px;
          max-width: 90%;
          animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .message.user {
          margin-left: auto;
        }

        .message-content {
          padding: 16px 20px;
          border-radius: 22px;
          font-size: 1rem;
          line-height: 1.6;
          white-space: pre-line;
          word-break: break-word;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .message.bot .message-content {
          background: white;
          border: 2px solid rgba(99, 102, 241, 0.15);
          color: #1f2937;
          border-top-left-radius: 8px;
          border-left: 5px solid #6366f1;
        }

        .message.user .message-content {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border-top-right-radius: 8px;
          border-right: 5px solid #4f46e5;
          box-shadow: 0 5px 20px rgba(99, 102, 241, 0.3);
        }

        .typing-indicator {
          display: flex;
          gap: 6px;
          padding: 16px 20px;
          background: white;
          border: 2px solid rgba(99, 102, 241, 0.15);
          border-radius: 22px;
          border-top-left-radius: 8px;
          width: fit-content;
          box-shadow: 0 3px 12px rgba(0,0,0,0.08);
        }

        .typing-dot {
          width: 10px;
          height: 10px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 50%;
          animation: typing 1.6s infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        /* Quick Questions - Enhanced */
        .quick-questions {
          padding: 20px;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border-top: 2px solid rgba(99, 102, 241, 0.15);
        }

        .quick-questions h4 {
          margin: 0 0 15px 0;
          font-size: 1rem;
          color: #475569;
          font-weight: 700;
          text-align: center;
        }

        .quick-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .quick-btn {
          background: white;
          border: 2px solid rgba(99, 102, 241, 0.3);
          color: #6366f1;
          padding: 10px 18px;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          min-width: 120px;
          text-align: center;
        }

        .quick-btn:hover {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border-color: #6366f1;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
        }

        /* Input Area - Enhanced */
        .chatbot-input {
          padding: 22px;
          border-top: 2px solid rgba(226, 232, 240, 0.8);
          background: white;
        }

        .input-wrapper {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          position: relative;
        }

        .input-wrapper textarea {
          flex: 1;
          padding: 16px 55px 16px 20px;
          border: 2px solid rgba(99, 102, 241, 0.3);
          border-radius: 18px;
          resize: none;
          font-family: inherit;
          font-size: 1rem;
          line-height: 1.5;
          transition: all 0.3s ease;
          max-height: 120px;
          background: #406890;
          font-weight: 500;
        }

        .input-wrapper textarea:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
          background: white;
        }

        .send-btn {
          position: absolute;
          right: 10px;
          bottom: 10px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          font-size: 18px;
          font-weight: bold;
        }

        .send-btn:hover {
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        /* Enhanced Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          25% { transform: translateY(-12px) rotate(2deg); }
          50% { transform: translateY(-6px) rotate(-1deg); }
          75% { transform: translateY(-10px) rotate(1deg); }
        }

        @keyframes floatHover {
          0%, 100% { transform: scale(1.15) translateY(0); }
          50% { transform: scale(1.15) translateY(-8px); }
        }

        @keyframes notificationPulse {
          0%, 100% { 
            transform: translateX(-50%) translateY(0) scale(1); 
            box-shadow: 0 8px 25px rgba(239, 68, 68, 0.5);
          }
          50% { 
            transform: translateX(-50%) translateY(-3px) scale(1.05); 
            box-shadow: 0 12px 30px rgba(239, 68, 68, 0.7);
          }
        }

        @keyframes slideInNotification {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(30px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0) scale(1);
          }
        }

        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(15deg); }
          50% { transform: rotate(0deg); }
          75% { transform: rotate(-10deg); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0) scale(1); }
          30% { transform: translateY(-10px) scale(1.1); }
        }

        /* Responsive Design */
        @media (max-width: 480px) {
          .chatbot-button {
            bottom: 20px;
            right: 20px;
            width: 70px;
            height: 70px;
          }

          .chatbot-button img {
            width: 40px;
            height: 40px;
          }

          .notification {
            top: -60px;
            padding: 10px 16px;
            font-size: 0.9rem;
            min-width: 110px;
          }

          .chatbot-window {
            width: calc(100% - 40px);
            height: 520px;
            right: 20px;
            bottom: 100px;
          }

          .quick-btn {
            min-width: calc(50% - 15px);
            font-size: 0.85rem;
            padding: 8px 12px;
          }
        }
      `}</style>

      {/* Chatbot Button - Larger and More Visible */}
      <button className="chatbot-button" onClick={() => setIsOpen(!isOpen)}>
        <img src='/chat.png' alt="Chat with Thiran Bot" />
        {showNotification && <div className="notification">Let's Chat</div>}
      </button>

      {/* Chat Window - Enhanced Visibility */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <h3>Thiran360AI Assistant</h3>
              <small>Ask me anything about our services</small>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                <div className="message-content">
                  {message.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="quick-questions">
            <h4>Quick Questions:</h4>
            <div className="quick-buttons">
              <button className="quick-btn" onClick={() => setInput("What services do you offer?")}>
                Services
              </button>
              <button className="quick-btn" onClick={() => setInput("Tell me about your company")}>
                About Us
              </button>
              <button className="quick-btn" onClick={() => setInput("What products do you have?")}>
                Products
              </button>
              <button className="quick-btn" onClick={() => setInput("How can I contact you?")}>
                Contact
              </button>
            </div>
          </div>

          <div className="chatbot-input">
            <div className="input-wrapper">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                rows="2"
              />
              <button className="send-btn" onClick={sendMessage} disabled={!input.trim()}>
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;