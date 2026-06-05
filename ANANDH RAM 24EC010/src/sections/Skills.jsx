import React from 'react';
import { Code2, Layout, Server, Database, Container, BarChart2, Lightbulb } from 'lucide-react';
import SkillCard from '../components/SkillCard';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: Code2,
      skills: [
        { name: "C", level: 80 },
        { name: "Java", level: 75 },
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 80 }
      ]
    },
    {
      title: "Frontend",
      icon: Layout,
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "React.js", level: 80 }
      ]
    },
    {
      title: "Backend",
      icon: Server,
      skills: [
        { name: "Node.js", level: 78 },
        { name: "Express.js", level: 75 }
      ]
    },
    {
      title: "Database",
      icon: Database,
      skills: [
        { name: "MongoDB", level: 82 },
        { name: "SQL", level: 75 }
      ]
    },
    {
      title: "DevOps",
      icon: Container,
      skills: [
        { name: "Docker", level: 78 },
        { name: "Kubernetes", level: 70 },
        { name: "Linux", level: 80 },
        { name: "Git & GitHub", level: 85 }
      ]
    },
    {
      title: "Libraries & Analysis",
      icon: BarChart2,
      skills: [
        { name: "NumPy", level: 75 },
        { name: "Pandas", level: 75 },
        { name: "Matplotlib", level: 70 }
      ]
    },
    {
      title: "AI & Other",
      icon: Lightbulb,
      skills: [
        { name: "Prompt Engineering", level: 90 },
        { name: "AI Workflow Design", level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Technical Skills</h2>
      </motion.div>

      <div className="grid-3" style={{ marginTop: '20px', gap: '24px' }}>
        {skillCategories.map((category, index) => (
          <SkillCard
            key={index}
            title={category.title}
            icon={category.icon}
            skills={category.skills}
          />
        ))}
      </div>
    </section>
  );
};

export default Skills;
