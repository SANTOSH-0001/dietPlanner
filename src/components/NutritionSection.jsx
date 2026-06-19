const nutrients = [
  { name: 'Vitamin D', value: 78, color: '#fbbf24', unit: 'IU', daily: '600 IU', food: '🐟 Salmon, 🥚 Eggs, ☀️ Sunlight' },
  { name: 'Magnesium', value: 62, color: '#60a5fa', unit: 'mg', daily: '400 mg', food: '🥬 Spinach, 🫘 Beans, 🥜 Almonds' },
  { name: 'Omega-3',   value: 45, color: '#22c55e', unit: 'g',  daily: '1.6 g',  food: '🐡 Tuna, 🌰 Walnuts, 🫚 Flaxseed' },
  { name: 'Iron',      value: 85, color: '#f87171', unit: 'mg', daily: '18 mg',  food: '🥩 Red Meat, 🫛 Lentils, 🥦 Broccoli' },
  { name: 'Calcium',   value: 55, color: '#a78bfa', unit: 'mg', daily: '1000 mg',food: '🥛 Dairy, 🫑 Kale, 🐟 Sardines' },
  { name: 'Zinc',      value: 70, color: '#fb923c', unit: 'mg', daily: '11 mg',  food: '🥩 Beef, 🦞 Shellfish, 🎃 Pumpkin seeds' },
];

const tips = [
  { icon: '🌈', title: 'Eat the Rainbow', desc: 'Aim for 5+ different colored vegetables daily. Each color provides unique phytonutrients your body needs.' },
  { icon: '⏰', title: 'Meal Timing Matters', desc: 'Front-load calories in the morning. Eating earlier aligns with your circadian rhythm and boosts metabolism.' },
  { icon: '🍽️', title: 'Mindful Eating', desc: 'Chew slowly and eat without distractions. It takes 20 minutes for your brain to register fullness.' },
  { icon: '💧', title: 'Hydrate First', desc: 'Drink a glass of water before every meal. Often hunger is actually thirst in disguise.' },
];

function NutrientBar({ nutrient }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14, padding: '16px 18px',
      transition: 'transform 0.2s, border-color 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = `${nutrient.color}35`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontWeight: 600, color: '#fff', fontSize: '.88rem' }}>{nutrient.name}</span>
        <span style={{
          background: `${nutrient.color}18`, color: nutrient.color,
          border: `1px solid ${nutrient.color}30`,
          borderRadius: 99, padding: '2px 10px', fontSize: '.68rem', fontWeight: 700,
        }}>{nutrient.value}% DV</span>
      </div>
      <div className="progress-bar" style={{ marginBottom: 8 }}>
        <div className="progress-fill" style={{ width: `${nutrient.value}%`, background: `linear-gradient(90deg, ${nutrient.color}cc, ${nutrient.color})` }} />
      </div>
      <div style={{ fontSize: '.72rem', color: 'rgba(232,245,233,0.4)' }}>
        Daily: {nutrient.daily} &nbsp;·&nbsp; {nutrient.food}
      </div>
    </div>
  );
}

export default function NutritionSection() {
  return (
    <section id="nutrition" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge badge-orange" style={{ marginBottom: 16 }}>🔬 Nutrition Science</div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 800, color: '#fff',
            letterSpacing: '-0.8px', lineHeight: 1.2, marginBottom: 16,
          }}>
            Key Nutrients Your Body<br />Needs Every Day
          </h2>
          <p style={{ color: 'rgba(232,245,233,0.55)', maxWidth: 500, margin: '0 auto', lineHeight: 1.75 }}>
            Most people are deficient in these essential micronutrients. Learn what they do, how much you need, and the best food sources.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start', marginBottom: 40 }}>
          {/* Nutrient Tracker */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 6 }}>
                Daily Nutrient Tracker
              </h3>
              <p style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.82rem' }}>Average % of daily value met from a typical balanced diet</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {nutrients.map(n => <NutrientBar key={n.name} nutrient={n} />)}
            </div>
          </div>

          {/* Right: Tips + Testimonial */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Quick Tips */}
            <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginBottom: 20 }}>
                Nutritionist Pro Tips
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {tips.map((tip, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: 14, alignItems: 'flex-start',
                    padding: '12px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 12,
                    transition: 'border-color 0.2s',
                    cursor: 'default',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                  >
                    <div style={{
                      width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                      background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                    }}>{tip.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '.85rem', marginBottom: 4 }}>{tip.title}</div>
                      <div style={{ color: 'rgba(232,245,233,0.5)', fontSize: '.78rem', lineHeight: 1.55 }}>{tip.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div style={{
              borderRadius: 20, padding: '24px 26px',
              background: 'linear-gradient(135deg, rgba(34,197,94,0.12), rgba(22,163,74,0.06))',
              border: '1px solid rgba(34,197,94,0.2)',
            }}>
              <div style={{ fontSize: 32, marginBottom: 12, color: '#22c55e' }}>"</div>
              <p style={{ color: 'rgba(232,245,233,0.75)', fontSize: '.9rem', lineHeight: 1.75, marginBottom: 16, fontStyle: 'italic' }}>
                NutriTrack changed how I look at food. I feel stronger and more energetic than ever before. The meal prep strategies saved me 6 hours a week and I'm finally hitting my fitness goals.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 700,
                }}>S</div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '.85rem' }}>Sarah K.</div>
                  <div style={{ color: '#22c55e', fontSize: '.72rem' }}>Lost 18 lbs in 3 months ⭐⭐⭐⭐⭐</div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[...Array(5)].map((_,i) => (
                      <span key={i} style={{ color: '#fbbf24', fontSize: 14 }}>★</span>
                    ))}
                  </div>
                  <div style={{ fontSize: '.68rem', color: 'rgba(232,245,233,0.35)', marginTop: 2 }}>Verified User</div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div style={{
              borderRadius: 20, padding: '22px 24px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              <div style={{ fontSize: '.8rem', color: '#22c55e', fontWeight: 600 }}>🎯 Ready to Transform Your Lifestyle?</div>
              <p style={{ fontSize: '.82rem', color: 'rgba(232,245,233,0.5)', lineHeight: 1.6 }}>
                Get a fully personalized nutrition plan based on your unique body and goals. Our AI analyzes everything for you.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="email"
                  id="newsletter-email"
                  placeholder="Enter your email"
                  style={{
                    flex: 1, padding: '10px 14px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1.5px solid rgba(255,255,255,0.1)',
                    borderRadius: 10, color: '#fff',
                    fontFamily: 'var(--font-body)', fontSize: '.82rem', outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(34,197,94,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
                <button className="btn btn-primary btn-sm" id="newsletter-submit" style={{ borderRadius: 10, padding: '10px 16px' }}>
                  Go →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom macro legend */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
          padding: '28px 32px',
          background: 'rgba(255,255,255,0.025)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 20,
        }}>
          {[
            { icon: '🥩', title: 'Protein', desc: 'Builds muscle, repairs tissue, keeps you full longer. Aim for 0.8–1.6g per kg of body weight.', color: '#22c55e' },
            { icon: '🌾', title: 'Carbohydrates', desc: 'Your body\'s primary energy source. Choose complex carbs for sustained energy and better blood sugar.', color: '#60a5fa' },
            { icon: '🥑', title: 'Healthy Fats', desc: 'Essential for hormones, brain health, and fat-soluble vitamins. Prioritize unsaturated sources.', color: '#fbbf24' },
          ].map((macro, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                background: `${macro.color}15`, border: `1px solid ${macro.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>{macro.icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: macro.color, fontSize: '.88rem', marginBottom: 5 }}>{macro.title}</div>
                <div style={{ color: 'rgba(232,245,233,0.48)', fontSize: '.78rem', lineHeight: 1.6 }}>{macro.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #nutrition > .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
          #nutrition > .container > div:nth-child(3) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
