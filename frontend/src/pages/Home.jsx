import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Home.css';
import HomeExtra from '../component/HomeExtra.jsx'

const SERVICES = [
  {
    title: 'Frontend Engineering',
    text: 'Fluid, accessible React interfaces tailored for every screen—from smartphones to 4K smartboards.',
  },
  {
    title: 'Backend & APIs',
    text: 'Secure Node.js, Express, and MongoDB systems built with clean REST architecture and reliable data flow.',
  },
  {
    title: 'Deployment & Scale',
    text: 'End-to-end launch setup with environment security, fast builds, and smooth cloud hosting.',
  },
];

const STATS = [
  { value: 'MERN', label: 'Core Stack' },
  { value: '100%', label: 'Responsive' },
  { value: 'API', label: 'Scalable Backends' },
];

function Home() {
  const location = useLocation();
  const pageRef = useRef(null);

  // Scroll to #work when arriving from another page
  useEffect(() => {
    if (location.hash) {
      document.querySelector(location.hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Reveal elements when they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    pageRef.current.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home" ref={pageRef}>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-eyebrow enter enter-1">Web Developer</p>

          <h1 className="hero-title enter enter-2">
            Building Digital
            <span className="gold-accent"> Experiences.</span>
          </h1>

          <p className="hero-subtitle enter enter-3">
            I design and engineer fast, scalable web applications with clean
            architecture and refined user interfaces that help businesses grow.
          </p>

          <div className="hero-actions enter enter-4">
            <Link to="/contact" className="btn-primary">
              Start a Project
            </Link>
            <a href="#work" className="btn-secondary">
              Explore Work
            </a>
          </div>

          <div className="hero-meta enter enter-5">
            {STATS.map((stat) => (
              <div className="meta-item" key={stat.value}>
                <span className="meta-value">{stat.value}</span>
                <span className="meta-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="highlights">
        <div className="highlights-inner">
          <div className="reveal">
            <p className="section-eyebrow">What I Do</p>
            <h2 className="section-title">Crafted for performance &amp; elegance</h2>
          </div>

          <div className="highlights-grid">
            {SERVICES.map((service, i) => (
              <article
                className="highlight-card reveal"
                style={{ transitionDelay: `${i * 120}ms` }}
                key={service.title}
              >
                <span className="card-index">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <HomeExtra />
    </main>
  );
}

export default Home;