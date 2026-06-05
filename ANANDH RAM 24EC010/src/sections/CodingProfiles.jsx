import React from 'react';
import { Code, Trophy, Star, Target, ExternalLink } from 'lucide-react';
import StatCard from '../components/StatCard';
import { motion } from 'framer-motion';

const CodingProfiles = () => {
  return (
    <section id="profiles" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Coding Profiles</h2>
      </motion.div>

      <div className="grid-2" style={{ marginTop: '20px', gap: '30px' }}>
        {/* LeetCode Container */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                backgroundColor: 'rgba(255, 161, 22, 0.1)',
                color: '#FFA116',
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800'
              }}>
                LC
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>LeetCode</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Problem Solving & Algorithms</span>
              </div>
            </div>
            <a
              href="https://leetcode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem' }}
            >
              View Profile
              <ExternalLink size={12} />
            </a>
          </div>

          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Actively resolving algorithmic design challenges, honing runtime optimizations, and studying data structure applications.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            <StatCard
              icon={Code}
              value="60"
              suffix="+"
              title="Problems Solved"
              subtitle="Easy / Medium / Hard"
            />
            <StatCard
              icon={Target}
              value="2091410"
              suffix=""
              title="Global Rank"
              subtitle="Top Percentile"
            />
          </div>
        </motion.div>

        {/* SkillRack Container */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                backgroundColor: 'rgba(0, 180, 216, 0.1)',
                color: 'var(--accent-secondary)',
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800'
              }}>
                SR
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>SkillRack</h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Challenges & Contests</span>
              </div>
            </div>
            <a
              href="https://www.skillrack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem' }}
            >
              View Profile
              <ExternalLink size={12} />
            </a>
          </div>

          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Engaging in competitive programming platforms, completing daily coding sprints, and ranking on local scoreboards.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '16px'
          }}>
            <StatCard
              icon={Trophy}
              value="450"
              suffix="+"
              title="Problems Solved"
              subtitle="Daily Sprints Completed"
            />
            <StatCard
              icon={Star}
              value="122"
              suffix="+"
              title="Bronze Medals"
              subtitle="Earned in Speed Sprints"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;
