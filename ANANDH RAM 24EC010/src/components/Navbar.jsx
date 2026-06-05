import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const links = [
    { name: "About", url: "#about" },
    { name: "Skills", url: "#skills" },
    { name: "Experience", url: "#experience" },
    { name: "Projects", url: "#projects" },
    { name: "Education", url: "#education" },
    { name: "Certifications", url: "#certifications" },
    { name: "Coding Profiles", url: "#profiles" },
    { name: "Contact", url: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 99,
        transition: 'background var(--transition-medium), padding var(--transition-medium), border-color var(--transition-medium)',
        backgroundColor: isScrolled ? 'var(--navbar-bg)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        padding: isScrolled ? '16px 5%' : '24px 5%'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            <Code2 size={24} style={{ color: 'var(--accent-secondary)' }} />
            <span>ANANDH RAM</span>
          </a>

          {/* Desktop Menu */}
          <nav className="desktop-menu" style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
            {links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: 'var(--text-secondary)',
                  transition: 'color var(--transition-fast)'
                }}
                className="nav-link"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              width: '100%',
              backgroundColor: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-color)',
              padding: '20px 5%',
              zIndex: 98,
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
            className="mobile-drawer"
          >
            {links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                onClick={() => setIsOpen(false)}
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: 'var(--text-secondary)',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.02)'
                }}
                className="nav-link"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link:hover {
          color: var(--accent-secondary) !important;
        }
        @media (max-width: 1024px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
