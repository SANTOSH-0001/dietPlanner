import { useState, useRef } from 'react';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

const GOALS = [
  { id: 'weight-loss',   label: 'Weight Loss',    icon: 'ðŸ”¥', desc: 'Calorie deficit, lean meals' },
  { id: 'muscle-gain',   label: 'Muscle Gain',    icon: 'ðŸ’ª', desc: 'High protein, calorie surplus' },
  { id: 'maintenance',   label: 'Maintenance',    icon: 'âš–ï¸', desc: 'Balanced macro diet' },
  { id: 'energy-boost',  label: 'Energy Boost',   icon: 'âš¡', desc: 'Sustained energy focus' },
];

const DIET_TYPES = [
  { id: 'balanced',    label: 'Balanced',    icon: 'ðŸ¥—' },
  { id: 'vegetarian',  label: 'Vegetarian',  icon: 'ðŸ¥¦' },
  { id: 'vegan',       label: 'Vegan',       icon: 'ðŸŒ±' },
  { id: 'keto',        label: 'Keto',        icon: 'ðŸ¥‘' },
  { id: 'paleo',       label: 'Paleo',       icon: 'ðŸ–' },
  { id: 'mediterranean', label: 'Mediterranean', icon: 'ðŸ«’' },
];

const ACTIVITY = [
  { id: 'sedentary',  label: 'Sedentary',    icon: 'ðŸª‘', desc: 'Little or no exercise' },
  { id: 'moderate',   label: 'Moderate',     icon: 'ðŸš¶', desc: '3-5 days/week' },
  { id: 'active',     label: 'Very Active',  icon: 'ðŸƒ', desc: '6-7 days/week' },
  { id: 'athlete',    label: 'Athlete',      icon: 'ðŸ‹ï¸', desc: 'Twice daily training' },
];

export default function PlannerSection() {
  const [step, setStep]         = useState(1);
  const [goal, setGoal]         = useState('weight-loss');
  const [dietType, setDietType] = useState('balanced');
  const [activity, setActivity] = useState('moderate');
  const [calories, setCalories] = useState('1800');
  const [allergies, setAllergies] = useState('');
  const [meals, setMeals]       = useState(3);
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const planRef = useRef(null);

  async function generatePlan(e) {
    e.preventDefault();
    setLoading(true);
    setDietPlan(null);
    setError('');

    const goalLabel    = GOALS.find(g => g.id === goal)?.label || goal;
    const dietLabel    = DIET_TYPES.find(d => d.id === dietType)?.label || dietType;
    const activityLabel = ACTIVITY.find(a => a.id === activity)?.label || activity;

    const prompt = `You are an expert nutritionist and dietitian. Create a highly detailed, personalized 1-day meal plan with EXACTLY ${meals} meals.

User Profile:
- Fitness Goal: ${goalLabel}
- Diet Type: ${dietLabel}
- Activity Level: ${activityLabel}
- Target Calories: ${calories} kcal/day
- Food Allergies / Restrictions: ${allergies || 'None'}

IMPORTANT: Return your answer as a JSON object with this exact structure (no extra text before or after):
{
  "summary": "2 sentence personalized summary of the plan",
  "totalCalories": number,
  "macros": { "protein": "Xg", "carbs": "Xg", "fat": "Xg" },
  "meals": [
    {
      "name": "Meal name (e.g. Breakfast)",
      "icon": "single emoji",
      "calories": number,
      "items": ["food item 1 with portion", "food item 2 with portion"],
      "tip": "a short nutritionist tip for this meal"
    }
  ],
  "hydration": "Daily water and hydration tip",
  "supplements": "Optional supplement suggestions",
  "eveningTip": "One actionable evening/next-day tip"
}`;

    try {
      const stream = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.3-70b-versatile',
        stream: true,
        temperature: 0.7,
        response_format: { type: 'json_object' },
      });

      let accumulated = '';
      for await (const chunk of stream) {
        const delta = chunk.choices[0]?.delta?.content || '';
        accumulated += delta;
      }

      const parsed = JSON.parse(accumulated);
      setDietPlan(parsed);
      setTimeout(() => planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err) {
      console.error('Groq API Error:', err);
      setError('Failed to generate your plan. Please check your API key or try again.');
    } finally {
      setLoading(false);
    }
  }

  const mealColors = ['#22c55e','#60a5fa','#fbbf24','#f87171','#a78bfa','#fb923c'];
  const mealAccents = [
    'rgba(34,197,94,0.06)','rgba(96,165,250,0.06)',
    'rgba(251,191,36,0.06)','rgba(248,113,113,0.06)',
    'rgba(167,139,250,0.06)','rgba(251,146,60,0.06)',
  ];
  const mealIcons = ['ðŸŒ…','â˜€ï¸','ðŸ•›','ðŸŒ¤ï¸','ðŸŒ™','ðŸµ'];

  return (
    <section id="planner" className="section" style={{ position: 'relative' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 400,
        background: 'radial-gradient(ellipse, rgba(34,197,94,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge badge-green" style={{ marginBottom: 16 }}>ðŸ¤– AI Meal Planner</div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
            fontWeight: 800, color: '#fff',
            letterSpacing: '-0.8px', lineHeight: 1.2, marginBottom: 16,
          }}>
            Your Personalized AI Nutrition Plan
          </h2>
          <p style={{ color: 'rgba(232,245,233,0.55)', maxWidth: 500, margin: '0 auto' }}>
            Answer a few quick questions and get a science-backed meal plan tailored exactly to you â€” powered by Llama 3.3 AI.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: 32, alignItems: 'start' }}>

          {/* ---- FORM PANEL ---- */}
          <div className="glass" style={{ borderRadius: 24, padding: 32, position: 'sticky', top: 100 }}>
            {/* Step indicator */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
              {[1,2,3].map(s => (
                <div key={s} style={{
                  flex: 1, height: 4, borderRadius: 99,
                  background: s <= step ? 'var(--green-500)' : 'rgba(255,255,255,0.1)',
                  transition: 'background 0.4s',
                  cursor: 'pointer',
                }} onClick={() => s < step && setStep(s)} />
              ))}
            </div>

            <form onSubmit={generatePlan}>
              {/* Step 1 â€” Goal */}
              {step === 1 && (
                <div style={{ animation: 'fadeUp 0.4s ease both' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>
                    What's your fitness goal?
                  </h3>
                  <p style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.82rem', marginBottom: 20 }}>Select one that best describes your objective.</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                    {GOALS.map(g => (
                      <button type="button" key={g.id} id={`goal-${g.id}`}
                        onClick={() => setGoal(g.id)}
                        style={{
                          background: goal === g.id ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                          border: `1.5px solid ${goal === g.id ? 'rgba(34,197,94,0.5)' : 'rgba(255,255,255,0.08)'}`,
                          borderRadius: 14, padding: '14px 12px', cursor: 'pointer',
                          textAlign: 'left', transition: 'all 0.2s',
                        }}
                      >
                        <div style={{ fontSize: 22, marginBottom: 6 }}>{g.icon}</div>
                        <div style={{ fontWeight: 600, color: goal === g.id ? '#22c55e' : '#e8f5e9', fontSize: '.82rem' }}>{g.label}</div>
                        <div style={{ color: 'rgba(232,245,233,0.4)', fontSize: '.72rem', marginTop: 2 }}>{g.desc}</div>
                      </button>
                    ))}
                  </div>
                  <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)} id="step1-next">
                    Continue â†’
                  </button>
                </div>
              )}

              {/* Step 2 â€” Diet & Activity */}
              {step === 2 && (
                <div style={{ animation: 'fadeUp 0.4s ease both' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginBottom: 20 }}>
                    Diet type & activity level
                  </h3>

                  <label style={{ display: 'block', color: 'rgba(232,245,233,0.6)', fontSize: '.78rem', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.5px' }}>Diet Type</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 22 }}>
                    {DIET_TYPES.map(d => (
                      <button type="button" key={d.id} id={`diet-${d.id}`}
                        onClick={() => setDietType(d.id)}
                        style={{
                          background: dietType === d.id ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                          border: `1.5px solid ${dietType === d.id ? 'rgba(34,197,94,0.5)' : 'rgba(255,255,255,0.08)'}`,
                          borderRadius: 12, padding: '10px 8px', cursor: 'pointer',
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                          transition: 'all 0.2s',
                        }}
                      >
                        <span style={{ fontSize: 18 }}>{d.icon}</span>
                        <span style={{ fontSize: '.72rem', fontWeight: 600, color: dietType === d.id ? '#22c55e' : 'rgba(232,245,233,0.7)' }}>{d.label}</span>
                      </button>
                    ))}
                  </div>

                  <label style={{ display: 'block', color: 'rgba(232,245,233,0.6)', fontSize: '.78rem', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.5px' }}>Activity Level</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
                    {ACTIVITY.map(a => (
                      <button type="button" key={a.id} id={`activity-${a.id}`}
                        onClick={() => setActivity(a.id)}
                        style={{
                          background: activity === a.id ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.03)',
                          border: `1.5px solid ${activity === a.id ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.07)'}`,
                          borderRadius: 12, padding: '10px 14px', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', gap: 12,
                          textAlign: 'left', transition: 'all 0.2s',
                        }}
                      >
                        <span style={{ fontSize: 20 }}>{a.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, color: activity === a.id ? '#22c55e' : '#e8f5e9', fontSize: '.82rem' }}>{a.label}</div>
                          <div style={{ color: 'rgba(232,245,233,0.4)', fontSize: '.72rem' }}>{a.desc}</div>
                        </div>
                        {activity === a.id && <span style={{ marginLeft: 'auto', color: '#22c55e', fontSize: '.8rem' }}>âœ“</span>}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setStep(1)} id="step2-back">â† Back</button>
                    <button type="button" className="btn btn-primary" style={{ flex: 2 }} onClick={() => setStep(3)} id="step2-next">Continue â†’</button>
                  </div>
                </div>
              )}

              {/* Step 3 â€” Calories & Extras */}
              {step === 3 && (
                <div style={{ animation: 'fadeUp 0.4s ease both' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginBottom: 20 }}>
                    Calorie target & preferences
                  </h3>

                  <label style={{ display: 'block', color: 'rgba(232,245,233,0.6)', fontSize: '.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                    Daily Calorie Target
                  </label>
                  <div style={{ position: 'relative', marginBottom: 8 }}>
                    <input
                      type="number" id="calorie-input"
                      value={calories}
                      onChange={e => setCalories(e.target.value)}
                      min={800} max={5000} step={50}
                      style={{
                        width: '100%', padding: '12px 50px 12px 16px',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        borderRadius: 12, color: '#fff',
                        fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700,
                        outline: 'none', transition: 'border-color 0.2s',
                      }}
                      onFocus={e => e.target.style.borderColor = 'rgba(34,197,94,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                    />
                    <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'rgba(232,245,233,0.4)', fontSize: '.8rem' }}>kcal</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                    {[1200,1500,1800,2200,2500].map(c => (
                      <button type="button" key={c} id={`calorie-preset-${c}`}
                        onClick={() => setCalories(String(c))}
                        style={{
                          flex: 1, padding: '6px 4px',
                          background: calories === String(c) ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${calories === String(c) ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.08)'}`,
                          borderRadius: 8, cursor: 'pointer',
                          color: calories === String(c) ? '#22c55e' : 'rgba(232,245,233,0.5)',
                          fontSize: '.7rem', fontWeight: 600, transition: 'all 0.2s',
                        }}
                      >{c}</button>
                    ))}
                  </div>

                  <label style={{ display: 'block', color: 'rgba(232,245,233,0.6)', fontSize: '.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                    Number of Meals per Day
                  </label>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                    {[2,3,4,5,6].map(n => (
                      <button type="button" key={n} id={`meals-${n}`}
                        onClick={() => setMeals(n)}
                        style={{
                          flex: 1, padding: '10px 6px',
                          background: meals === n ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)',
                          border: `1.5px solid ${meals === n ? 'rgba(34,197,94,0.5)' : 'rgba(255,255,255,0.08)'}`,
                          borderRadius: 10, cursor: 'pointer',
                          color: meals === n ? '#22c55e' : 'rgba(232,245,233,0.6)',
                          fontWeight: 700, fontSize: '.9rem', transition: 'all 0.2s',
                        }}
                      >{n}</button>
                    ))}
                  </div>

                  <label style={{ display: 'block', color: 'rgba(232,245,233,0.6)', fontSize: '.78rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.5px' }}>
                    Allergies / Foods to Avoid
                  </label>
                  <textarea
                    id="allergies-input"
                    value={allergies}
                    onChange={e => setAllergies(e.target.value)}
                    placeholder="e.g. nuts, gluten, dairy, shellfish..."
                    rows={2}
                    style={{
                      width: '100%', padding: '12px 16px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1.5px solid rgba(255,255,255,0.1)',
                      borderRadius: 12, color: '#e8f5e9',
                      fontFamily: 'var(--font-body)', fontSize: '.875rem',
                      outline: 'none', resize: 'none',
                      transition: 'border-color 0.2s', marginBottom: 24,
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(34,197,94,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setStep(2)} id="step3-back">â† Back</button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ flex: 2, gap: 10, animation: loading ? 'pulse-green 1.5s infinite' : 'none' }}
                      disabled={loading}
                      id="generate-plan-btn"
                    >
                      {loading ? (
                        <><div className="spinner" /> Generating...</>
                      ) : (
                        <><span>ðŸŽ¯</span> Generate My Plan</>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>

            {error && (
              <div style={{
                marginTop: 16, padding: '12px 16px',
                background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)',
                borderRadius: 12, color: '#f87171', fontSize: '.82rem',
              }}>Warning: {error}</div>
            )}
          </div>

          {/* ---- RESULTS PANEL ---- */}
          <div ref={planRef}>
            {!dietPlan && !loading && (
              <div className="glass" style={{
                borderRadius: 24, padding: '48px 32px', textAlign: 'center',
                minHeight: 420, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>ðŸ¥—</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: 10 }}>
                  Your plan will appear here
                </h3>
                <p style={{ color: 'rgba(232,245,233,0.45)', maxWidth: 320, lineHeight: 1.7 }}>
                  Complete the 3-step form on the left to generate your fully personalized AI meal plan.
                </p>
                <div style={{ display: 'flex', gap: 20, marginTop: 32 }}>
                  {['Breakfast','Lunch','Dinner'].map(m => (
                    <div key={m} style={{
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 14, padding: '16px 20px', minWidth: 110, textAlign: 'center',
                      opacity: 0.5,
                    }}>
                      <div style={{ fontSize: 28, marginBottom: 8 }}>{'?'}</div>
                      <div style={{ color: 'rgba(232,245,233,0.5)', fontSize: '.78rem' }}>{m}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {loading && !dietPlan && (
              <div className="glass" style={{
                borderRadius: 24, padding: '40px 32px', textAlign: 'center',
                minHeight: 420, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 20,
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'rgba(34,197,94,0.1)', border: '2px solid rgba(34,197,94,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32,
                  animation: 'pulse-green 1.5s infinite',
                }}>ðŸ¤–</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>
                    Crafting your personalized plan...
                  </h3>
                  <p style={{ color: 'rgba(232,245,233,0.45)', fontSize: '.85rem' }}>
                    Our AI nutritionist is analyzing your profile
                  </p>
                </div>
                <div style={{ width: '100%', maxWidth: 320 }}>
                  {['Analyzing your goal...','Calculating macros...','Building your meals...'].map((t,i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                    }}>
                      <div style={{
                        width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
                        background: '#22c55e',
                        animation: `blink 1.2s ${i * 0.3}s infinite`,
                      }} />
                      <span style={{ color: 'rgba(232,245,233,0.5)', fontSize: '.82rem' }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dietPlan && (
              <div style={{ animation: 'fadeUp 0.6s ease both' }}>
                {/* Summary Banner */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))',
                  border: '1px solid rgba(34,197,94,0.25)',
                  borderRadius: 20, padding: '24px 28px', marginBottom: 20,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                      <div className="badge badge-green" style={{ marginBottom: 10 }}>âœ¦ Your Personalized Plan</div>
                      <p style={{ color: 'rgba(232,245,233,0.7)', lineHeight: 1.7, fontSize: '.9rem' }}>{dietPlan.summary}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.7rem', fontWeight: 800, color: '#22c55e' }}>{dietPlan.totalCalories}</div>
                        <div style={{ fontSize: '.7rem', color: 'rgba(232,245,233,0.45)' }}>Total Kcal</div>
                      </div>
                      {dietPlan.macros && Object.entries(dietPlan.macros).map(([k,v]) => (
                        <div key={k} style={{ textAlign: 'center' }}>
                          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>{v}</div>
                          <div style={{ fontSize: '.7rem', color: 'rgba(232,245,233,0.45)', textTransform: 'capitalize' }}>{k}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Meals Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 20 }}>
                  {(dietPlan.meals || []).map((meal, i) => (
                    <div key={i} style={{
                      background: mealAccents[i % mealAccents.length],
                      border: `1px solid ${mealColors[i % mealColors.length]}25`,
                      borderRadius: 18, padding: '20px',
                      borderTop: `3px solid ${mealColors[i % mealColors.length]}`,
                      transition: 'transform 0.2s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 20 }}>{meal.icon || mealIcons[i] || 'ðŸ½ï¸'}</span>
                          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#fff', fontSize: '.9rem' }}>{meal.name}</span>
                        </div>
                        <span style={{
                          background: `${mealColors[i % mealColors.length]}20`,
                          color: mealColors[i % mealColors.length],
                          border: `1px solid ${mealColors[i % mealColors.length]}35`,
                          borderRadius: 99, padding: '3px 10px',
                          fontSize: '.68rem', fontWeight: 700,
                        }}>{meal.calories} kcal</span>
                      </div>
                      <ul style={{ paddingLeft: 0, listStyle: 'none', marginBottom: 12 }}>
                        {(meal.items || []).map((item, j) => (
                          <li key={j} style={{
                            fontSize: '.8rem', color: 'rgba(232,245,233,0.65)',
                            padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                            display: 'flex', gap: 8, alignItems: 'flex-start',
                          }}>
                            <span style={{ color: mealColors[i % mealColors.length], flexShrink: 0, marginTop: 2 }}>â€º</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      {meal.tip && (
                        <div style={{
                          background: `${mealColors[i % mealColors.length]}10`,
                          border: `1px solid ${mealColors[i % mealColors.length]}20`,
                          borderRadius: 8, padding: '8px 10px',
                          fontSize: '.72rem', color: mealColors[i % mealColors.length],
                        }}>
                          ðŸ’¡ {meal.tip}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Bottom Tips */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
                  {[
                    { icon: 'ðŸ’§', title: 'Hydration', content: dietPlan.hydration, color: '#60a5fa' },
                    { icon: 'ðŸ’Š', title: 'Supplements', content: dietPlan.supplements, color: '#a78bfa' },
                    { icon: 'ðŸŒ™', title: 'Evening Tip', content: dietPlan.eveningTip, color: '#fbbf24' },
                  ].map((tip, i) => tip.content && (
                    <div key={i} className="glass" style={{
                      borderRadius: 14, padding: '16px',
                      borderLeft: `3px solid ${tip.color}`,
                    }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ fontSize: 16 }}>{tip.icon}</span>
                        <span style={{ fontWeight: 600, color: tip.color, fontSize: '.8rem' }}>{tip.title}</span>
                      </div>
                      <p style={{ fontSize: '.78rem', color: 'rgba(232,245,233,0.55)', lineHeight: 1.65 }}>{tip.content}</p>
                    </div>
                  ))}
                </div>

                {/* Regenerate */}
                <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                  <button className="btn btn-outline" onClick={() => { setDietPlan(null); setStep(1); }} id="regenerate-btn" style={{ flex: 1 }}>
                    â† Start Over
                  </button>
                  <button className="btn btn-primary" onClick={generatePlan} id="refresh-plan-btn" style={{ flex: 1 }}>
                    ðŸ”„ Regenerate Plan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @media (max-width: 1024px) {
          #planner .planner-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          #planner .planner-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}


