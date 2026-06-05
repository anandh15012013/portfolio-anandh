import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const StatCard = ({ icon: Icon, value, suffix = "", title, subtitle }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    // Parse the numerical part of the value
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
    if (numericValue === 0) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 1500; // 1.5s
    const startTime = performance.now();

    const animateCount = (timestamp) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * numericValue);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(numericValue);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, value]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card stat-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {Icon && (
        <div style={{
          color: 'var(--accent-secondary)',
          backgroundColor: 'var(--accent-glow)',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
        }}>
          <Icon size={26} />
        </div>
      )}
      
      <div style={{
        fontSize: '2.5rem',
        fontWeight: '800',
        fontFamily: 'var(--font-heading)',
        color: 'var(--text-primary)',
        lineHeight: '1',
        marginBottom: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <span>{count}</span>
        <span style={{ color: 'var(--accent-secondary)' }}>{suffix}</span>
      </div>

      <div style={{
        fontWeight: '600',
        fontSize: '1rem',
        color: 'var(--text-primary)',
        marginBottom: '4px'
      }}>
        {title}
      </div>

      {subtitle && (
        <div style={{
          fontSize: '0.85rem',
          color: 'var(--text-secondary)'
        }}>
          {subtitle}
        </div>
      )}
    </motion.div>
  );
};

export default StatCard;
