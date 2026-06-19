const heroImg = '/hero_food.png';

const stats = [
  { value: '50K+', label: 'Meal Plans Generated' },
  { value: '200+', label: 'Nutrition Tips' },
  { value: '4.9★', label: 'User Rating' },
  { value: '100%', label: 'AI Powered' },
];

export default function HeroSection({ onPlannerClick }) {
  return (
    <section id="home" className="section" style={{ paddingTop: 140, paddingBottom: 100, position: 'relative', overflow: 'hidden' }}>
      {/* Background radial glows */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-5%',
        width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, right: '-10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>

          {/* Left — Copy */}
          <div style={{ animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both' }}>
            <div className="badge badge-green animate-fadeUp" style={{ marginBottom: 20 }}>
              <span>✦</span> AI-Powered Nutrition
            </div>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              color: '#fff',
              marginBottom: 24,
            }}>
              Fuel Your Potential,{' '}
              <span style={{
                background: 'linear-gradient(135deg, #22c55e, #4ade80, #86efac)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Simplify Your Plate.</span>
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: 'rgba(232,245,233,0.65)',
              lineHeight: 1.75,
              marginBottom: 36,
              maxWidth: 480,
            }}>
              Discover science-backed nutrition tips and get a personalized AI meal plan tailored to your goals — in under 30 seconds. No guesswork, just results.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 48 }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={onPlannerClick}
                id="hero-get-plan"
              >
                <span>🎯</span> Get My Free Plan
              </button>
              <a href="#meal-tips" className="btn btn-outline btn-lg" id="hero-learn-more">
                <span>→</span> Explore Tips
              </a>
            </div>

            {/* Social Proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex' }}>
                {['🧑‍🍳','👩‍⚕️','🏃','💪','👨‍💻'].map((e, i) => (
                  <div key={i} style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: `hsl(${130 + i * 20}, 50%, ${25 + i * 5}%)`,
                    border: '2px solid var(--dark-900)',
                    marginLeft: i === 0 ? 0 : -10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16,
                  }}>{e}</div>
                ))}
              </div>
              <p style={{ fontSize: '.85rem', color: 'rgba(232,245,233,0.55)' }}>
                Trusted by <strong style={{ color: '#22c55e' }}>50,000+</strong> health enthusiasts
              </p>
            </div>
          </div>

          {/* Right — Image + floating cards */}
          <div style={{ position: 'relative', animation: 'scaleIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both' }}>
            {/* Main image */}
            <div style={{
              borderRadius: 24,
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,197,94,0.12)',
            }}>
              <img
                src={heroImg}
                alt="Healthy meal prep bowls"
                style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, transparent 60%, rgba(10,15,10,0.6) 100%)',
              }} />
            </div>

            {/* Floating — Calorie Card */}
            <div className="glass animate-float" style={{
              position: 'absolute', top: 20, right: -28,
              borderRadius: 16, padding: '14px 18px',
              minWidth: 155,
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              animation: 'float 4s ease-in-out infinite',
            }}>
              <div style={{ fontSize: .72+'rem', color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>TODAY'S CALORIES</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 800, color: '#22c55e' }}>1,842</span>
                <span style={{ fontSize: '.8rem', color: 'rgba(255,255,255,0.4)' }}>/ 2000</span>
              </div>
              <div className="progress-bar" style={{ marginTop: 10 }}>
                <div className="progress-fill" style={{ width: '92%' }} />
              </div>
            </div>

            {/* Floating — Macros Card */}
            <div className="glass" style={{
              position: 'absolute', bottom: 30, left: -28,
              borderRadius: 16, padding: '14px 18px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              animation: 'float 4.5s ease-in-out 0.5s infinite',
            }}>
              <div style={{ fontSize: .72+'rem', color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>MACRO SPLIT</div>
              <div style={{ display: 'flex', gap: 16 }}>
                {[
                  { name: 'Protein', val: '42%', color: '#22c55e' },
                  { name: 'Carbs', val: '35%', color: '#60a5fa' },
                  { name: 'Fat', val: '23%', color: '#fbbf24' },
                ].map(m => (
                  <div key={m.name} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: m.color }}>{m.val}</div>
                    <div style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{m.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating — AI Badge */}
            <div style={{
              position: 'absolute', bottom: 30, right: -10,
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              borderRadius: 12, padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 8px 28px rgba(34,197,94,0.4)',
              animation: 'float 3.5s ease-in-out 1s infinite',
            }}>
              <span style={{ fontSize: 18 }}>🤖</span>
              <div>
                <div style={{ fontSize: '.7rem', fontWeight: 700, color: '#fff' }}>AI Analyzed</div>
                <div style={{ fontSize: '.62rem', color: 'rgba(255,255,255,0.7)' }}>Optimal plan ready</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20, marginTop: 72,
          animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both',
        }}>
          {stats.map((s, i) => (
            <div key={i} className="glass" style={{
              borderRadius: 16, padding: '22px 20px', textAlign: 'center',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(34,197,94,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 800, color: '#22c55e' }}>{s.value}</div>
              <div style={{ fontSize: '.8rem', color: 'rgba(232,245,233,0.5)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #home > .container > div:first-child { grid-template-columns: 1fr !important; }
          #home > .container > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
