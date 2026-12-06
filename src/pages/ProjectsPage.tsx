import React, { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './ProjectsPage.css';

import project1_1 from '../assets/project1-1.webp';
import project2_1 from '../assets/project2-1.webp';
import portfolio_thumb from '../assets/portfolio-site.webp';

const projectImages = [project1_1, project2_1, portfolio_thumb];
const projectLinks: (string | undefined)[] = [undefined, undefined, undefined];

const ProjectsPage: React.FC = () => {
  const { c } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = c.titles.projects;
  }, [c]);

  return (
    <div className="projects-page">
      <div className="container">
        <div className="projects-header">
          <h1>{c.projects.pageTitle}</h1>
          <p>{c.projects.pageSubtitle}</p>
        </div>

        <div className="projects-grid">
          {c.projects.items.map((project, i) => (
            <div key={i} className="project-card">
              <div className="project-image-container">
                <img src={projectImages[i]} alt={project.title} className="project-img-preview" />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
                {projectLinks[i] ? (
                  <a href={projectLinks[i]} className="project-btn" target="_blank" rel="noopener noreferrer">{c.projects.viewProject}</a>
                ) : (
                  <span className="project-badge">{c.projects.delivered}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
