import nutritionBowlImg from '../../.gemini/antigravity/brain/7c56c045-0a60-4558-9931-a8aaea96499b/nutrition_bowl_1781858923030.png';

const portionRules = [
  {
    number: '1',
    icon: '✋',
    title: 'The Palm Rule',
    desc: 'Use your palm to measure protein portions. One palm-sized serving = roughly 3-4 oz of cooked chicken, fish, or meat.',
    color: '#22c55e',
    size: 'large',
  },
  {
    number: '2',
    icon: '👊',
    title: 'The Fist Rule',
    desc: 'One closed fist equals one cup — ideal for vegetables, whole grains, and fruit portions.',
    color: '#60a5fa',
    size: 'large',
  },
  {
    number: '3',
    icon: '🤏',
    title: 'Cupped Hand',
    desc: 'A cupped hand = ½ cup. Use for starchy carbs like rice, pasta, and beans.',
    color: '#fbbf24',
    size: 'small',
  },
  {
    number: '4',
    icon: '👍',
    title: 'The Thumb Rule',
    desc: 'One thumb tip = 1 tablespoon. Perfect for measuring fats like oils, butter, or nut butter.',
    color: '#f87171',
    size: 'small',
  },
  {
    number: '5',
    icon: '🍽️',
    title: 'Plate Method',
    desc: '½ plate veggies, ¼ protein, ¼ whole grains. Simple, balanced, and consistent.',
    color: '#a78bfa',
    size: 'small',
  },
];

const whyVisual = [
  'No scales or measuring cups needed',
  'Portions adapt to your body size naturally',
  'Works anywhere — restaurants, travel, home',
  'Builds intuition for long-term healthy eating',
];

export default function PortionTipsSection() {
  return (
    <section id="portion-tips" className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge badge-amber" style={{ marginBottom: 16 }}>👁️ Visual Portion Control</div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 800, color: '#fff',
            letterSpacing: '-0.8px', lineHeight: 1.2, marginBottom: 16,
          }}>
            5 Visual Hacks to Master Portion<br />Control Without Counting Calories
          </h2>
          <p style={{ color: 'rgba(232,245,233,0.55)', maxWidth: 540, margin: '0 auto', lineHeight: 1.75 }}>
            Forget obsessive tracking. Learn to eyeball your meals with these simple, science-backed visual cues to maintain healthy portions effortlessly.
          </p>
        </div>

        {/* Hero image + Why Visual? */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32, marginBottom: 36, alignItems: 'start' }}>
          <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative' }}>
            <img
              src={nutritionBowlImg}
              alt="Healthy portioned Buddha bowl"
              style={{ width: '100%', height: 340, objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 50%, rgba(10,15,10,0.7) 100%)',
            }} />
            <div style={{
              position: 'absolute', bottom: 20, left: 20, right: 20,
              display: 'flex', gap: 8, flexWrap: 'wrap',
            }}>
              {['🥑 Healthy Fats', '🍗 Lean Protein', '🥦 Fibre-rich'].map(tag => (
                <span key={tag} style={{
                  background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 99, padding: '4px 12px',
                  fontSize: '.72rem', color: '#fff', fontWeight: 500,
                }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Why Visual? */}
          <div className="glass" style={{ borderRadius: 20, padding: 28, height: '100%' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: '#fff', marginBottom: 20 }}>
              Why Visual Cues?
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {whyVisual.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: 'rgba(34,197,94,0.2)',
                    border: '1px solid rgba(34,197,94,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '.7rem', color: '#22c55e', flexShrink: 0, marginTop: 1,
                  }}>✓</div>
                  <p style={{ fontSize: '.85rem', color: 'rgba(232,245,233,0.65)', lineHeight: 1.55 }}>{item}</p>
                </div>
              ))}
            </div>

            {/* Mini donut chart */}
            <div style={{ marginTop: 28, textAlign: 'center' }}>
              <div style={{ position: 'relative', width: 110, height: 110, margin: '0 auto 12px' }}>
                <svg viewBox="0 0 36 36" style={{ width: 110, height: 110, transform: 'rotate(-90deg)' }}>
                  <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#22c55e" strokeWidth="4"
                    strokeDasharray="44 44" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#60a5fa" strokeWidth="4"
                    strokeDasharray="25 63" strokeDashoffset="-44" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#fbbf24" strokeWidth="4"
                    strokeDasharray="19 69" strokeDashoffset="-69" strokeLinecap="round" />
                </svg>
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex',
                  flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.4)' }}>Balance</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>✓</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
                {[['#22c55e','Veggies 50%'],['#60a5fa','Protein 28%'],['#fbbf24','Grains 22%']].map(([c,l]) => (
                  <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                    <span style={{ fontSize: '.66rem', color: 'rgba(255,255,255,0.45)' }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rules: 2 large + 3 small */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {portionRules.slice(0, 2).map((rule, i) => (
            <div key={i} className="glass" style={{
              borderRadius: 18, padding: '28px 28px',
              borderLeft: `3px solid ${rule.color}`,
              transition: 'transform 0.25s, box-shadow 0.25s',
              cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${rule.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${rule.color}18`,
                  border: `1px solid ${rule.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>{rule.icon}</div>
                <div>
                  <div style={{ fontSize: '.7rem', color: rule.color, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Rule #{rule.number}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>{rule.title}</div>
                </div>
              </div>
              <p style={{ fontSize: '.875rem', color: 'rgba(232,245,233,0.55)', lineHeight: 1.65 }}>{rule.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 36 }}>
          {portionRules.slice(2).map((rule, i) => (
            <div key={i} className="glass" style={{
              borderRadius: 18, padding: '22px 22px',
              borderTop: `3px solid ${rule.color}`,
              transition: 'transform 0.25s, box-shadow 0.25s',
              cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${rule.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{rule.icon}</div>
              <div style={{ fontSize: '.68rem', color: rule.color, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 4 }}>Rule #{rule.number}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '.95rem', fontWeight: 700, color: '#fff', marginBottom: 8 }}>{rule.title}</div>
              <p style={{ fontSize: '.8rem', color: 'rgba(232,245,233,0.5)', lineHeight: 1.6 }}>{rule.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div style={{
          borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))',
          border: '1px solid rgba(34,197,94,0.2)',
          padding: '32px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20,
        }}>
          <div>
            <p style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.8rem', marginBottom: 6 }}>KEY INSIGHT</p>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>
              Nutrition is about balance, not perfection.
            </h3>
            <p style={{ color: 'rgba(232,245,233,0.5)', fontSize: '.875rem', marginTop: 6, maxWidth: 520 }}>
              You don't need to track every calorie. Stick to these visual cues, listen to your body, and make consistent small improvements.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
            <button className="btn btn-primary" id="portion-guide-btn">Download Portion Guide</button>
            <button className="btn btn-ghost" id="portion-quiz-btn">Take the Quiz</button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #portion-tips .hero-row { grid-template-columns: 1fr !important; }
          #portion-tips .rules-large { grid-template-columns: 1fr !important; }
          #portion-tips .rules-small { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #portion-tips .rules-small { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
