
import React, { useState } from "react";
import "./App.css";

import PlantImageUpload from "./components/PlantImageUpload";
import ChatAssistant from "./components/ChatAssistant";
import WeatherPrediction from "./components/WeatherPrediction";

function App() {
  const [language, setLanguage] = useState("English");
  const [currentPage, setCurrentPage] = useState("home");
  const [openGuide, setOpenGuide] = useState(null);

  const navigation = [
    { id: "home", label: "Home" },
    { id: "detection", label: "Detection" },
    { id: "weather", label: "Weather" },
    { id: "assistant", label: "AI Assistant" },
    { id: "about", label: "About" }
  ];

  const openPage = (page) => {
    setCurrentPage(page);
    setOpenGuide(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const toggleGuide = (guide) => {
    setOpenGuide((current) =>
      current === guide ? null : guide
    );
  };

  const features = [
    {
      icon: "🔬",
      title: "Plant Disease Detection",
      description:
        "Upload a plant leaf image and let AI identify possible diseases with treatment suggestions.",
      link: "detection",
      number: "01"
    },
    {
      icon: "🌦️",
      title: "Weather Prediction",
      description:
        "Understand weather conditions and identify possible disease risks.",
      link: "weather",
      number: "02"
    },
    {
      icon: "🤖",
      title: "AI Plant Assistant",
      description:
        "Get helpful answers about plant health, farming and crop care.",
      link: "assistant",
      number: "03"
    },
    {
      icon: "🌍",
      title: "Multilingual Support",
      description:
        "Access plant care information in your preferred language.",
      link: "guide",
      number: "04"
    }
  ];

  const BackButton = () => (
    <button
      type="button"
      className="guide-back-button page-back-button"
      onClick={() => openPage("home")}
    >
      ← Back to Home
    </button>
  );

  return (
    <div className="website">

      {/* COMMON NAVIGATION - VISIBLE ON ALL PAGES */}
      <header className="top-header">

        <div className="brand-area">

          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              openPage("home");
            }}
          >
            <span className="brand-icon">🌿</span>

            <span className="brand-text">
              Plant Care <span className="brand-highlight">AI</span>
              <small>SMART FARMING ASSISTANT</small>
            </span>
          </a>

          <button
            type="button"
            className="user-guide-btn"
            onClick={() => openPage("guide")}
          >
            📖 User Guide <span>↗</span>
          </button>

        </div>

        {/* NAVIGATION BUTTONS AND LANGUAGE */}
        <nav className="top-navigation">

          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${
                currentPage === item.id ? "active" : ""
              }`}
              onClick={() => openPage(item.id)}
            >
              {item.label}
            </button>
          ))}

          <select
            className="language-select"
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

        </nav>

      </header>


      {/* HOME PAGE */}
      { currentPage === "home" && (
        <main className="main-content">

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

                <button
                  className="primary-button"
                  onClick={() => openPage("detection")}
                >
                  Explore Disease Detection <span>→</span>
                </button>

                <button
                  className="secondary-button"
                  onClick={() => openPage("about")}
                >
                  Discover More <span>↗</span>
                </button>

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

                  <div className="plant-circle">

                    <svg
                      viewBox="0 0 300 300"
                      className="hero-plant-svg"
                      xmlns="http://www.w3.org/2000/svg"
                    >

                      <path
                        d="M125 245 C135 210 150 175 165 140 C180 105 185 80 190 55"
                        fill="none"
                        stroke="#557c3d"
                        strokeWidth="11"
                        strokeLinecap="round"
                      />

                      <path
                        d="M145 190 C115 170 95 150 80 120"
                        fill="none"
                        stroke="#557c3d"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M160 155 C195 145 215 125 235 100"
                        fill="none"
                        stroke="#557c3d"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M135 220 C170 205 195 205 225 210"
                        fill="none"
                        stroke="#557c3d"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M80 120 C35 105 42 60 72 52 C108 58 113 96 80 120Z"
                        fill="#a7dc40"
                      />

                      <path
                        d="M190 55 C165 22 185 0 210 17 C230 40 215 68 190 55Z"
                        fill="#b9e94b"
                      />

                      <path
                        d="M165 140 C128 120 135 78 165 75 C195 90 192 120 165 140Z"
                        fill="#9bd735"
                      />

                      <path
                        d="M235 100 C240 65 278 60 285 87 C278 118 252 125 235 100Z"
                        fill="#a7dc40"
                      />

                      <path
                        d="M225 210 C230 175 268 165 280 190 C275 222 245 230 225 210Z"
                        fill="#a7dc40"
                      />

                    </svg>

                  </div>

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


          
{/* STATISTICS */}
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
{/* HOME PAGE FOOTER */}
<footer className="footer">

  <div className="footer-main">

    <div className="footer-brand-area">
      <a
        href="#home"
        className="brand footer-brand"
        onClick={(e) => {
          e.preventDefault();
          openPage("home");
        }}
      >
        <span className="brand-icon">🌿</span>

        <span className="brand-text">
          Plant Care <span className="brand-highlight">AI</span>
          <small>SMART FARMING ASSISTANT</small>
        </span>
      </a>
    </div>

    <div className="footer-content">
      <h3>Growing a Smarter, Greener Future.</h3>

      <p>
        Empowering farmers with AI-powered plant health
        insights and intelligent farming solutions
        for healthier crops and sustainable agriculture.
      </p>

      <div className="footer-highlights">
        <span>🌱 Smart Plant Care</span>
        <span>🤖 AI-Powered Insights</span>
        <span>🌍 Sustainable Farming</span>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    <span>© 2026 Plant Care AI. All rights reserved.</span>
    <span>Made for healthier plants and better farming 🌿</span>
  </div>

</footer>
</main>
)}


      {/* DETECTION PAGE */}
      {currentPage === "detection" && (
        <main className="main-content separate-page">

          <BackButton />

          <section className="detection-section">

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
                Upload a picture of a plant leaf. Our deep learning
                system helps identify possible diseases and provides
                treatment and prevention information.
              </p>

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

          <PlantImageUpload />

        </main>
      )}


      {/* WEATHER PAGE */}
      {currentPage === "weather" && (
        <main className="main-content separate-page">

          <BackButton />

          <section className="weather-section">

            <div className="weather-visual">

              <div className="weather-card">

                <span className="weather-small">
                  SMART WEATHER MONITORING
                </span>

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

              <span className="section-tag">
                PREDICT BEFORE IT HAPPENS
              </span>

              <h2>
                Weather Insights
                <br />
                for <span>Healthier Crops.</span>
              </h2>

              <p>
                Weather conditions can influence the spread of plant
                diseases. Understand potential risks and make
                informed crop care decisions.
              </p>

            </div>

          </section>

          <div
            id="weather-prediction-container"
            className="weather-widget-section"
          >
            <WeatherPrediction />
          </div>

        </main>
      )}


      {/* AI ASSISTANT PAGE */}
      {currentPage === "assistant" && (
        <main className="main-content separate-page">

          <BackButton />

          <section className="assistant-wrapper">

            <div className="assistant-intro">

              <span className="section-tag">
                YOUR SMART FARMING COMPANION
              </span>

              <h2>
                Meet Your
                <br />
                <span>AI Plant Assistant.</span>
              </h2>

              <p>
                Ask questions about plant diseases, symptoms,
                treatments and everyday plant care.
              </p>

              <div className="assistant-benefit">
                <span>🎤</span>
                Voice-enabled assistance
              </div>

              <div className="assistant-benefit">
                <span>💬</span>
                Instant plant care answers
              </div>

            </div>

            <div className="assistant-chat-area">
              <ChatAssistant />
            </div>

          </section>

        </main>
      )}


      {/* REDESIGNED ABOUT PAGE */}
      {currentPage === "about" && (
        <main className="main-content separate-page about-redesign">

          <BackButton />

          {/* ABOUT INTRODUCTION */}
          <section className="about-redesign-intro">

            <div className="about-redesign-intro-text">

              <span className="about-redesign-label">
                ABOUT OUR PROJECT
              </span>

              <h1>
                Smart Technology for
                <span> Healthier Plants.</span>
              </h1>

              <p>
                Plant Care AI is an intelligent agricultural assistance
                platform that uses Artificial Intelligence and Deep Learning
                to identify plant diseases, understand weather conditions
                and provide useful plant care suggestions. Our goal is to
                support healthier crops through smart technology.
              </p>

              <div className="about-redesign-tagline">
                <span>🌱</span> Growing better with intelligent technology
              </div>

            </div>

            <div className="about-redesign-intro-visual">

              <div className="about-redesign-visual-circle">
                <span>🌿</span>
              </div>

              <div className="about-redesign-visual-small">
                PLANT CARE AI
              </div>

            </div>

          </section>


          {/* KEY FEATURES */}
          <section className="about-redesign-features">

            <div className="about-redesign-features-heading">

              <span className="about-redesign-label">
                WHAT WE OFFER
              </span>

              <h2>
                Everything Your Plants
                <span> Need to Thrive.</span>
              </h2>

              <p>
                Explore the intelligent tools designed to make
                plant care smarter, easier and more accessible.
              </p>

            </div>

            <div className="about-redesign-features-grid">

              {features.map((feature) => (
                <button
                  className="about-redesign-feature-card"
                  key={feature.number}
                  onClick={() => openPage(feature.link)}
                  type="button"
                >

                  <div className="about-redesign-feature-top">
                    <span>{feature.icon}</span>
                    <small>{feature.number}</small>
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <div className="about-redesign-feature-bottom">
                    <span>Explore Feature</span>
                    <span>↗</span>
                  </div>

                </button>
              ))}

            </div>

          </section>


          {/* OUR MISSION */}
          <section className="about-redesign-mission">

            <div className="about-redesign-mission-icon">
              🌱
            </div>

            <div className="about-redesign-mission-content">

              <span className="about-redesign-label">
                OUR MISSION
              </span>

              <h2>
                Growing a Smarter Agricultural Future
              </h2>

              <p>
                Our mission is to make plant disease identification easier,
                provide intelligent farming assistance and help users make
                informed crop care decisions through AI technology.
              </p>

            </div>

            <div className="about-redesign-mission-decoration">
              ✳
            </div>

          </section>


          {/* WHY CHOOSE US */}
          <section className="about-redesign-advantages">

            <div className="about-redesign-heading">

              <span className="about-redesign-label">
                OUR ADVANTAGES
              </span>

              <h2>
                Why Choose <span>Plant Care AI?</span>
              </h2>

              <p>
                Discover how intelligent technology makes plant care easier.
              </p>

            </div>

            <div className="about-redesign-advantage-grid">

              <article className="about-redesign-advantage-card">

                <div className="about-redesign-advantage-icon">
                  🔍
                </div>

                <span className="about-redesign-card-number">01</span>

                <h3>Early Identification</h3>

                <p>
                  Helps identify possible plant diseases from leaf images.
                </p>

                <div className="about-redesign-card-line"></div>

              </article>

              <article className="about-redesign-advantage-card">

                <div className="about-redesign-advantage-icon">
                  💡
                </div>

                <span className="about-redesign-card-number">02</span>

                <h3>Smart Suggestions</h3>

                <p>
                  Provides useful plant care and disease management information.
                </p>

                <div className="about-redesign-card-line"></div>

              </article>

              <article className="about-redesign-advantage-card">

                <div className="about-redesign-advantage-icon">
                  ✨
                </div>

                <span className="about-redesign-card-number">03</span>

                <h3>Easy to Use</h3>

                <p>
                  A simple platform designed to make plant care information accessible.
                </p>

                <div className="about-redesign-card-line"></div>

              </article>

            </div>

          </section>


          {/* TEAM */}
          <section className="about-redesign-team">

            <div className="about-redesign-team-heading">

              <span className="about-redesign-label">
                THE PEOPLE BEHIND THE PROJECT
              </span>

              <h2>
                Meet Our <span>Team</span>
              </h2>

              <p>
                The student team behind the development of Plant Care AI.
              </p>

            </div>

            <div className="about-redesign-team-grid">

              <div className="about-redesign-member">
                <span>01</span>
                <h3>G. Lakshmiprasanna</h3>
              </div>

              <div className="about-redesign-member">
                <span>02</span>
                <h3>Ch. Divya Sri</h3>
              </div>

              <div className="about-redesign-member">
                <span>03</span>
                <h3>G. Harini</h3>
              </div>

              <div className="about-redesign-member">
                <span>04</span>
                <h3>V. Ventaka Vignesh Raj</h3>
              </div>

              <div className="about-redesign-member">
                <span>05</span>
                <h3>O. Karthik</h3>
              </div>

            </div>

          </section>

        </main>
      )}


      {/* USER GUIDE PAGE */}
      {currentPage === "guide" && (
        <main className="main-content separate-page">

          <section className="user-guide-section">

            <BackButton />

            <div className="user-guide-heading">

              <span className="section-tag">
                SIMPLE STEPS TO GET STARTED
              </span>

              <h2>
                How to Use <span>Plant Care AI</span>
              </h2>

              <p>
                Select a feature below to learn how to use it.
              </p>

            </div>

            <div className="user-guide-grid">


              {/* DISEASE DETECTION GUIDE */}
              <article className="user-guide-card">

                <button
                  type="button"
                  className="guide-toggle"
                  onClick={() => toggleGuide("detection")}
                  aria-expanded={openGuide === "detection"}
                >

                  <span>🔬 Plant Disease Detection</span>

                  <span className="guide-arrow">
                    {openGuide === "detection" ? "−" : "+"}
                  </span>

                </button>

                {openGuide === "detection" && (
                  <div className="guide-content">

                    <h3>How to Detect Plant Diseases</h3>

                    <ol>
                      <li>Open the Plant Disease Detection section.</li>
                      <li>Select an image of a plant leaf from your device.</li>
                      <li>Submit the image for AI analysis.</li>
                      <li>Wait for the system to process the image.</li>
                      <li>Review the predicted disease and available treatment suggestions.</li>
                    </ol>

                    <button
                      type="button"
                      className="guide-action"
                      onClick={() => openPage("detection")}
                    >
                      Open Disease Detection →
                    </button>

                  </div>
                )}

              </article>


              {/* WEATHER GUIDE */}
              <article className="user-guide-card">

                <button
                  type="button"
                  className="guide-toggle"
                  onClick={() => toggleGuide("weather")}
                  aria-expanded={openGuide === "weather"}
                >

                  <span>🌦️ Weather Prediction</span>

                  <span className="guide-arrow">
                    {openGuide === "weather" ? "−" : "+"}
                  </span>

                </button>

                {openGuide === "weather" && (
                  <div className="guide-content">

                    <h3>How to Use Weather Prediction</h3>

                    <ol>
                      <li>Open the Weather Prediction section.</li>
                      <li>Enter your location or use the current-location option if available.</li>
                      <li>View the weather information displayed on the page.</li>
                      <li>Check the displayed plant disease risk.</li>
                      <li>Follow the available suggestions to help protect your plants.</li>
                    </ol>

                    <button
                      type="button"
                      className="guide-action"
                      onClick={() => openPage("weather")}
                    >
                      Open Weather Prediction →
                    </button>

                  </div>
                )}

              </article>


              {/* AI ASSISTANT GUIDE */}
              <article className="user-guide-card">

                <button
                  type="button"
                  className="guide-toggle"
                  onClick={() => toggleGuide("assistant")}
                  aria-expanded={openGuide === "assistant"}
                >

                  <span>🤖 AI Plant Assistant</span>

                  <span className="guide-arrow">
                    {openGuide === "assistant" ? "−" : "+"}
                  </span>

                </button>

                {openGuide === "assistant" && (
                  <div className="guide-content">

                    <h3>How to Use AI Plant Assistant</h3>

                    <ol>
                      <li>Navigate to the AI Plant Assistant section.</li>
                      <li>Type a question about plant diseases, symptoms, treatments or crop care.</li>
                      <li>Send your question to the assistant.</li>
                      <li>Wait for the AI assistant to generate a response.</li>
                      <li>Read the answer and ask a follow-up question if needed.</li>
                    </ol>

                    <button
                      type="button"
                      className="guide-action"
                      onClick={() => openPage("assistant")}
                    >
                      Open AI Assistant →
                    </button>

                  </div>
                )}

              </article>


              {/* LANGUAGE GUIDE */}
              <article className="user-guide-card">

                <button
                  type="button"
                  className="guide-toggle"
                  onClick={() => toggleGuide("language")}
                  aria-expanded={openGuide === "language"}
                >

                  <span>🌍 Language Selection</span>

                  <span className="guide-arrow">
                    {openGuide === "language" ? "−" : "+"}
                  </span>

                </button>

                {openGuide === "language" && (
                  <div className="guide-content">

                    <h3>How to Select a Language</h3>

                    <ol>
                      <li>Find the language selector in the top navigation bar.</li>
                      <li>Click the language dropdown.</li>
                      <li>Choose your preferred language from the available options.</li>
                      <li>The selected language will be stored in the language selector.</li>
                    </ol>

                    <p>
                      Note: Changing the selector does not automatically
                      translate the entire website unless translation
                      support is implemented.
                    </p>

                  </div>
                )}

              </article>

            </div>

          </section>

        </main>
      )}

    </div>
  );
}

export default App;
