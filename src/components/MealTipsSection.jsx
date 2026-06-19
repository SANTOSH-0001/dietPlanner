const mealPrepImg = '/meal_prep_tools.png';

const strategies = [
  {
    number: '01',
    title: 'The 60-Minute Prep Strategy',
    subtitle: 'Batch cook once, eat healthy all week',
    color: '#22c55e',
    steps: [
      { icon: '🥩', title: 'The Meal Base (20m)', desc: 'Cook proteins in bulk — grilled chicken, hard-boiled eggs, or lentils.' },
      { icon: '🥦', title: 'The Prep Station (20m)', desc: 'Wash, chop, and portion all vegetables. Roast a big batch together.' },
      { icon: '📦', title: 'Assembly & Storage (20m)', desc: 'Combine into meal-sized containers. Label with date and macros.' },
    ]
  },
  {
    number: '02',
    title: 'Essential Kitchen Tools',
    subtitle: 'Invest once, meal-prep forever',
    color: '#60a5fa',
    items: [
      { icon: '⚖️', name: 'Storage & Scaling', desc: 'Glass containers with lids, kitchen scale, portion cups' },
      { icon: '🔪', name: 'Efficiency Boosters', desc: 'Sharp chef knife, mandoline slicer, food processor' },
    ]
  },
];

const ingredients = [
  { icon: '🌿', name: 'The Base', subtitle: 'Rice, Quinoa, Oats', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  { icon: '💧', name: 'The Empower', subtitle: 'Protein sources', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
  { icon: '✨', name: 'The Texture', subtitle: 'Nuts, seeds, crunch', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
  { icon: '🔥', name: 'The Depth', subtitle: 'Spices & aromatics', color: '#f87171', bg: 'rgba(248,113,113,0.1)' },
];

export default function MealTipsSection() {
  return (
    <section id="meal-tips" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="badge badge-green" style={{ marginBottom: 16 }}>🥘 Meal Preparation</div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.8px',
            marginBottom: 16,
            lineHeight: 1.2,
          }}>
            The Foundations of<br />Efficient Meal Prep
          </h2>
          <p style={{ color: 'rgba(232,245,233,0.55)', maxWidth: 520, margin: '0 auto', lineHeight: 1.75 }}>
            Transform the way you think about food. These simple strategies help you eat healthier and save hours every week.
          </p>
        </div>

        {/* Strategy 1 — 60 Minute Prep */}
        <div className="glass" style={{
          borderRadius: 24, padding: 40, marginBottom: 28,
          background: 'rgba(255,255,255,0.03)',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48, alignItems: 'center' }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '4rem',
                fontWeight: 900,
                color: 'rgba(34,197,94,0.15)',
                lineHeight: 1,
                marginBottom: 8,
              }}>01</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: 10 }}>
                The 60-Minute Prep Strategy
              </h3>
              <p style={{ color: 'rgba(232,245,233,0.55)', fontSize: '.9rem', marginBottom: 20 }}>
                Batch cook once, eat healthy all week. This efficient workflow removes daily decision fatigue and sets you up for success.
              </p>
              <button className="btn btn-primary btn-sm" id="meal-prep-strategy-btn">
                View Full Guide →
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {strategies[0].steps.map((step, i) => (
                <div key={i} style={{
                  background: i === 1
                    ? 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(22,163,74,0.08))'
                    : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${i === 1 ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius: 16, padding: '20px 16px',
                  transition: 'transform 0.2s',
                  cursor: 'default',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                >
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{step.icon}</div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '.85rem', marginBottom: 6 }}>{step.title}</div>
                  <div style={{ fontSize: '.78rem', color: 'rgba(232,245,233,0.45)', lineHeight: 1.5 }}>{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Strategy 2 & Image row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 28, marginBottom: 28 }}>
          {/* Kitchen Tools */}
          <div className="glass" style={{ borderRadius: 24, padding: 36 }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '3.5rem',
              fontWeight: 900,
              color: 'rgba(96,165,250,0.12)',
              lineHeight: 1,
              marginBottom: 6,
            }}>02</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#fff', marginBottom: 20 }}>
              Essential Kitchen Tools
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {strategies[1].items.map((item, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14, padding: '18px 14px',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(96,165,250,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
                >
                  <div style={{ fontSize: 26, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '.82rem', marginBottom: 5 }}>{item.name}</div>
                  <div style={{ fontSize: '.76rem', color: 'rgba(232,245,233,0.45)', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Meal Prep Image */}
          <div style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', minHeight: 260 }}>
            <img
              src={mealPrepImg}
              alt="Meal prep tools and containers"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(10,15,10,0.3), transparent)',
            }} />
            <div style={{
              position: 'absolute', bottom: 20, left: 20,
            }}>
              <div className="badge badge-green" style={{ fontSize: '.7rem' }}>
                🕐 Save 5hrs/week
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 — Ingredient Pairing */}
        <div style={{
          borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(34,197,94,0.12), rgba(22,163,74,0.06))',
          border: '1px solid rgba(34,197,94,0.2)',
          padding: 40,
        }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '3rem',
              fontWeight: 900,
              color: 'rgba(34,197,94,0.15)',
              marginBottom: 4,
            }}>03</div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: 8 }}>
              Ingredient Pairing for Max Flavor
            </h3>
            <p style={{ color: 'rgba(232,245,233,0.5)', fontSize: '.9rem' }}>
              The perfect meal follows a simple formula. Master these four elements.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
            {ingredients.map((ing, i) => (
              <div key={i} style={{
                background: ing.bg,
                border: `1px solid ${ing.color}30`,
                borderRadius: 16, padding: '20px 16px', textAlign: 'center',
                transition: 'transform 0.25s, box-shadow 0.25s',
                cursor: 'default',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = `0 12px 36px ${ing.color}25`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ fontSize: 32, marginBottom: 12 }}>{ing.icon}</div>
                <div style={{ fontWeight: 700, color: ing.color, fontSize: '.85rem', marginBottom: 4 }}>{ing.name}</div>
                <div style={{ fontSize: '.75rem', color: 'rgba(232,245,233,0.45)' }}>{ing.subtitle}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button className="btn btn-outline" id="flavor-chart-btn">
              Download the Flavor Chart →
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #meal-tips .strategy-1-grid { grid-template-columns: 1fr !important; }
          #meal-tips .tools-row { grid-template-columns: 1fr !important; }
          #meal-tips .ingredient-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 600px) {
          #meal-tips .ingredient-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
