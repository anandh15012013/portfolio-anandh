import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Components
import LoadingScreen from './components/LoadingScreen';
import ThemeToggle from './components/ThemeToggle';
import Navbar from './components/Navbar';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import CodingProfiles from './sections/CodingProfiles';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// App CSS styling transitions
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLightMode, setIsLightMode] = useState(() => {
    // Check local storage or fallback to system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      return savedTheme === 'light';
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches;
  });

  const [scrollProgress, setScrollProgress] = useState(0);

  // Loading timer simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  // Theme Syncing Effect
  useEffect(() => {
    const root = document.documentElement;
    if (isLightMode) {
      root.classList.add('light-mode');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      root.classList.remove('light-mode');
      localStorage.setItem('portfolio-theme', 'dark');
    }
  }, [isLightMode]);

  // Scroll Progress Effect
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        setScrollProgress(scrolled);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  return (
    <>
      {/* 1. Preloader Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* 2. Theme Toggle Trigger */}
      <ThemeToggle isLightMode={isLightMode} toggleTheme={toggleTheme} />

      {/* 3. Top Scroll Indicator */}
      <div 
        className="scroll-progress" 
        style={{ width: `${scrollProgress}%` }} 
      />

      {/* 4. Website Application Wrap */}
      <div className="app-container" style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <CodingProfiles />
          <Achievements />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </>
  );
}

export default App;
