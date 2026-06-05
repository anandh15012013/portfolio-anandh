import React from 'react';
import { Award, Layers, Sparkles, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const list = [
    {
      title: "Full Stack Development Experience",
      desc: "Successfully built and deployed multiple client-facing and internal full-stack projects using React, Node, and MongoDB databases.",
      icon: Code2
    },
    {
      title: "DevOps & SRE Competence",
      desc: "Gained operational expertise in Docker, Kubernetes, automated deployments, and configuring Linux runtime systems during university internships.",
      icon: Layers
    },
    {
      title: "Problem Solving Badges",
      desc: "Accumulated 450+ speed problems resolved and earned 122+ Bronze Medals on SkillRack along with 60+ challenges solved on LeetCode.",
      icon: Award
    },
    {
      title: "AI Prompt Engineering",
      desc: "Designed specialized text instruction models and automated developer workflow tasks using Generative AI model integrations.",
      icon: Sparkles
    }
  ];

  return (
    <section id="achievements" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Key Achievements</h2>
      </motion.div>

      <div className="grid-4" style={{ marginTop: '20px', gap: '20px' }}>
        {list.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'left',
              padding: '24px',
              height: '100%'
            }}
          >
            <div style={{
              color: 'var(--accent-secondary)',
              backgroundColor: 'var(--accent-glow)',
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <item.icon size={22} />
            </div>
            
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '700',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.4',
              marginBottom: '8px'
            }}>
              {item.title}
            </h3>

            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.5'
            }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
