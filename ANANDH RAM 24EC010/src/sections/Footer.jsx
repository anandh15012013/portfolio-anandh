import React from 'react';
import { Linkedin, Github, Code } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "About", url: "#about" },
    { name: "Skills", url: "#skills" },
    { name: "Experience", url: "#experience" },
    { name: "Projects", url: "#projects" },
    { name: "Education", url: "#education" },
    { name: "Certifications", url: "#certifications" },
    { name: "Profiles", url: "#profiles" },
    { name: "Contact", url: "#contact" }
  ];

  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-secondary)',
      padding: '40px 5% 30px',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        {/* Navigation & Logo */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px'
        }}>
          {/* Logo */}
          <div style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            fontFamily: 'var(--font-heading)',
            color: 'var(--text-primary)',
            letterSpacing: '1px'
          }}>
            ANANDH RAM
          </div>

          {/* Quick Links */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            {links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  transition: 'color var(--transition-fast)'
                }}
                className="footer-link"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-footer-link"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-footer-link"
            >
              <Github size={18} />
            </a>
            <a
              href="https://leetcode.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="social-footer-link"
            >
              <Code size={18} />
            </a>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            &copy; {currentYear} ANANDH RAM. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Designed for ECE & Full Stack Excellence</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: var(--accent-secondary) !important;
        }
        .social-footer-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background-color: var(--card-bg);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }
        .social-footer-link:hover {
          color: var(--accent-secondary);
          border-color: var(--accent-secondary);
          background-color: var(--card-hover-bg);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
