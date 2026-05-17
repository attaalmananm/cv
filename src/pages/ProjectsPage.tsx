import React from 'react';
import './ProjectsPage.css';

import project1_1 from '../assets/project1-1.JPG';
import project2_1 from '../assets/project2-1.JPG';
import portfolio_thumb from '../assets/hero.png';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
}
const projects: Project[] = [
  {
    id: 1,
    title: "Integrated Accounting System for Revenue & Expense Management",
    description: "A comprehensive accounting program designed to manage and record financial operations with accuracy and ease. It allows for the extraction and printing of detailed financial reports, as well as an oil consumption monitoring system and operational organization.",
    tech: ["Excel VBA", "Financial Analysis", "Database Management"],
    image: project1_1,
  },
  {
    id: 2,
    title: "Ready-Mix Concrete Receipt Management System - Taj Arabia Factory",
    description: "An integrated system to organize concrete delivery operations, including creating and printing receipts, managing customer data, and tracking quantities. It features a detailed daily reporting system for stations and drivers, with a backup feature to protect data.",
    tech: ["Excel VBA", "Process Automation", "Data Management"],
    image: project2_1,
  },
  {
    id: 3,
    title: "Personal Portfolio Website (Current Site)",
    description: "Developed a comprehensive website to showcase CV and technical projects. Features a modern responsive design that fully supports the user experience, focusing on performance speed and a smooth interface.",
    tech: ["React", "TypeScript", "Vite", "Vanilla CSS"],
    image: portfolio_thumb,
  }
];

const ProjectsPage: React.FC = () => {
  return (
    <div className="projects-page">
      <div className="container">
        <h1 className="section-title">My Projects & Software</h1>
        <div className="projects-grid">
...
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-img-preview" />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
                {project.link && <a href={project.link} className="btn" target="_blank" rel="noopener noreferrer">View Project</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
