import { useState, useEffect } from 'react'
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa'
import { MdEmail, MdPhone } from 'react-icons/md'
import './App.css'

function App() {
  const targetDate = new Date('2026-07-13T17:00:00').getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <header className="navbar">
        <img src="/logo.png" alt="EvoDoc Logo" className="brand-logo" />
      </header>

      {/* Blurred content area */}
      <div className="blur-overlay">
        <h1 className="title">Launching Soon</h1>
        <div className="timer-container">
          <div className="time-box">
            <span className="time-value">{String(timeLeft.days).padStart(2, '0')}</span>
            <span className="time-label">Days</span>
          </div>
          <div className="time-box">
            <span className="time-value">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="time-label">Hours</span>
          </div>
          <div className="time-box">
            <span className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="time-label">Minutes</span>
          </div>
          <div className="time-box">
            <span className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="time-label">Seconds</span>
          </div>
        </div>
      </div>

      {/* Footer Socials */}
      <footer className="footer-socials">
        <a href="https://www.linkedin.com/company/evodoc-in" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="social-icon" />
        </a>
        <a href="https://www.instagram.com/evodoc.in/" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="social-icon" />
        </a>
        <a href="mailto:contact@evodoc.site">
          <MdEmail className="social-icon" />
        </a>
        <a href="tel:9696767289">
          <MdPhone className="social-icon" />
        </a>
      </footer>
    </div>
  )
}

export default App
