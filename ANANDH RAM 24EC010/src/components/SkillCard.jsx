import React from 'react';
import { motion } from 'framer-motion';

const SkillCard = ({ title, icon: Icon, skills }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="card skill-card-panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {Icon && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            backgroundColor: 'var(--accent-glow)',
            color: 'var(--accent-secondary)'
          }}>
            <Icon size={22} />
          </div>
        )}
        <h3 style={{
          fontSize: '1.25rem',
          fontFamily: 'var(--font-heading)',
          fontWeight: '600'
        }}>{title}</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flexGrow: 1 }}>
        {skills.map((skill, index) => (
          <motion.div key={index} variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', fontSize: '0.9rem' }}>
              <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{skill.name}</span>
              <span style={{ marginLeft: 'auto', fontWeight: '600', color: 'var(--accent-secondary)' }}>{skill.level}%</span>
            </div>
            
            <div style={{
              height: '6px',
              backgroundColor: 'var(--border-color)',
              borderRadius: '3px',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                  borderRadius: '3px'
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;
