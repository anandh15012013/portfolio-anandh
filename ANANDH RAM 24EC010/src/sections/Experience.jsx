import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience = () => {
  const internships = [
    {
      role: "DevOps and SRE Intern",
      company: "Sri Eshwar College of Engineering",
      period: "2026",
      description: "Assisted in deploying and managing applications using Docker, Kubernetes, and Linux while monitoring system performance and reliability. Gained hands-on experience in CI/CD pipelines, cloud infrastructure, automation, and troubleshooting production environments."
    },
    {
      role: "MERN Stack Intern",
      company: "Sri Eshwar College of Engineering",
      period: "2025",
      description: "Experienced in full-stack development using the MERN stack (MongoDB, Express.js, React.js, Node.js). Engineered dynamic and responsive web applications, developed secure RESTful services, handled efficient database management, and ensured smooth integration between client-side and server-side components to build robust and scalable solutions."
    }
  ];

  return (
    <section id="experience" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Work Experience</h2>
      </motion.div>

      {/* Timeline Wrapper */}
      <div style={{
        position: 'relative',
        maxWidth: '800px',
        margin: '40px auto 0',
        paddingLeft: '32px'
      }}>
        {/* Timeline Axis Line */}
        <div style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '12px',
          width: '2px',
          background: 'linear-gradient(to bottom, var(--accent-secondary) 0%, var(--border-color) 100%)',
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {internships.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ position: 'relative' }}
            >
              {/* Timeline Marker Dot */}
              <div style={{
                position: 'absolute',
                left: '-32px',
                top: '6px',
                transform: 'translateX(-50%)',
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-primary)',
                border: '4px solid var(--accent-secondary)',
                boxShadow: '0 0 10px var(--accent-glow)',
                zIndex: 2,
                transition: 'transform 0.3s ease'
              }} className="timeline-marker" />

              {/* Experience Card */}
              <div className="card glass-panel" style={{
                padding: '24px',
                textAlign: 'left'
              }}>
                {/* Meta details */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '16px'
                }}>
                  <div>
                    <h3 style={{
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-heading)'
                    }}>
                      {job.role}
                    </h3>
                    <h4 style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: 'var(--accent-secondary)',
                      marginTop: '2px'
                    }}>
                      {job.company}
                    </h4>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--text-muted)',
                    backgroundColor: 'var(--border-color)',
                    padding: '6px 14px',
                    borderRadius: '20px'
                  }}>
                    <Calendar size={14} />
                    {job.period}
                  </div>
                </div>

                {/* Paragraph Content */}
                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {job.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .timeline-marker:hover {
          transform: translateX(-50%) scale(1.2) !important;
        }
      `}</style>
    </section>
  );
};

export default Experience;
