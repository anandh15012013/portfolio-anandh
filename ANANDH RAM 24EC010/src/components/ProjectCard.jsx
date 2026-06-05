import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectCard = ({ title, description, image, tags, liveLink, githubLink }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="card project-card-panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        padding: '0',
      }}
    >
      {/* Image Wrap */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        overflow: 'hidden',
        backgroundColor: '#0c1527',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform var(--transition-medium) ease',
          }}
          className="project-img"
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(tobottom, transparent 60%, rgba(7, 13, 25, 0.8))',
          pointerEvents: 'none'
        }} />
      </div>

      {/* Content Wrap */}
      <div style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        gap: '16px'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.4rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: '700',
            marginBottom: '8px',
            color: 'var(--text-primary)'
          }}>
            {title}
          </h3>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.5',
          }}>
            {description}
          </p>
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: 'auto' }}>
          {tags.map((tag, i) => (
            <span key={i} className="badge" style={{ margin: '0' }}>{tag}</span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '16px',
          marginTop: '8px'
        }}>
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '0.9rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Github size={16} />
            View Repository (GitHub)
          </a>
        </div>
      </div>
      
      <style>{`
        .project-card-panel:hover .project-img {
          transform: scale(1.05);
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectCard;
