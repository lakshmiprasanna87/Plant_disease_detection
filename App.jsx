import PlantImageUpload from "./components/PlantImageUpload";
import React, { useState } from "react";
import "./App.css";
import ChatAssistant from "./components/ChatAssistant";

function App() {
  const [language, setLanguage] = useState("English");

  const features = [
    {
      icon: "🔬",
      title: "Plant Disease Detection",
      description:
        "Upload a plant leaf image and let AI identify possible diseases with useful treatment suggestions.",
      link: "#detection",
      number: "01",
    },
    {
      icon: "🌦️",
      title: "Weather Prediction",
      description:
        "Understand weather conditions and identify possible disease risks before they affect your crops.",
      link: "#weather",
      number: "02",
    },
    {
      icon: "🤖",
      title: "AI Plant Assistant",
      description:
        "Get helpful answers to your plant health, farming and crop care questions.",
      link: "#assistant",
      number: "03",
    },
    {
      icon: "🌍",
      title: "Multilingual Support",
      description:
        "Access plant care information in your preferred Indian language.",
      link: "#languages",
      number: "04",
    },
  ];

  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">🌿</span>
          <span>
            Plant Care<span className="brand-highlight"> AI</span>
            <small>SMART FARMING ASSISTANT</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#detection">Detection</a>
          <a href="#weather">Weather</a>
          <a href="#assistant">AI Assistant</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
          >
            <option>English</option>
            <option>తెలుగు</option>
            <option>हिन्दी</option>
            <option>தமிழ்</option>
            <option>ಕನ್ನಡ</option>
            <option>മലയാളം</option>
            <option>বাংলা</option>
            <option>मराठी</option>
          </select>

          <a href="#detection" className="nav-button">
            Get Started <span>↗</span>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">

            <div className="welcome-tag">
              <span className="live-dot"></span>
              AI POWERED SMART AGRICULTURE
            </div>

            <h1>
              Healthy Plants.
              <br />
              <span>Smarter Farming.</span>
              <br />
              Better Future.
            </h1>

            <p className="hero-description">
              Discover the power of Artificial Intelligence to detect
              plant diseases, predict weather risks and make smarter
              farming decisions.
            </p>

            <div className="hero-buttons">
              <a href="#detection" className="primary-button">
                Explore Disease Detection <span>→</span>
              </a>
              <a href="#about" className="secondary-button">
                Discover More <span>↗</span>
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">🌱</div>
              <div>
                <strong>Technology for healthier crops</strong>
                <small>Smart solutions for modern agriculture</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-glow"></div>

            <div className="plant-image-card">
              <div className="image-label">
                <span className="image-label-dot"></span>
                SMART PLANT MONITORING
              </div>

              <div className="plant-illustration">
                <div className="plant-circle">🌿</div>
                <span className="floating-leaf leaf-one">🍃</span>
                <span className="floating-leaf leaf-two">🌱</span>
                <span className="floating-leaf leaf-three">🍃</span>
              </div>

              <div className="plant-card-bottom">
                <div>
                  <small>PLANT HEALTH</small>
                  <h3>Grow with confidence</h3>
                </div>
                <span className="health-icon">✦</span>
              </div>
            </div>

            <div className="floating-card weather-float">
              <span className="float-icon">🌤️</span>
              <div>
                <strong>Weather Insights</strong>
                <small>Smart climate monitoring</small>
              </div>
            </div>

            <div className="floating-card ai-float">
              <span className="float-icon">✨</span>
              <div>
                <strong>AI Technology</strong>
                <small>Intelligent plant care</small>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS STRIP */}
        <section className="stats-section">
          <div className="stat-item">
            <span>🌿</span>
            <div>
              <h3>AI Powered</h3>
              <p>Smart technology</p>
            </div>
          </div>

          <div className="stat-item">
            <span>🔍</span>
            <div>
              <h3>Early Detection</h3>
              <p>Identify plant problems</p>
            </div>
          </div>

          <div className="stat-item">
            <span>🌦️</span>
            <div>
              <h3>Weather Insights</h3>
              <p>Understand disease risks</p>
            </div>
          </div>

          <div className="stat-item">
            <span>🌍</span>
            <div>
              <h3>Multilingual</h3>
              <p>Accessible information</p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section" id="about">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>
              Everything Your Plants
              <br />
              <span>Need to Thrive</span>
            </h2>
            <p>
              One intelligent platform to help farmers understand,
              monitor and protect their plants.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <a
                href={feature.link}
                className="feature-card"
                key={feature.number}
              >
                <div className="feature-top">
                  <div className="feature-icon">{feature.icon}</div>
                  <span className="feature-number">{feature.number}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="feature-link">
                  Explore feature <span>↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>
        <PlantImageUpload />

        {/* DETECTION */}
        <section className="detection-section" id="detection">
          <div className="detection-content">
            <span className="section-tag light-tag">
              INTELLIGENT DISEASE ANALYSIS
            </span>

            <h2>
              Your Plant's Health,
              <br />
              <span>One Image Away.</span>
            </h2>

            <p>
              Take or upload a picture of a plant leaf. Our deep learning
              system will help identify possible diseases and provide
              treatment and prevention information.
            </p>

            <a href="#detection" className="white-button">
              Start Plant Detection <span>→</span>
            </a>
          </div>

          <div className="detection-visual">
            <div className="scan-card">
              <div className="scan-top">
                <span>✦ AI LEAF ANALYSIS</span>
                <span className="scan-status">● READY</span>
              </div>

              <div className="scan-leaf">
                <span>🍃</span>
                <div className="scan-line"></div>
                <div className="scan-corner corner-one"></div>
                <div className="scan-corner corner-two"></div>
                <div className="scan-corner corner-three"></div>
                <div className="scan-corner corner-four"></div>
              </div>

              <div className="scan-bottom">
                <span>AI-powered image processing</span>
                <span>✧</span>
              </div>
            </div>
          </div>
        </section>

        {/* WEATHER */}
        <section className="weather-section" id="weather">
          <div className="weather-visual">
            <div className="weather-card">
              <span className="weather-small">SMART WEATHER MONITORING</span>
              <div className="weather-sun">🌦️</div>
              <h3>Weather Intelligence</h3>
              <p>Understand your local growing conditions</p>
              <div className="weather-points">
                <span>☀️ Climate conditions</span>
                <span>💧 Humidity monitoring</span>
                <span>🌱 Disease risk insights</span>
              </div>
            </div>
          </div>

          <div className="weather-content">
            <span className="section-tag">PREDICT BEFORE IT HAPPENS</span>
            <h2>
              Weather Insights
              <br />
              for <span>Healthier Crops.</span>
            </h2>
            <p>
              Weather conditions can influence the spread of plant
              diseases. Use weather information to understand potential
              risks and make informed crop care decisions.
            </p>
            <a href="#weather" className="text-link">
              Explore Weather Prediction <span>→</span>
            </a>
          </div>
        </section>

        {/* AI ASSISTANT */}
        <ChatAssistant />
        {/* LANGUAGES */}
        <section className="language-section" id="languages">
          <div className="language-icon">🌏</div>
          <div>
            <span className="section-tag">AGRICULTURE FOR EVERYONE</span>
            <h2>Technology Without Language Barriers</h2>
            <p>
              Our goal is to make smart plant care information accessible
              to farmers in English and Indian languages.
            </p>
          </div>
          <div className="language-badge">English · తెలుగు · हिन्दी · தமிழ் · ಕನ್ನಡ</div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-main">
            <a href="#home" className="brand footer-brand">
              <span className="brand-icon">🌿</span>
              <span>
                Plant Care<span className="brand-highlight"> AI</span>
                <small>SMART FARMING ASSISTANT</small>
              </span>
            </a>

            <p>
              Empowering farmers with intelligent technology
              for healthier plants and smarter agriculture.
            </p>

            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#detection">Detection</a>
              <a href="#weather">Weather</a>
              <a href="#assistant">Assistant</a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Plant Care AI. All rights reserved.</span>
            <span>Growing a smarter, greener future 🌱</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
