import { useMemo, useState } from 'react';

const nutritionBowl = '/nutrition_bowl.png';
const mealPrepTools = '/meal_prep_tools.png';
const heroFood = '/hero_food.png';

const macroCards = [
  {
    title: 'Protein',
    grams: '160g',
    text: 'The builder: repairs muscle, supports hormones, and keeps you satisfied longer.',
    image: heroFood,
    tags: ['Muscle growth', 'Satiety'],
  },
  {
    title: 'Carbohydrates',
    grams: '240g',
    text: 'The fuel: powers training, thinking, and day-to-day energy without the crash.',
    image: mealPrepTools,
    tags: ['Quick energy', 'Fiber'],
  },
  {
    title: 'Fats',
    grams: '80g',
    text: 'The regulator: supports hormone production, brain health, and vitamin absorption.',
    image: nutritionBowl,
    tags: ['Hormones', 'Brain health'],
  },
];

const prepSteps = [
  ['01', 'The Hot Zone', 'Cook proteins and grains together so the hardest work is done first.'],
  ['02', 'The Prep Station', 'Wash, chop, and portion vegetables while the stove is working.'],
  ['03', 'Assembly & Storage', 'Build balanced boxes, label them, and refrigerate by freshness.'],
];

const portionRules = [
  ['Palm Rule', 'One palm of protein per meal keeps meals satisfying and easy to estimate.'],
  ['Fist Rule', 'Two fists of non-starchy vegetables adds volume, fiber, and micronutrients.'],
  ['Cupped Hand', 'One cupped hand of carbs gives steady energy without overthinking.'],
  ['Thumb Rule', 'One thumb of healthy fat keeps flavor high and portions sensible.'],
  ['Plate Method', 'Half vegetables, quarter protein, quarter smart carbs: simple and reliable.'],
];

const featureCards = [
  ['Personalized Macros', 'Set protein, carbs, and fats around your goal instead of guessing.'],
  ['Time-Saving Meal Prep', 'Batch-friendly ideas help you eat well even on busy weeks.'],
  ['Sustainable Habits', 'Simple food rules that survive real life, travel, and cravings.'],
];

const goalMacros = {
  loss: { label: 'Weight Loss', protein: 40, carbs: 30, fat: 30, note: 'Higher protein with a gentle calorie deficit.' },
  maintain: { label: 'Maintenance', protein: 30, carbs: 40, fat: 30, note: 'Balanced intake for stable energy and body composition.' },
  muscle: { label: 'Muscle Gain', protein: 30, carbs: 50, fat: 20, note: 'More carbs to support training and recovery.' },
};

const mealLibrary = {
  balanced: {
    breakfast: 'Greek yogurt bowl with berries, oats, chia, and almonds',
    lunch: 'Grilled chicken rice bowl with avocado, greens, and salsa',
    dinner: 'Salmon, roasted sweet potato, broccoli, and lemon yogurt sauce',
    snack: 'Apple slices with peanut butter and a boiled egg',
  },
  vegetarian: {
    breakfast: 'Paneer veggie scramble with toast and fruit',
    lunch: 'Chickpea quinoa salad with cucumber, tomato, and tahini',
    dinner: 'Lentil curry with brown rice and sauteed greens',
    snack: 'Cottage cheese with berries and pumpkin seeds',
  },
  vegan: {
    breakfast: 'Tofu scramble wrap with spinach and salsa',
    lunch: 'Tempeh grain bowl with edamame, carrots, and ginger dressing',
    dinner: 'Bean chili with quinoa and avocado-lime topping',
    snack: 'Hummus, carrots, roasted chickpeas, and fruit',
  },
  keto: {
    breakfast: 'Egg omelet with spinach, mushrooms, cheese, and avocado',
    lunch: 'Turkey lettuce cups with cucumber salad and olive oil dressing',
    dinner: 'Garlic chicken with cauliflower mash and green beans',
    snack: 'Greek yogurt or nuts with a few berries',
  },
};

function calculateCalories({ height, weight, age, activity, goal }) {
  const bmr = 10 * Number(weight || 0) + 6.25 * Number(height || 0) - 5 * Number(age || 0) + 5;
  const tdee = bmr * Number(activity || 1.4);
  const adjustment = goal === 'loss' ? -350 : goal === 'muscle' ? 300 : 0;
  return Math.max(1200, Math.round((tdee + adjustment) / 50) * 50);
}

function MacroRing({ protein, carbs, fat }) {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const proteinDash = (protein / 100) * circumference;
  const carbsDash = (carbs / 100) * circumference;
  const fatDash = (fat / 100) * circumference;

  return (
    <svg className="macro-ring" viewBox="0 0 120 120" aria-label="Macro split chart">
      <circle cx="60" cy="60" r={radius} className="ring-track" />
      <circle cx="60" cy="60" r={radius} className="ring-protein" strokeDasharray={`${proteinDash} ${circumference - proteinDash}`} />
      <circle cx="60" cy="60" r={radius} className="ring-carbs" strokeDasharray={`${carbsDash} ${circumference - carbsDash}`} strokeDashoffset={-proteinDash} />
      <circle cx="60" cy="60" r={radius} className="ring-fat" strokeDasharray={`${fatDash} ${circumference - fatDash}`} strokeDashoffset={-(proteinDash + carbsDash)} />
      <text x="60" y="56" textAnchor="middle" className="ring-number">{protein}/{carbs}/{fat}</text>
      <text x="60" y="73" textAnchor="middle" className="ring-label">split</text>
    </svg>
  );
}

export default function App() {
  const [goal, setGoal] = useState('maintain');
  const [diet, setDiet] = useState('balanced');
  const [profile, setProfile] = useState({ height: 175, weight: 75, age: 28, activity: 1.55 });
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState('');

  const selectedMacros = goalMacros[goal];
  const calories = useMemo(() => calculateCalories({ ...profile, goal }), [profile, goal]);
  const grams = useMemo(() => {
    return {
      protein: Math.round((calories * selectedMacros.protein / 100) / 4),
      carbs: Math.round((calories * selectedMacros.carbs / 100) / 4),
      fat: Math.round((calories * selectedMacros.fat / 100) / 9),
    };
  }, [calories, selectedMacros]);

  const plan = mealLibrary[diet];

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2400);
  }

  function downloadPlan() {
    const content = `NutriTrack Plan\nGoal: ${selectedMacros.label}\nDiet: ${diet}\nCalories: ${calories}\nMacros: ${grams.protein}g protein, ${grams.carbs}g carbs, ${grams.fat}g fat\n\nBreakfast: ${plan.breakfast}\nLunch: ${plan.lunch}\nSnack: ${plan.snack}\nDinner: ${plan.dinner}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nutritrack-plan.txt';
    link.click();
    URL.revokeObjectURL(url);
    notify('Plan downloaded. Tiny win, big momentum.');
  }

  function joinNewsletter(event) {
    event.preventDefault();
    notify(email ? 'You are on the weekly tips list.' : 'Add an email first.');
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">NutriTrack Tips</a>
        <nav aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#meal-prep">Meal Prep</a>
          <a href="#macros">Macros</a>
          <a href="#tips">Tips</a>
        </nav>
        <a className="nav-cta" href="#planner">Get Started</a>
      </header>

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <span className="eyebrow">Personalized nutrition</span>
            <h1>Fuel Your Potential, <em>Simplify Your Plate.</em></h1>
            <p>Science-backed nutrition tips and a practical meal planner that turns your goals into daily choices.</p>
            <div className="hero-actions">
              <a className="button primary" href="#planner">Create My Plan</a>
              <a className="button ghost" href="#tips">Visual Tips</a>
            </div>
          </div>
          <div className="hero-visual card-lift">
            <img src={nutritionBowl} alt="Balanced bowl with avocado, grains, vegetables, and sweet potato" />
            <div className="floating-card calories-card">
              <span>Daily target</span>
              <strong>{calories.toLocaleString()} kcal</strong>
            </div>
            <div className="floating-card streak-card">
              <strong>7 day</strong>
              <span>prep rhythm</span>
            </div>
          </div>
        </section>

        <section className="precision section-wrap">
          <div className="section-heading centered">
            <span className="eyebrow">Precision nutrition</span>
            <h2>We cut through the noise with simple systems.</h2>
            <p>Use macro targets, portion cues, and meal-prep flow to make healthy eating repeatable.</p>
          </div>
          <div className="feature-grid">
            {featureCards.map(([title, text]) => (
              <article className="mini-feature" key={title}>
                <span className="feature-icon">+</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="meal-preview card-lift">
            <img src={mealPrepTools} alt="Prepared meal containers" />
          </div>
        </section>

        <section id="macros" className="macros section-wrap">
          <div className="green-panel">
            <div>
              <span className="eyebrow light">Macro roadmap</span>
              <h2>Demystify macros. Personalize your roadmap.</h2>
              <p>Understand nutrients, calculate needs, and choose a goal split that fits real life.</p>
              <a className="button inverse" href="#planner">Start Calculating</a>
            </div>
            <div className="macro-icons" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
          </div>

          <div className="section-heading centered narrow">
            <span>1. What are macros?</span>
            <h2>Macronutrients are the nutrients your body needs in large amounts.</h2>
          </div>
          <div className="macro-card-grid">
            {macroCards.map((card) => (
              <article className="macro-card" key={card.title}>
                <img src={card.image} alt="" />
                <div>
                  <small>{card.grams}</small>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <div className="tags">{card.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="planner" className="planner section-wrap">
          <div className="planner-copy">
            <span>2. Calculate your needs</span>
            <h2>Your daily target, without spreadsheet sorcery.</h2>
            <p>Adjust your body profile and goal. The planner updates calories, macros, and meals instantly with no API key required.</p>
            <div className="goal-tabs">
              {Object.entries(goalMacros).map(([key, item]) => (
                <button className={goal === key ? 'active' : ''} key={key} onClick={() => setGoal(key)}>{item.label}</button>
              ))}
            </div>
            <p className="goal-note">{selectedMacros.note}</p>
          </div>

          <form className="calculator-card" onSubmit={(event) => event.preventDefault()}>
            <div className="input-grid">
              <label>Height (cm)<input type="number" value={profile.height} onChange={(event) => setProfile({ ...profile, height: event.target.value })} /></label>
              <label>Weight (kg)<input type="number" value={profile.weight} onChange={(event) => setProfile({ ...profile, weight: event.target.value })} /></label>
              <label>Age<input type="number" value={profile.age} onChange={(event) => setProfile({ ...profile, age: event.target.value })} /></label>
              <label>Activity<select value={profile.activity} onChange={(event) => setProfile({ ...profile, activity: event.target.value })}>
                <option value="1.2">Light</option>
                <option value="1.55">Moderate</option>
                <option value="1.75">Active</option>
              </select></label>
              <label>Diet style<select value={diet} onChange={(event) => setDiet(event.target.value)}>
                <option value="balanced">Balanced</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="keto">Keto</option>
              </select></label>
            </div>
            <div className="results-row">
              <MacroRing protein={selectedMacros.protein} carbs={selectedMacros.carbs} fat={selectedMacros.fat} />
              <div className="macro-numbers">
                <strong>{calories.toLocaleString()} kcal / day</strong>
                <span>Protein {grams.protein}g</span>
                <span>Carbs {grams.carbs}g</span>
                <span>Fats {grams.fat}g</span>
              </div>
            </div>
          </form>
        </section>

        <section id="meal-prep" className="meal-prep section-wrap">
          <div className="split-intro">
            <div>
              <span className="eyebrow">Meal preparation</span>
              <h2>The Foundations of Efficient Meal Prep</h2>
              <p>Turn a chaotic week into a simple food rhythm with a 60-minute batch workflow.</p>
            </div>
            <img className="rounded-img" src={mealPrepTools} alt="Meal prep containers and kitchen tools" />
          </div>
          <div className="prep-panel">
            <div className="prep-panel-head">
              <h3>1. The 60-Minute Prep Strategy</h3>
              <button onClick={() => notify('Prep timer idea saved.')}>Speed Master</button>
            </div>
            <div className="prep-grid">
              {prepSteps.map(([number, title, text]) => (
                <article key={number}>
                  <strong>{number}</strong>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="tips" className="tips section-wrap">
          <div className="section-heading">
            <span className="eyebrow">Nutrition hacks</span>
            <h2>5 Visual Hacks to Master Portion Control Without Counting Calories</h2>
            <p>Use your hands and plate as built-in measuring tools anywhere: home, work, or restaurants.</p>
          </div>
          <div className="tips-layout">
            <img className="tips-image" src={heroFood} alt="Prepared healthy protein and vegetables" />
            <aside className="why-card">
              <h3>Why visual cues?</h3>
              <p>They reduce tracking fatigue, travel well, and make portions intuitive for daily life.</p>
            </aside>
          </div>
          <div className="rules-grid">
            {portionRules.map(([title, text], index) => (
              <article key={title}>
                <span>{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="balance-banner">
            <div>
              <h3>Nutrition is about balance, not perfection.</h3>
              <p>Consistency across days and weeks beats heroic all-or-nothing plans.</p>
            </div>
            <button onClick={downloadPlan}>Download Portion Guide</button>
          </div>
        </section>

        <section className="generated-plan section-wrap">
          <div className="plan-card">
            <div>
              <span className="eyebrow">Your meal plan</span>
              <h2>{selectedMacros.label} day plan</h2>
              <p>{calories.toLocaleString()} calories with {grams.protein}g protein, {grams.carbs}g carbs, and {grams.fat}g fat.</p>
            </div>
            <div className="meal-list">
              {Object.entries(plan).map(([meal, food]) => (
                <article key={meal}>
                  <span>{meal}</span>
                  <p>{food}</p>
                </article>
              ))}
            </div>
            <button className="button primary" onClick={downloadPlan}>Download My Plan</button>
          </div>
        </section>

        <section className="newsletter section-wrap">
          <div>
            <h2>Ready to transform your lifestyle?</h2>
            <p>Download your plan and get weekly recipes, prep shortcuts, and habit tips.</p>
          </div>
          <form onSubmit={joinNewsletter}>
            <input type="email" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} />
            <button>Join the Club</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>NutriTrack Tips</strong>
          <p>Visibly through balance. Science-backed nutrition guides for the modern individual.</p>
        </div>
        <div>
          <span>Explore</span>
          <a href="#meal-prep">Meal Prep Guide</a>
          <a href="#macros">Macro Calculator</a>
          <a href="#tips">Portion Cues</a>
        </div>
        <div>
          <span>Stay Updated</span>
          <p>Weekly tips delivered to your inbox.</p>
        </div>
      </footer>

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}
