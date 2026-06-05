import React from 'react';
import { ShieldCheck, Award, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    {
      title: "Introduction to Cloud Computing Foundations Badge",
      issuer: "IBM Coursera",
      year: "2025",
      category: "Cloud & Infrastructure"
    },
    {
      title: "Cloud Computing Foundations",
      issuer: "Oracle",
      year: "2025",
      category: "Cloud & Infrastructure"
    },
    {
      title: "Master HTML and CSS",
      issuer: "Udemy",
      year: "2025",
      category: "Frontend Development"
    },
    {
      title: "Introduction to C (Red Hat System)",
      issuer: "SoloLearn",
      year: "2024",
      category: "Programming Basics"
    },
    {
      title: "Ultimate Blender A-Z Guide",
      issuer: "Udemy",
      year: "2024",
      category: "3D Design & Art"
    }
  ];

  return (
    <section id="certifications" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Certifications</h2>
      </motion.div>

      <div className="grid-3" style={{ marginTop: '20px', gap: '20px' }}>
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'left',
              padding: '24px',
              height: '100%',
              position: 'relative'
            }}
          >
            {/* Category tag */}
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              color: 'var(--accent-secondary)',
              letterSpacing: '1px',
              marginBottom: '12px'
            }}>
              {cert.category}
            </div>

            {/* Cert Title */}
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '700',
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
              lineHeight: '1.4',
              marginBottom: '16px',
              flexGrow: 1
            }}>
              {cert.title}
            </h3>

            {/* Issuer & Year */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '14px',
              marginTop: 'auto'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={16} style={{ color: 'var(--accent-secondary)' }} />
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
                  {cert.issuer}
                </span>
              </div>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: '600',
                color: 'var(--text-muted)',
                backgroundColor: 'var(--border-color)',
                padding: '2px 10px',
                borderRadius: '12px'
              }}>
                {cert.year}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
