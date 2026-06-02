import React, { useEffect } from 'react';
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
    title: "النظام المحاسبي المتكامل لإدارة الإيرادات والمصروفات",
    description: "برنامج محاسبي متكامل صُمم لإدارة وتسجيل العمليات المالية بدقة وسهولة. يتيح استخراج وطباعة تقارير مالية تفصيلية، بالإضافة إلى نظام مراقبة حركة استهلاك الزيوت وتنظيم العمليات التشغيلية.",
    tech: ["Excel VBA", "تحليل مالي", "إدارة قواعد بيانات"],
    image: project1_1,
  },
  {
    id: 2,
    title: "نظام إدارة سندات الخرسانة الجاهزة - مصنع تاج العربية",
    description: "نظام متكامل لتنظيم عمليات تسليم الخرسانة، يشمل إنشاء وطباعة السندات، إدارة بيانات العملاء، وتتبع الكميات. يتميز بنظام تقارير يومية تفصيلية للمحطات والسائقين، مع ميزة النسخ الاحتياطي لحماية البيانات.",
    tech: ["Excel VBA", "أتمتة العمليات", "إدارة بيانات"],
    image: project2_1,
  },
  {
    id: 3,
    title: "موقع معرض الأعمال الشخصي (الموقع الحالي)",
    description: "تطوير موقع ويب متكامل لعرض السيرة الذاتية والمشاريع التقنية. يتميز بتصميم عصري متجاوب يدعم اللغة العربية بشكل كامل، مع التركيز على سرعة الأداء وتجربة المستخدم السلسة.",
    tech: ["React", "TypeScript", "Vite", "Vanilla CSS"],
    image: portfolio_thumb,
  }
];

const ProjectsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "مشاريعي وبرامجي | عطاالمنان محمد أحمد";
  }, []);

  return (
    <div className="projects-page">
      <div className="container">
        <div className="projects-header">
          <h1>مشاريعي وبرامجي</h1>
          <p>استعراض لمجموعة من الحلول التقنية والأنظمة المحاسبية التي قمت بتطويرها لتبسيط الأعمال وزيادة الكفاءة.</p>
        </div>
        
        <div className="projects-grid">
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
                {project.link ? (
                  <a href={project.link} className="project-btn" target="_blank" rel="noopener noreferrer">عرض المشروع</a>
                ) : (
                  <span className="project-btn" style={{ background: '#10b981', cursor: 'default' }}>تم التسليم</span>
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
