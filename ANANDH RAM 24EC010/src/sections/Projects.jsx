import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';

// Import local generated image assets
import bmiImg from '../assets/bmi_calculator.png';
import vehicleImg from '../assets/vehicle_system.png';

const Projects = () => {
  const projectList = [
    {
      title: "Vehicle Management and Service System",
      description: "Developed a Vehicle Management and Service System to register vehicles, track service history, and manage maintenance records. Implemented database integration, record updates, and service scheduling features to ensure efficient and organized vehicle data management.",
      image: vehicleImg,
      tags: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js", "Database Integration"],
      githubLink: "https://github.com"
    },
    {
      title: "BMI Calculator",
      description: "Developed a BMI Calculator using Python that calculates Body Mass Index from user-provided height and weight inputs. Implemented arithmetic operations and conditional statements to classify health status into standard BMI categories, demonstrating core programming and logical decision-making skills.",
      image: bmiImg,
      tags: ["Python", "Control Flow", "Data Classification", "GUI Layout"],
      githubLink: "https://github.com"
    }
  ];

  return (
    <section id="projects" className="section" style={{ paddingBottom: '60px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Academic & Personal Projects</h2>
      </motion.div>

      <div className="grid-2" style={{ marginTop: '20px', gap: '30px' }}>
        {projectList.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            tags={project.tags}
            liveLink={project.liveLink}
            githubLink={project.githubLink}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
