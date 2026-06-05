import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Cloud, BrainCircuit, Target } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.png';

const About = () => {
  const interests = [
    {
      icon: Cpu,
      title: "ECE Foundations",
      description: "Deepening my knowledge in electronic systems, microcontrollers, and communication protocols."
    },
    {
      icon: Terminal,
      title: "Full-Stack Development",
      description: "Building responsive, modern, scalable MERN stack web applications from front to back."
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      description: "Orchestrating containerized systems with Docker, Kubernetes, and automating workflows."
    },
    {
      icon: BrainCircuit,
      title: "AI Workflows",
      description: "Integrating modern LLMs, prompt engineering, and visual design tools to scale workflow output."
    }
  ];

  return (
    <section id="about" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">About Me</h2>
      </motion.div>

      <div className="grid-2" style={{ marginTop: '20px', alignItems: 'stretch' }}>
        {/* Left Side: Story & Objective */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
        >
          <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '8px' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                flexShrink: 0
              }}>
                <img
                  src={profilePhoto}
                  alt="Anandh Ram Small Portrait"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%'
                  }}
                />
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                  ECE Student & Full Stack Explorer
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Sri Eshwar College of Engineering
                </span>
              </div>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              I am currently pursuing my Bachelor of Engineering in Electronics and Communication Engineering at <strong>Sri Eshwar College of Engineering</strong>. While my foundation is in core engineering, my passion has driven me deeply into full-stack software development and automated cloud infrastructure.
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              I love solving complex problems, writing clean code, and automating workflows. I bridge the physical world of systems engineering with the logical ecosystem of web and cloud development.
            </p>
            
            {/* Career Objective Subcard */}
            <div style={{
              marginTop: 'auto',
              padding: '20px',
              borderRadius: '12px',
              backgroundColor: 'var(--accent-glow)',
              borderLeft: '4px solid var(--accent-secondary)',
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start'
            }}>
              <Target style={{ color: 'var(--accent-secondary)', flexShrink: 0, marginTop: '2px' }} size={24} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  Career Objective
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  To secure a challenging role as a Full-Stack Developer or DevOps Engineer in a progressive organization, where I can apply my engineering knowledge, problem-solving skills, and tech competencies to drive system reliability and build impactful software solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Key Interests Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', justifyItems: 'stretch' }}
        >
          <div className="grid-2" style={{ gap: '20px', height: '100%' }}>
            {interests.map((item, index) => (
              <div key={index} className="card" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '20px',
                textAlign: 'left'
              }}>
                <div style={{
                  color: 'var(--accent-secondary)',
                  backgroundColor: 'var(--accent-glow)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <item.icon size={22} />
                </div>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
