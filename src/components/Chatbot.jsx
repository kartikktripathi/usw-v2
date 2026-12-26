import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, RefreshCw, ChevronDown, Sparkles } from "lucide-react";
import { askUni } from "../lib/chatbotService";
import { useData } from "../lib/DataContext";

// Validate URL scheme to prevent javascript: / data: XSS in markdown links
const getSafeLinkHref = (url) => {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? trimmed : null;
  } catch {
    return null;
  }
};

// Render **bold**, *italic*, [text](url), and newlines as safe React elements
const renderInlineMarkdown = (text) => {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\)|\n)/g;
  const nodes = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `tok-${match.index}`;

    if (token === "\n") {
      nodes.push(<br key={key} />);
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, rawUrl] = linkMatch;
        const safeHref = getSafeLinkHref(rawUrl);
        if (safeHref) {
          nodes.push(
            <a
              key={key}
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-link"
            >
              {label}
            </a>
          );
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
};

// Helper to render basic markdown and links safely
const renderMessageContent = (content) => {
  // Split content into paragraphs
  const paragraphs = content.split("\n\n");

  return paragraphs.map((para, pIdx) => {
    // Check if it's a bulleted list
    if (para.trim().startsWith("* ") || para.trim().startsWith("- ")) {
      const items = para.split(/\n[\*\-]\s/);
      return (
        <ul key={pIdx} className="chat-message-list">
          {items.map((item, iIdx) => {
            const cleanItem = item.replace(/^[\*\-]\s/, "").trim();
            if (!cleanItem) return null;
            return (
              <li key={iIdx} className="chat-message-list-item">
                {renderInlineMarkdown(cleanItem)}
              </li>
            );
          })}
        </ul>
      );
    }

    // Otherwise render regular paragraph
    return (
      <p key={pIdx} className="chat-message-paragraph">
        {renderInlineMarkdown(para)}
      </p>
    );
  });
};

const QUICK_QUESTIONS = [
  "What services does UNISOFTWORLD offer?",
  "Do you provide Annual Maintenance Contracts (AMC)?",
  "Where is your corporate office?",
  "What security products do you integrate?"
];

const Chatbot = () => {
  const { products, projects, services } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am **Aparajita**, your UNISOFTWORLD AI assistant. How can I help you today with our electronic security, IT infrastructure, or corporate AMC services?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Auto focus input field when window opens or when loading stops
  useEffect(() => {
    if (isOpen && !isLoading) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isLoading]);

  // Handle sending a message
  const handleSend = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isLoading) return;

    if (!textToSend) {
      setInputValue("");
    }

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setIsLoading(true);

    // Call service layer for response (omitting initial assistant greeting from history to save token context)
    const historyForApi = newMessages.filter(msg => msg.content !== messages[0].content);
    
    const botResponse = await askUni(historyForApi, products, projects, services);

    setMessages(prev => [...prev, botResponse]);
    setIsLoading(false);
  };

  // Reset chat history
  const handleReset = () => {
    if (isLoading) return;
    setMessages([
      {
        role: "assistant",
        content: "Chat reset. I am **Aparajita**, how can I help you today?"
      }
    ]);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="uni-chatbot-trigger-btn"
        aria-label="Ask Aparajita AI Assistant"
      >
        {isOpen ? <ChevronDown size={26} /> : <MessageSquare size={26} />}
        <span className="uni-btn-pulse"></span>
      </button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="uni-chat-window"
          >
            {/* Header */}
            <div className="uni-chat-header">
              <div className="uni-chat-header-info">
                <div className="uni-bot-avatar-active">
                  <Bot size={20} className="uni-bot-avatar-icon" />
                  <span className="uni-bot-status-dot"></span>
                </div>
                <div>
                  <h3 className="uni-chat-title">Ask Aparajita</h3>
                  <p className="uni-chat-subtitle">UNISOFTWORLD's AI Assistant</p>
                </div>
              </div>
              <div className="uni-chat-header-actions">
                <button
                  onClick={handleReset}
                  className="uni-chat-action-btn"
                  title="Reset Conversation"
                  disabled={isLoading}
                >
                  <RefreshCw size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="uni-chat-action-btn"
                  title="Close Chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Body & History */}
            <div className="uni-chat-body">
              <div className="uni-chat-messages-container" data-lenis-prevent>
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`uni-chat-message-row ${
                      msg.role === "user" ? "user-row" : "bot-row"
                    }`}
                  >
                    {msg.role !== "user" && (
                      <div className="uni-chat-msg-avatar">
                        <Bot size={14} />
                      </div>
                    )}
                    <div className="uni-chat-message-bubble">
                      {msg.role === "user" ? (
                        <p>{msg.content}</p>
                      ) : (
                        renderMessageContent(msg.content)
                      )}
                    </div>
                  </div>
                ))}
                
                {/* Thinking / Loading indicator */}
                {isLoading && (
                  <div className="uni-chat-message-row bot-row">
                    <div className="uni-chat-msg-avatar">
                      <Bot size={14} />
                    </div>
                    <div className="uni-chat-message-bubble loading-bubble">
                      <div className="uni-typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestion Chips */}
              {messages.length === 1 && !isLoading && (
                <div className="uni-chat-quick-suggestions">
                  <p className="suggestions-title">
                    <Sparkles size={12} style={{ marginRight: 4 }} />
                    Suggested Questions:
                  </p>
                  <div className="suggestions-chips-grid">
                    {QUICK_QUESTIONS.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(q)}
                        className="suggestion-chip"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Message input footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="uni-chat-footer"
            >
              <input
                ref={inputRef}
                type="text"
                placeholder="Ask Aparajita about products, services..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
                className="uni-chat-input"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="uni-chat-send-btn"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
