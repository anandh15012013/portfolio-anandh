import React from 'react';
import { GraduationCap, Landmark, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationList = [
    {
      degree: "B.E. Electronics and Communication Engineering",
      institution: "Sri Eshwar College of Engineering",
      period: "2024 - 2028",
      gradeType: "CGPA",
      grade: "7.1 / 10",
      details: "Developing foundations in digital electronics, signal processing, VLSI designs, embedded microcontrollers, and modern computing interfaces. Active participant in technical clubs and internships."
    },
    {
      degree: "Higher Secondary Education (HSE)",
      institution: "Alphonsa Matriculation Higher Secondary School",
      period: "2022 - 2024",
      gradeType: "Percentage",
      grade: "78.17%",
      details: "Completed standard secondary curriculum with majors in Physics, Chemistry, Mathematics, and Computer Science."
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Alphonsa Matriculation Higher Secondary School",
      period: "2021 - 2022",
      gradeType: "Percentage",
      grade: "81.20%",
      details: "Foundational secondary education focusing on general mathematics, science, and languages."
    }
  ];

  return (
    <section id="education" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Education</h2>
      </motion.div>

      <div className="grid-3" style={{ marginTop: '20px', gap: '24px' }}>
        {educationList.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card glass-panel"
            style={{
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'left',
              height: '100%'
            }}
          >
            {/* Header Icon & Period */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <div style={{
                color: 'var(--accent-secondary)',
                backgroundColor: 'var(--accent-glow)',
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {index === 0 ? <GraduationCap size={24} /> : <Landmark size={24} />}
              </div>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: '600',
                color: 'var(--text-muted)',
                backgroundColor: 'var(--border-color)',
                padding: '4px 12px',
                borderRadius: '20px'
              }}>
                {edu.period}
              </span>
            </div>

            {/* Degree and Institution */}
            <div style={{ flexGrow: 1, marginBottom: '20px' }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '700',
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)',
                marginBottom: '8px',
                lineHeight: '1.4'
              }}>
                {edu.degree}
              </h3>
              <p style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                fontWeight: '500',
                marginBottom: '12px'
              }}>
                {edu.institution}
              </p>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: '1.5'
              }}>
                {edu.details}
              </p>
            </div>

            {/* Grade Display */}
            <div style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Award size={18} style={{ color: 'var(--accent-secondary)' }} />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                {edu.gradeType}:
              </span>
              <span style={{
                fontSize: '1rem',
                fontWeight: '700',
                color: 'var(--accent-secondary)'
              }}>
                {edu.grade}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
