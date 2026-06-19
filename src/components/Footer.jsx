const footerLinks = {
  'NutriTrack': ['About Us', 'Our Mission', 'The Science', 'Blog'],
  'Quick Links': ['Home', 'Meal Tips', 'Nutrition', 'AI Planner'],
  'Resources':   ['Calorie Calculator', 'Macro Guide', 'Recipe Library', 'FAQ'],
  'Legal':       ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'],
};

export default function Footer() {
  return (
    <footer style={{
      background: 'rgba(0,0,0,0.4)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      paddingTop: 60, paddingBottom: 24,
    }}>
      <div className="container">
        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, boxShadow: '0 4px 14px rgba(34,197,94,0.3)',
              }}>ðŸ¥—</div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>
                NutriTrack <span style={{ color: '#22c55e' }}>Tips</span>
              </span>
            </div>
            <p style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.82rem', lineHeight: 1.7, marginBottom: 20, maxWidth: 220 }}>
              Science-backed nutrition advice and AI-powered meal planning to help you reach your health goals.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { label: 'Twitter', icon: 'ð•' },
                { label: 'Instagram', icon: 'ðŸ“¸' },
                { label: 'YouTube', icon: 'â–¶' },
                { label: 'TikTok', icon: 'â™ª' },
              ].map(social => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, color: 'rgba(232,245,233,0.6)',
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(34,197,94,0.15)';
                    e.currentTarget.style.borderColor = 'rgba(34,197,94,0.35)';
                    e.currentTarget.style.color = '#22c55e';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = 'rgba(232,245,233,0.6)';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 style={{
                fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#fff',
                fontSize: '.8rem', letterSpacing: '.5px', textTransform: 'uppercase',
                marginBottom: 16,
              }}>{category}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        color: 'rgba(232,245,233,0.45)', fontSize: '.82rem',
                        textDecoration: 'none', transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = '#22c55e'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(232,245,233,0.45)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter bottom bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20,
          padding: '24px 28px',
          background: 'rgba(34,197,94,0.06)',
          border: '1px solid rgba(34,197,94,0.15)',
          borderRadius: 16, marginBottom: 32,
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#fff', fontSize: '.95rem', marginBottom: 4 }}>
              ðŸ“¬ Weekly Nutrition Digest
            </div>
            <div style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.78rem' }}>
              Get science-backed tips and new meal plans delivered every Monday.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="email"
              id="footer-newsletter-email"
              placeholder="your@email.com"
              style={{
                padding: '10px 16px',
                background: 'rgba(255,255,255,0.07)',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: 99, color: '#fff',
                fontFamily: 'var(--font-body)', fontSize: '.82rem', outline: 'none',
                width: 220,
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(34,197,94,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
            />
            <button className="btn btn-primary btn-sm" id="footer-newsletter-submit" style={{ borderRadius: 99, padding: '10px 20px' }}>
              Subscribe
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: 24 }} />

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'rgba(232,245,233,0.3)', fontSize: '.78rem' }}>
            Â© {new Date().getFullYear()} NutriTrack Tips. All rights reserved. Made with ðŸ’š for healthier lives.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#"
                style={{ color: 'rgba(232,245,233,0.3)', fontSize: '.75rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#22c55e'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(232,245,233,0.3)'}
              >{item}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer > .container > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer > .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

