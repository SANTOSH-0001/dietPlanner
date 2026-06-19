import { useState, useEffect } from 'react';

export default function Navbar({ onPlannerClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Meal Tips', href: '#meal-tips' },
    { label: 'Nutrition', href: '#nutrition' },
    { label: 'Planner', href: '#planner' },
    { label: 'Tips', href: '#portion-tips' },
  ];

  return (
    <header
      id="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        background: scrolled
          ? 'rgba(10,15,10,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(34,197,94,0.12)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            boxShadow: '0 4px 14px rgba(34,197,94,0.35)',
          }}>🥗</div>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '1.15rem',
            color: '#fff',
            letterSpacing: '-0.3px',
          }}>
            NutriTrack <span style={{ color: '#22c55e' }}>Tips</span>
          </span>
        </a>

        {/* Nav Links — Desktop */}
        <nav className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              style={{
                padding: '8px 16px',
                borderRadius: 99,
                fontSize: '.875rem',
                fontWeight: 500,
                color: 'rgba(232,245,233,0.75)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#22c55e';
                e.currentTarget.style.background = 'rgba(34,197,94,0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(232,245,233,0.75)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn btn-primary btn-sm hide-mobile"
            onClick={onPlannerClick}
            id="nav-get-started"
          >
            Get Started Free
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              padding: '8px 10px',
              cursor: 'pointer',
              color: '#e8f5e9',
              fontSize: 18,
            }}
            className="hamburger"
            id="hamburger-btn"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(10,15,10,0.97)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(34,197,94,0.15)',
          padding: '16px 24px 24px',
          animation: 'fadeIn 0.2s ease',
        }}>
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '12px 16px',
                color: 'rgba(232,245,233,0.8)',
                textDecoration: 'none',
                borderRadius: 8,
                fontWeight: 500,
                fontSize: '.95rem',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            className="btn btn-primary"
            onClick={() => { onPlannerClick(); setMenuOpen(false); }}
            style={{ width: '100%', marginTop: 16 }}
            id="mobile-get-started"
          >
            Get Started Free
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hamburger { display: block !important; }
        }
      `}</style>
    </header>
  );
}
