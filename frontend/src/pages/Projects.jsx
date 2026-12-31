import { useEffect } from 'react';
import '../styles/Projects.css';

// Add new projects to this list. Leave live or code empty to hide that link.
const PROJECTS = [
  {
    title: 'Developer Portfolio',
    description:
      'A responsive portfolio website with a contact form connected to a Node.js backend.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB'],
    live: '',
    code: 'https://github.com/swati10100/portfolio',
  },
  {
    title: 'Fire Kitchen',
    description: 'A food website where visitors can explore the menu.',
    tech: [],
    live: 'https://firekitchen.onrender.com',
    code: '',
  },
  {
    title: 'Shree Jee',
    description: 'An e-commerce website for clothing showrooms.',
    tech: [],
    live: 'https://shreejee-demo.onrender.com',
    code: '',
  },
  {
    title:'Romano Restaurant',
    description:'A professional website for luxury restaurants',
    tech:[],
    live:'https://romano-demo.onrender.com',
    code:'',
  }
];

export default function Projects() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="projects">
      <div className="projects-inner">
        <h1>Projects</h1>
        <p className="projects-intro">Things I have built.</p>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <article
              className="project-card"
              style={{ animationDelay: `${i * 120}ms` }}
              key={project.title}
            >
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <ul className="project-tech">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                )}
                {project.code && (
                  <a href={project.code} target="_blank" rel="noreferrer">
                    View code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}