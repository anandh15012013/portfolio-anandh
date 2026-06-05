import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Code } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.png';

const Hero = () => {
  const titles = [
    "ECE Student",
    "Full-Stack Developer",
    "DevOps & Cloud Enthusiast"
  ];
  
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentTitle = titles[index];
    const typingSpeed = isDeleting ? 40 : 100;

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
        if (displayedText === currentTitle) {
          timer = setTimeout(() => setIsDeleting(true), 2000); // Wait before delete
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      } else {
        setDisplayedText(currentTitle.slice(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setIndex((prevIndex) => (prevIndex + 1) % titles.length);
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, index]);

  return (
    <section id="hero" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '120px',
      paddingBottom: '60px',
    }}>
      <div className="grid-2" style={{ alignItems: 'center', width: '100%' }}>
        {/* Left column: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}
        >
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: 'var(--accent-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                display: 'block',
                marginBottom: '10px'
              }}
            >
              Welcome to my portfolio
            </motion.span>
            
            <h1 style={{
              fontSize: '4.2rem',
              fontWeight: '800',
              lineHeight: '1.1',
              letterSpacing: '-1.5px',
              margin: '0 0 16px',
              fontFamily: 'var(--font-heading)',
            }}>
              Hi, I'm <br />
              <span style={{
                background: 'linear-gradient(135deg, var(--text-primary), var(--accent-secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>ANANDH RAM</span>
            </h1>

            {/* Typing Container */}
            <div style={{ minHeight: '36px', display: 'flex', alignItems: 'center' }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '500',
                color: 'var(--text-secondary)',
                margin: 0,
                display: 'flex',
                alignItems: 'center'
              }}>
                <span>{displayedText}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  style={{
                    display: 'inline-block',
                    width: '3px',
                    height: '24px',
                    backgroundColor: 'var(--accent-secondary)',
                    marginLeft: '4px'
                  }}
                />
              </h2>
            </div>
          </div>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '540px',
            lineHeight: '1.6',
          }}>
            Passionate about building scalable web applications, cloud-native solutions, and intelligent software systems. I enjoy transforming innovative ideas into real-world digital experiences through modern technologies and continuous learning.
          </p>

          {/* Button groups */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
            <a href="/resume.pdf" download="Anandh_Ram_Resume.pdf" className="btn btn-primary">
              <Download size={18} />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
              <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn-secondary" style={{ border: '1px solid var(--accent-secondary)', color: 'var(--accent-secondary)' }}>
              View Projects
            </a>
          </div>

          {/* Social Profiles */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '20px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>CONNECT:</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="LeetCode Profile"
              >
                <Code size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right column: Profile Photo Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          {/* Neon Glow Circle Background */}
          <div style={{
            position: 'absolute',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
            filter: 'blur(30px)',
            zIndex: 0,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }} />

          {/* Slow Floating Wrapper */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            style={{ position: 'relative', zIndex: 1 }}
          >
            {/* Glass Card Background Container */}
            <div className="glass-panel" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              borderRadius: '32px',
              borderWidth: '1px',
              backgroundColor: 'var(--card-bg)',
              boxShadow: 'var(--shadow-lg), 0px 10px 40px var(--accent-glow)'
            }}>
              {/* Image Circle Ring Container */}
              <div style={{
                position: 'relative',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {/* Rotating Gradient Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    inset: '-6px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary), #6366f1, var(--accent-secondary), var(--accent-primary))',
                    zIndex: 0,
                    opacity: 0.85
                  }}
                />

                {/* Inner Profile Image Crop */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '280px',
                    height: '280px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '5px solid var(--bg-primary)',
                    backgroundColor: 'var(--bg-secondary)',
                    boxShadow: 'inset 0px 4px 10px rgba(0, 0, 0, 0.4), 0px 8px 24px rgba(0, 0, 0, 0.3)',
                    cursor: 'pointer'
                  }}
                >
                  <img
                    src={profilePhoto}
                    alt="ANANDH RAM"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%'
                    }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .social-icon-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .social-icon-link:hover {
          color: var(--accent-secondary);
          border-color: var(--accent-secondary);
          background-color: var(--card-hover-bg);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px var(--accent-glow);
        }
      `}</style>
    </section>
  );
};

export default Hero;
