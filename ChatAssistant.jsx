
import { useState } from "react";
import "./ChatAssistant.css";

function ChatAssistant() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Send text message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "Sorry, I could not find an answer.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to connect to the server. Please check whether Flask is running.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // Voice input
  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);

    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert("Voice recognition failed. Please try again.");
    };

    recognition.start();
  };

  // Read assistant reply aloud
  const speakMessage = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Voice output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;

    window.speechSynthesis.speak(speech);
  };

  return (
    <section className="chat-assistant" id="assistant">
      <div className="chat-header">
        <div className="assistant-icon">🌱</div>
        <div>
          <h2>Plant Care Assistant</h2>
          <p>Your smart gardening companion</p>
        </div>
        <span className="online-status">● Online</span>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <h3>Hello! 🌿</h3>
            <p>
              I'm your Plant Care Assistant. Ask me about plant diseases,
              symptoms, treatments, watering, and plant health.
            </p>
            <p className="suggestion">
              Try: "Why are my tomato leaves turning yellow?"
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role}`}
          >
            <p>{message.text}</p>

            {message.role === "assistant" && (
              <button
                className="speak-button"
                onClick={() => speakMessage(message.text)}
                title="Listen to reply"
              >
                🔊 Listen
              </button>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="message assistant typing">
            Plant Care Assistant is thinking...
          </div>
        )}
      </div>

      <div className="chat-input-area">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) =>
            event.key === "Enter" && sendMessage()
          }
          placeholder="Ask anything about your plants..."
        />

        <button
          className="voice-button"
          onClick={startVoiceInput}
          title="Speak your question"
        >
          {isListening ? "🔴 Listening" : "🎤"}
        </button>

        <button
          className="send-button"
          onClick={sendMessage}
          disabled={!input.trim() || isTyping}
        >
          Send ➤
        </button>
      </div>

      <p className="chat-footer">
        🌱 Powered by Plant Care AI
      </p>
    </section>
  );
}

export default ChatAssistant;
