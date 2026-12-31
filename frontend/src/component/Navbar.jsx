import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/#work' },
  { label: 'Contact', to: '/contact' },
  { label: 'Projects', to: '/projects'},
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">SATYAM.DEV</span>
        </Link>

        {/* Desktop Links */}
        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) =>
            item.to.includes('#') ? (
              <a key={item.label} href={item.to} className="nav-link">
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link to="/contact" className="nav-cta">
            Hire Me
          </Link>
        </nav>

        {/* Hamburger Button (Mobile / Tablet) */}
        <button
          type="button"
          className={`hamburger ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
      >
        <nav className="mobile-links" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) =>
            item.to.includes('#') ? (
              <a
                key={item.label}
                href={item.to}
                className="mobile-link"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `mobile-link ${isActive ? 'is-active' : ''}`
                }
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link to="/contact" className="mobile-cta" onClick={closeMenu}>
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;