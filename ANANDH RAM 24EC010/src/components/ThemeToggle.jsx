import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = ({ isLightMode, toggleTheme }) => {
  return (
    <motion.button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 999,
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--shadow-lg)',
        backdropFilter: 'blur(10px)',
        color: 'var(--text-primary)',
        outline: 'none',
      }}
    >
      {isLightMode ? (
        <Moon size={20} strokeWidth={2.5} />
      ) : (
        <Sun size={20} strokeWidth={2.5} />
      )}
      
      <style>{`
        .theme-toggle-btn:focus-visible {
          border-color: var(--accent-secondary) !important;
          box-shadow: 0 0 15px var(--accent-glow) !important;
        }
      `}</style>
    </motion.button>
  );
};

export default ThemeToggle;
