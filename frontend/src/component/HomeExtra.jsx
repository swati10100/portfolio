import { Link } from 'react-router-dom';
import '../styles/HomeExtra.css';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB','Python', 'Git'];

const STEPS = [
  { title: 'Discuss', text: 'We talk about your goals, features and timeline.' },
  { title: 'Design', text: 'I plan the layout and share it for your feedback.' },
  { title: 'Build', text: 'I develop the site and keep you updated.' },
  { title: 'Launch', text: 'I deploy it and help with fixes.' },
];

export default function HomeExtra() {
  return (
    <>
      <section className="extra">
        <div className="highlights-inner reveal">
          <p className="section-eyebrow">Skills</p>
          <h2 className="section-title">Tools I work with</h2>
          <ul className="skills">
            {SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <Link to="/projects" className="btn-secondary">See my projects</Link>
        </div>
      </section>

      <section className="extra extra--alt">
        <div className="highlights-inner reveal">
          <p className="section-eyebrow">Process</p>
          <h2 className="section-title">How we’ll work together</h2>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="extra extra--cta">
        <div className="highlights-inner reveal">
          <h2 className="section-title">Have a project in mind?</h2>
          <Link to="/contact" className="btn-primary">Start a Project</Link>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} SATYAM.DEV</span>
        <a href="mailto:satyamk94162@gmail.com">Email</a>
        <a href="https://github.com/swati10100" target="_blank" rel="noreferrer">GitHub</a>
      </footer>
    </>
  );
}