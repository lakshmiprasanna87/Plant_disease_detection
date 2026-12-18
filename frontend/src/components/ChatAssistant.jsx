
import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "./ChatAssistant.css";

function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! 🌱 Welcome to Plant Care AI. Ask me anything about plant diseases, symptoms, treatments, and plant care."
    }
  ]);

  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const chatRef = useRef(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === chatRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await chatRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
      alert("Fullscreen mode is not available in this browser.");
    }
  };

  const formatMarkdown = (text) => {
    return String(text || "")
      .replace(/\\([*_`])/g, "$1")
      .replace(/(\d+)\\\./g, "$1.")
      .replace(/\\#/g, "#");
  };

  const sendMessage = async (text = input) => {
    const userMessage = text.trim();

    if (!userMessage || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage }
    ]);

    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error("Unable to connect to the AI assistant.");
      }

      const data = await response.json();

      const aiReply =
        data.reply || "Sorry, I could not generate an answer. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: formatMarkdown(aiReply)
        }
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "⚠️ Unable to connect to the AI assistant. Please check whether your Flask backend is running."
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };

    recognition.onerror = (event) => {
      console.error("Voice recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const speakMessage = (text, index) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    setSpeakingIndex(null);

    const cleanText = text
      .replace(/#{1,6}\s/g, "")
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/`/g, "")
      .replace(/^\s*[-*]\s/gm, "")
      .replace(/^\s*\d+\.\s/gm, "");

    const speech = new SpeechSynthesisUtterance(cleanText);

    speech.lang = "en-IN";
    speech.rate = 0.95;
    speech.pitch = 1;

    speech.onstart = () => setSpeakingIndex(index);
    speech.onend = () => setSpeakingIndex(null);
    speech.onerror = () => setSpeakingIndex(null);

    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setSpeakingIndex(null);
  };

  const suggestions = [
    "Why are my tomato leaves turning yellow?",
    "How can I prevent plant diseases?"
  ];

  return (
    <div
      className={`chat-assistant ${isFullscreen ? "chat-fullscreen" : ""}`}
      ref={chatRef}
    >
      {/* Chat Header */}
      <div className="chat-header">
        <div className="assistant-icon">🌱</div>

        <div className="chat-header-info">
          <h3>Plant Care AI Assistant</h3>
          <span className="online-status">
            <span className="status-dot"></span>
            Online | Ready to help
          </span>
        </div>

        <button
          className="fullscreen-button"
          type="button"
          onClick={toggleFullscreen}
          title={isFullscreen ? "Exit full screen" : "Open full screen"}
          aria-label={isFullscreen ? "Exit full screen" : "Open full screen"}
        >
          {isFullscreen ? "⊡ Exit Full Screen" : "⛶ Full Screen"}
        </button>
      </div>

      {/* Chat Messages */}
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role}`}
          >
            {message.role === "assistant" ? (
              <>
                <div className="assistant-markdown">
                  <ReactMarkdown>
                    {formatMarkdown(message.text)}
                  </ReactMarkdown>
                </div>

                <div className="speech-controls">
                  <button
                    className="speak-button"
                    onClick={() => speakMessage(message.text, index)}
                    title="Listen to this answer"
                    type="button"
                  >
                    🔊 Listen
                  </button>

                  {speakingIndex === index && (
                    <button
                      className="stop-button"
                      onClick={stopSpeaking}
                      title="Stop speaking"
                      type="button"
                    >
                      ⏹ Stop Speaking
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p>{message.text}</p>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="message assistant typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}

        {/* Two Recommended Questions */}
        {messages.length === 1 && !isTyping && (
          <div className="welcome-message">
            <h4>How can I help you today? 🌿</h4>

            <div className="suggestions">
              {suggestions.map((question, index) => (
                <button
                  key={index}
                  className="suggestion"
                  type="button"
                  onClick={() => sendMessage(question)}
                >
                  <span>{question}</span>
                  <span className="suggestion-arrow">→</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="chat-input-area">
        <input
          type="text"
          value={input}
          placeholder="Ask anything about your plants..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          disabled={isTyping}
        />

        <button
          className={`voice-button ${isListening ? "listening" : ""}`}
          onClick={startListening}
          type="button"
          title="Speak your question"
          disabled={isTyping}
        >
          {isListening ? "🎙️" : "🎤"}
        </button>

        <button
          className="send-button"
          onClick={() => sendMessage()}
          type="button"
          disabled={!input.trim() || isTyping}
          title="Send message"
        >
          ➤
        </button>
      </div>

      <div className="chat-footer">
        🌿 Powered by Plant Care AI
      </div>
    </div>
  );
}

export default ChatAssistant;
