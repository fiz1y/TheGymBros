const ACTIVITY_OPTIONS = {
  sedentary: {
    multiplier: 1.2,
    description: 'Under 5,000 daily steps, little formal training',
  },
  light: {
    multiplier: 1.375,
    description: '1–3 structured workouts plus moderate walking',
  },
  moderate: {
    multiplier: 1.55,
    description: '3–5 lifting or cardio sessions per week',
  },
  active: {
    multiplier: 1.725,
    description: 'Daily training or active physical occupation',
  },
  athlete: {
    multiplier: 1.9,
    description: 'High-mileage endurance blocks or twice-daily sessions',
  },
};

const GOAL_DATA = {
  cutting: {
    label: 'Cutting',
    shortTitle: 'Cutting — Fat Loss & Muscle Retention',
    subtitle:
      'Controlled calorie deficit paired with high protein to drop body fat without sacrificing strength.',
    calorieStrategy: '450 kcal daily deficit below maintenance TDEE',
    macroPhilosophy:
      'Protein prioritized at ~2.2g per kg bodyweight; moderate carbs around training; 25% dietary fat for hormone support.',
    weeklyPace: 'Expected pace: -0.4 to -0.5 kg (-0.9 to -1.1 lb) per week',
    nutritionSummary:
      'Focus on high-volume, high-satiety whole foods. Anchor every meal with 35–45g of lean protein and fibrous vegetables while placing most carbohydrates before and after resistance sessions.',
    workoutSummary:
      '4 days of heavy compound lifting to signal muscle retention, paired with 2 low-impact Zone 2 cardio sessions that burn energy without impairing recovery.',
    coreFoodSources: [
      {
        category: 'Lean Proteins',
        items: 'Chicken breast, egg whites, 0% Greek yogurt, white fish, whey isolate, extra-firm tofu',
      },
      {
        category: 'Slow-Digesting Carbs',
        items: 'Oats, boiled potatoes, jasmine rice (timed post-workout), berries, lentils',
      },
      {
        category: 'High-Volume Greens',
        items: 'Spinach, zucchini, broccoli, cucumber, bell peppers, asparagus',
      },
      {
        category: 'Essential Fats',
        items: 'Whole eggs, avocado, extra-virgin olive oil, chia seeds, salmon',
      },
    ],
    dietRules: [
      'Hit your daily protein gram target within +/- 10g before adjusting carbs or fats.',
      'Front-load 500 ml of water with a pinch of electrolytes before morning coffee to blunt early cravings.',
      'Place 60% of your daily carbohydrates in the 2-hour pre-workout and post-workout window.',
      'Keep fiber at or above target using non-starchy vegetables to preserve fullness in a deficit.',
    ],
    workoutSplit: [
      {
        day: 'Monday',
        session: 'Upper Body Strength',
        primaryWork: 'Barbell Bench Press, Weighted Pull-Ups, Seated Cable Row, Lateral Raises',
        volumeAndIntensity: '3–4 sets x 6–10 reps · RPE 8 · 90s–120s rest',
      },
      {
        day: 'Tuesday',
        session: 'Lower Body Strength',
        primaryWork: 'High-Bar Back Squat, Romanian Deadlift, Walking Lunges, Hanging Leg Raises',
        volumeAndIntensity: '3–4 sets x 6–10 reps · RPE 8 · 120s rest',
      },
      {
        day: 'Wednesday',
        session: 'Zone 2 Aerobic Flush',
        primaryWork: 'Incline Treadmill Walk or Stationary Bike (conversational nasal pace)',
        volumeAndIntensity: '40 min continuous · 65–70% Max HR',
      },
      {
        day: 'Thursday',
        session: 'Upper Hypertrophy',
        primaryWork:
          'Incline Dumbbell Press, Chest-Supported Row, Overhead Press, Face Pulls, Bicep/Tricep Superset',
        volumeAndIntensity: '3 sets x 10–14 reps · RPE 8–9 · 75s rest',
      },
      {
        day: 'Friday',
        session: 'Lower Posterior & Core',
        primaryWork: 'Trap Bar Deadlift or Hip Thrust, Leg Press, Seated Hamstring Curl, Calf Raises, Plank Holds',
        volumeAndIntensity: '3 sets x 8–12 reps · RPE 8 · 90s rest',
      },
      {
        day: 'Saturday',
        session: 'Active Conditioning',
        primaryWork: 'Outdoor brisk walk, rowing intervals, or light recreational sport',
        volumeAndIntensity: '35–45 min · 10,000+ daily step goal',
      },
      {
        day: 'Sunday',
        session: 'Full Recovery & Prep',
        primaryWork: '15 min hip/thoracic mobility flow + weekly meal prep check-in',
        volumeAndIntensity: 'Rest day · Focus on 8h sleep',
      },
    ],
  },
  bulking: {
    label: 'Bulking',
    shortTitle: 'Bulking — Lean Muscle & Strength',
    subtitle:
      'Disciplined 300 kcal surplus engineered to maximize myofibrillar growth while minimizing unwanted fat gain.',
    calorieStrategy: '300 kcal controlled surplus above maintenance TDEE',
    macroPhilosophy:
      'Protein locked at ~1.9g per kg bodyweight; high carbohydrates (~47%+) to fuel training volume; 25% fats.',
    weeklyPace: 'Expected pace: +0.25 to +0.35 kg (+0.5 to +0.75 lb) per week',
    nutritionSummary:
      'Prioritize easily digestible calorie-dense carbohydrates so you hit surplus targets comfortably without GI distress. Maintain steady protein feedings every 3.5–4.5 hours to optimize muscle protein synthesis.',
    workoutSummary:
      '4-day Push / Pull / Legs / Upper hypertrophy program structured around progressive overload, mechanical tension, and controlled eccentric tempos.',
    coreFoodSources: [
      {
        category: 'Complete Proteins',
        items: 'Lean beef (90/10), whole eggs, chicken thighs, salmon, cottage cheese, whey + casein',
      },
      {
        category: 'Performance Carbs',
        items: 'White rice, sourdough bread, pasta, bananas, cream of rice, sweet potatoes, honey',
      },
      {
        category: 'Nutrient-Dense Sides',
        items: 'Mixed greens, edamame, roasted carrots, tart cherries, kiwi',
      },
      {
        category: 'Calorie-Smart Fats',
        items: 'Almond butter, olive oil, walnuts, dark chocolate, full-fat Greek yogurt',
      },
    ],
    dietRules: [
      'Never skip post-training carbohydrates; aim for 1.0g/kg carbs within 90 minutes after lifting.',
      'Use liquid or semi-solid calories (oats + whey + banana + nut butter) if appetite lags.',
      'Track morning weigh-ins 4x weekly and monitor 7-day rolling averages rather than single-day swings.',
      'Limit surplus creep—if weekly gain exceeds 0.5% bodyweight for two consecutive weeks, trim 150 kcal of fats/carbs.',
    ],
    workoutSplit: [
      {
        day: 'Monday',
        session: 'Push (Chest, Shoulders, Triceps)',
        primaryWork:
          'Incline Barbell Press, Flat Dumbbell Press, Seated Dumbbell Shoulder Press, Cable Flyes, Overhead Tricep Extension',
        volumeAndIntensity: '4 sets x 6–12 reps · RPE 8–9 · Track load weekly',
      },
      {
        day: 'Tuesday',
        session: 'Pull (Back, Rear Delts, Biceps)',
        primaryWork:
          'Weighted Chin-Ups, Barbell Pendlay Row, Single-Arm Lat Pulldown, Rear Delt Cable Flye, Incline Dumbbell Curl',
        volumeAndIntensity: '4 sets x 8–12 reps · RPE 8–9 · Full stretch focus',
      },
      {
        day: 'Wednesday',
        session: 'Rest & Tissue Recovery',
        primaryWork: '25 min low-intensity incline walk + thoracic & ankle mobility',
        volumeAndIntensity: 'Active recovery · Keep glycogen high',
      },
      {
        day: 'Thursday',
        session: 'Lower Body (Quads, Hamstrings, Calves)',
        primaryWork:
          'Barbell Back Squat, Romanian Deadlift, Bulgarian Split Squat, Lying Leg Curl, Standing Calf Raise',
        volumeAndIntensity: '4 sets x 6–12 reps · RPE 8–9 · 150s rest on compounds',
      },
      {
        day: 'Friday',
        session: 'Upper Body Hypertrophy',
        primaryWork: 'Machine Chest Press, T-Bar Row, Dumbbell Lateral Raises, Preacher Curl, Rope Pushdowns',
        volumeAndIntensity: '3–4 sets x 10–15 reps · RPE 9 · Controlled 3s eccentrics',
      },
      {
        day: 'Saturday',
        session: 'Weak-Point & Arms / Conditioning',
        primaryWork: 'Optional 35 min arms/calves/delts pump session + 20 min light Zone 2 sled or bike',
        volumeAndIntensity: '3 sets x 12–15 reps · Low systemic fatigue',
      },
      {
        day: 'Sunday',
        session: 'Complete Rest',
        primaryWork: 'Full CNS recovery, hydration check, next week load progression review',
        volumeAndIntensity: 'Rest day · 8+ hours sleep',
      },
    ],
  },
  endurance: {
    label: 'Endurance',
    shortTitle: 'Endurance — Aerobic Engine & Stamina',
    subtitle:
      'High-carbohydrate fueling paired with polarized aerobic and threshold training instead of pure muscle mass.',
    calorieStrategy: '150 kcal performance buffer above maintenance TDEE',
    macroPhilosophy:
      '55% high-glycogen carbohydrates to sustain output; 1.6g/kg protein for tendon & fiber repair; 23% clean fats.',
    weeklyPace: 'Weight-stable performance focus · Improved VO2 max & lactate clearance',
    nutritionSummary:
      'Endurance performance depends on muscle glycogen availability and electrolyte balance. Prioritize complex and fast-acting carbohydrates before long efforts, paired with adequate iron, sodium, and moderate protein for structural repair.',
    workoutSummary:
      '80/20 polarized weekly structure: 3 aerobic Zone 2 base sessions, 1 lactate threshold / tempo block, 1 VO2 interval session, and 2 concise strength sessions built for durability and injury prevention.',
    coreFoodSources: [
      {
        category: 'Glycogen Staples',
        items: 'Rolled oats, rice bowls, whole-grain pasta, bagels, potatoes, dates, maple syrup, beets',
      },
      {
        category: 'Recovery Proteins',
        items: 'Wild salmon, turkey breast, eggs, soy milk, Greek yogurt, lean chicken, lentils',
      },
      {
        category: 'Micronutrient & Nitric Oxide',
        items: 'Beets, tart cherry juice, spinach, citrus, bananas, sweet potatoes',
      },
      {
        category: 'Anti-Inflammatory Fats',
        items: 'Chia/flax seeds, walnuts, olive oil, avocado, fatty fish',
      },
    ],
    dietRules: [
      'Eat a carb-rich meal (60–90g carbs, low fat/fiber) 90–120 minutes prior to tempo or long sessions.',
      'For workouts exceeding 75 minutes, intake 30–60g simple carbs + 400–600mg sodium per hour during training.',
      'Consume 25–30g protein + 60g carbs within 45 minutes post-session to accelerate glycogen resynthesis.',
      'Avoid steep calorie deficits during heavy mileage blocks to prevent relative energy deficiency and stress fractures.',
    ],
    workoutSplit: [
      {
        day: 'Monday',
        session: 'Durability Strength A',
        primaryWork:
          'Trap Bar Deadlift, Single-Leg Step-Ups, Pull-Ups, Copenhagen Adductor Planks, Soleus Calf Raises',
        volumeAndIntensity: '3 sets x 5–8 reps · Crisp power, zero failure',
      },
      {
        day: 'Tuesday',
        session: 'VO2 / Track Intervals',
        primaryWork: '15m warmup + 5 x 3 min at 90–95% Max HR (2 min easy jog/spin recovery) + 10m cooldown',
        volumeAndIntensity: '50 min total · Hard aerobic power',
      },
      {
        day: 'Wednesday',
        session: 'Zone 2 Aerobic Base',
        primaryWork: 'Steady-state run, cycling, or rowing strictly inside Zone 2',
        volumeAndIntensity: '45–60 min · 65–72% Max HR · Nasal breathing test',
      },
      {
        day: 'Thursday',
        session: 'Lactate Threshold Tempo',
        primaryWork:
          '15m warmup + 2 x 12 min comfortably hard threshold pace (3 min float recovery) + 10m cooldown',
        volumeAndIntensity: '50–55 min total · 82–88% Max HR',
      },
      {
        day: 'Friday',
        session: 'Durability Strength B + Mobility',
        primaryWork:
          'Rear-Foot Elevated Split Squat, Single-Arm Overhead Press, Inverted Row, Pallof Press, Ankle/Hip Flow',
        volumeAndIntensity: '3 sets x 8 reps · Joint resilience focus',
      },
      {
        day: 'Saturday',
        session: 'Long Aerobic Engine Session',
        primaryWork:
          'Progressive endurance run, long gravel ride, or hybrid erg session with mid-session carb fueling',
        volumeAndIntensity: '75–105 min · Zone 2 steady effort',
      },
      {
        day: 'Sunday',
        session: 'Recovery Walk & Reload',
        primaryWork: '20–30 min easy outdoor walk, foam rolling, carbohydrate replenishment',
        volumeAndIntensity: 'Rest day · Focus on hydration & sleep',
      },
    ],
  },
};

const DEFAULT_STATE = {
  goal: 'cutting',
  sex: 'male',
  unitSystem: 'metric',
  age: 28,
  weightKg: 78,
  heightCm: 178,
  activityLevel: 'moderate',
  guideView: 'diet',
  appTier: 'membership',
  coachGoalsSelection: ['cutting', 'bulking'],
};

const state = {
  ...DEFAULT_STATE,
  coachPool: [
    {
      id: 'coach-marcus-r',
      name: 'Marcus Reed',
      credentials: 'CSCS · PN Level 2',
      specialty: 'Hypertrophy & Strength Periodization',
      goalSpecialties: ['bulking', 'cutting'],
      bio: 'Independent strength specialist accepting remote trainees for lean muscle blocks and barbell progression.',
      availableSlots: 3,
      maxSlots: 6,
      isOnline: true,
      imageUrl: '/src/assets/images/coach_marcus_reed_1796048084159.jpg',
    },
    {
      id: 'coach-elena-v',
      name: 'Elena Vance',
      credentials: 'USAT Level II · MSc Physiology',
      specialty: 'Endurance Engine & Hybrid Stamina',
      goalSpecialties: ['endurance', 'cutting'],
      bio: 'Independent endurance coach taking on runners, cyclists, and hybrid athletes targeting threshold gains.',
      availableSlots: 2,
      maxSlots: 5,
      isOnline: true,
      imageUrl: '/src/assets/images/coach_elena_vance_1796048083925.jpg',
    },
    {
      id: 'coach-daniel-h',
      name: 'Daniel Hayes',
      credentials: 'ISSN-SNS · NASM-CPT',
      specialty: 'Fat Loss & Body Recomposition',
      goalSpecialties: ['cutting', 'bulking'],
      bio: 'Independent nutrition and recomposition coach specializing in sustainable macro cuts for busy schedules.',
      availableSlots: 0,
      maxSlots: 5,
      isOnline: false,
      imageUrl: '/src/assets/images/coach_devon_okafor_1796048084140.jpg',
    },
  ],
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function calculateMacros() {
  const safeWeight = Math.max(35, Math.min(220, state.weightKg));
  const safeHeight = Math.max(120, Math.min(230, state.heightCm));
  const safeAge = Math.max(15, Math.min(85, state.age));

  const sexOffset = state.sex === 'male' ? 5 : -161;
  const bmr = Math.round(10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + sexOffset);
  const multiplier = (ACTIVITY_OPTIONS[state.activityLevel] || ACTIVITY_OPTIONS.moderate).multiplier;
  const tdee = Math.round(bmr * multiplier);

  let rawDelta = 0;
  if (state.goal === 'cutting') rawDelta = -450;
  if (state.goal === 'bulking') rawDelta = 300;
  if (state.goal === 'endurance') rawDelta = 150;

  const minFloor = state.sex === 'male' ? 1450 : 1200;
  const targetCalories = Math.max(minFloor, tdee + rawDelta);
  const calorieDelta = targetCalories - tdee;

  let proteinG = 0;
  let fatsG = 0;
  let carbsG = 0;

  if (state.goal === 'cutting') {
    proteinG = Math.round(Math.min(safeWeight * 2.2, (targetCalories * 0.38) / 4));
    fatsG = Math.round((targetCalories * 0.26) / 9);
    carbsG = Math.max(60, Math.round((targetCalories - proteinG * 4 - fatsG * 9) / 4));
  } else if (state.goal === 'bulking') {
    proteinG = Math.round(Math.min(safeWeight * 1.95, (targetCalories * 0.3) / 4));
    fatsG = Math.round((targetCalories * 0.25) / 9);
    carbsG = Math.max(100, Math.round((targetCalories - proteinG * 4 - fatsG * 9) / 4));
  } else {
    proteinG = Math.round(Math.min(safeWeight * 1.65, (targetCalories * 0.24) / 4));
    fatsG = Math.round((targetCalories * 0.23) / 9);
    carbsG = Math.max(120, Math.round((targetCalories - proteinG * 4 - fatsG * 9) / 4));
  }

  const totalMacroCals = proteinG * 4 + carbsG * 4 + fatsG * 9;
  const proteinPct = Math.round(((proteinG * 4) / totalMacroCals) * 100);
  const carbsPct = Math.round(((carbsG * 4) / totalMacroCals) * 100);
  const fatsPct = Math.max(1, 100 - proteinPct - carbsPct);

  const fiberG = Math.round((targetCalories / 1000) * 14);
  const hydrationL = Number((safeWeight * (state.goal === 'endurance' ? 0.045 : 0.036)).toFixed(1));

  const mealTemplates =
    state.goal === 'endurance'
      ? [
          { slot: 'Breakfast', timing: '7:30 AM', pShare: 0.22, cShare: 0.28, fShare: 0.24, focus: 'Oats, berries, eggs & honey' },
          { slot: 'Pre-Session Fuel', timing: '12:30 PM', pShare: 0.24, cShare: 0.32, fShare: 0.18, focus: 'Chicken or tofu rice bowl' },
          { slot: 'Post-Training', timing: '4:30 PM', pShare: 0.26, cShare: 0.26, fShare: 0.16, focus: 'Whey/yogurt + banana & bagel' },
          { slot: 'Dinner', timing: '7:30 PM', pShare: 0.28, cShare: 0.14, fShare: 0.42, focus: 'Salmon, roasted potatoes & greens' },
        ]
      : [
          { slot: 'Breakfast', timing: '8:00 AM', pShare: 0.25, cShare: 0.22, fShare: 0.3, focus: 'Eggs, Greek yogurt & oats' },
          { slot: 'Lunch', timing: '12:30 PM', pShare: 0.25, cShare: 0.28, fShare: 0.25, focus: 'Lean poultry, grains & mixed greens' },
          { slot: 'Pre / Post Lift', timing: '4:30 PM', pShare: 0.24, cShare: 0.32, fShare: 0.12, focus: 'Fast protein + clean starch' },
          { slot: 'Dinner', timing: '7:45 PM', pShare: 0.26, cShare: 0.18, fShare: 0.33, focus: 'Fish or steak, vegetables & olive oil' },
        ];

  const meals = mealTemplates.map((m) => {
    const p = Math.round(proteinG * m.pShare);
    const c = Math.round(carbsG * m.cShare);
    const f = Math.round(fatsG * m.fShare);
    return {
      slot: m.slot,
      timing: m.timing,
      proteinG: p,
      carbsG: c,
      fatsG: f,
      calories: p * 4 + c * 4 + f * 9,
      focus: m.focus,
    };
  });

  return {
    bmr,
    tdee,
    targetCalories,
    calorieDelta,
    proteinG,
    carbsG,
    fatsG,
    proteinPct,
    carbsPct,
    fatsPct,
    fiberG,
    hydrationL,
    meals,
  };
}

function matchCoachForGoal(goal) {
  return (
    state.coachPool.find(
      (c) => c.isOnline && c.availableSlots > 0 && c.goalSpecialties.includes(goal)
    ) || null
  );
}

function renderCalculator() {
  const results = calculateMacros();
  const goalInfo = GOAL_DATA[state.goal];
  const isMetric = state.unitSystem === 'metric';

  // Sync goal card & tab states
  document.querySelectorAll('[data-goal-select]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.goalSelect === state.goal);
  });
  document.querySelectorAll('#calc-goal-tabs [data-goal-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.goalTab === state.goal);
  });
  document.querySelectorAll('#guide-goal-tabs [data-goal-tab]').forEach((btn) => {
    btn.classList.toggle('is-white-active', btn.dataset.goalTab === state.goal);
  });

  // Sync unit & sex buttons
  document.querySelectorAll('#unit-switch [data-unit]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.unit === state.unitSystem);
  });
  document.querySelectorAll('#sex-switch [data-sex]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sex === state.sex);
  });

  // Labels & input values
  const weightInput = document.getElementById('calc-weight');
  const heightInput = document.getElementById('calc-height');
  const ageInput = document.getElementById('calc-age');
  const activitySelect = document.getElementById('calc-activity');

  document.getElementById('label-weight').textContent = isMetric ? 'Weight (kg)' : 'Weight (lbs)';
  document.getElementById('label-height').textContent = isMetric ? 'Height (cm)' : 'Height (inches)';

  if (document.activeElement !== weightInput) {
    weightInput.min = isMetric ? '35' : '77';
    weightInput.max = isMetric ? '220' : '485';
    weightInput.value = String(isMetric ? Math.round(state.weightKg) : Math.round(state.weightKg * 2.20462));
  }
  if (document.activeElement !== heightInput) {
    heightInput.min = isMetric ? '120' : '47';
    heightInput.max = isMetric ? '230' : '90';
    heightInput.value = String(isMetric ? Math.round(state.heightCm) : Math.round(state.heightCm / 2.54));
  }
  if (document.activeElement !== ageInput) {
    ageInput.value = String(state.age);
  }
  activitySelect.value = state.activityLevel;
  document.getElementById('activity-desc').textContent =
    (ACTIVITY_OPTIONS[state.activityLevel] || ACTIVITY_OPTIONS.moderate).description;

  // Goal brief
  document.getElementById('calc-goal-brief-title').textContent = goalInfo.shortTitle;
  document.getElementById('calc-goal-brief-copy').textContent = goalInfo.macroPhilosophy;

  // Readout figures
  const deltaText =
    results.calorieDelta < 0
      ? `${results.calorieDelta} kcal deficit`
      : results.calorieDelta > 0
      ? `+${results.calorieDelta} kcal surplus`
      : 'Maintenance';

  document.getElementById('readout-kicker').textContent = `Daily Calorie Target · ${goalInfo.label}`;
  document.getElementById('out-calories').textContent = results.targetCalories.toLocaleString();
  document.getElementById('out-tdee').textContent = `${results.tdee.toLocaleString()} kcal`;
  document.getElementById('out-delta').textContent = deltaText;
  document.getElementById('out-bmr').textContent = results.bmr.toLocaleString();
  document.getElementById('out-micro').textContent = `Fiber ${results.fiberG}g · Hydration ${results.hydrationL}L`;

  document.getElementById('bar-protein').style.width = `${results.proteinPct}%`;
  document.getElementById('bar-carbs').style.width = `${results.carbsPct}%`;
  document.getElementById('bar-fats').style.width = `${results.fatsPct}%`;

  document.getElementById('out-protein-g').textContent = `${results.proteinG}g`;
  document.getElementById('out-protein-sub').textContent = `${results.proteinPct}% · ${results.proteinG * 4} kcal`;
  document.getElementById('out-carbs-g').textContent = `${results.carbsG}g`;
  document.getElementById('out-carbs-sub').textContent = `${results.carbsPct}% · ${results.carbsG * 4} kcal`;
  document.getElementById('out-fats-g').textContent = `${results.fatsG}g`;
  document.getElementById('out-fats-sub').textContent = `${results.fatsPct}% · ${results.fatsG * 9} kcal`;
  document.getElementById('out-weekly-pace').textContent = goalInfo.weeklyPace;

  // 4-meal split table
  const mealBody = document.getElementById('meal-distribution-body');
  mealBody.innerHTML = results.meals
    .map(
      (meal) => `
      <tr>
        <td>
          ${escapeHtml(meal.slot)}
          <span class="meal-time">${escapeHtml(meal.timing)}</span>
        </td>
        <td>${escapeHtml(meal.focus)}</td>
        <td class="num font-mono tabular-nums font-semibold">${meal.calories}</td>
        <td class="num font-mono tabular-nums">${meal.proteinG}g</td>
        <td class="num font-mono tabular-nums">${meal.carbsG}g</td>
        <td class="num font-mono tabular-nums">${meal.fatsG}g</td>
      </tr>
    `
    )
    .join('');

  // Sync tier readiness label
  document.getElementById('tier-goal-ready').textContent = `${goalInfo.label} Ready`;
}

function renderGuides() {
  const results = calculateMacros();
  const guide = GOAL_DATA[state.goal];

  document.getElementById('guide-eyebrow').textContent = `02. Free Open Library · ${guide.label} Blueprint`;

  document.querySelectorAll('#guide-view-tabs [data-guide-tab]').forEach((btn) => {
    const active = btn.dataset.guideTab === state.guideView;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const dietView = document.getElementById('guide-diet-view');
  const workoutView = document.getElementById('guide-workout-view');

  dietView.classList.toggle('is-hidden', state.guideView !== 'diet');
  workoutView.classList.toggle('is-hidden', state.guideView !== 'workout');

  // Diet details
  document.getElementById('diet-framework-title').textContent = `${guide.label} Nutrition Framework`;
  document.getElementById('diet-macro-summary').textContent =
    `${results.targetCalories.toLocaleString()} kcal · ${results.proteinG}P / ${results.carbsG}C / ${results.fatsG}F`;
  document.getElementById('diet-summary-text').textContent = guide.nutritionSummary;

  document.getElementById('diet-food-staples').innerHTML = guide.coreFoodSources
    .map(
      (group) => `
      <div class="staple-row">
        <div class="staple-cat">${escapeHtml(group.category)}</div>
        <div class="staple-items">${escapeHtml(group.items)}</div>
      </div>
    `
    )
    .join('');

  document.getElementById('diet-rules-heading').textContent = `4 Execution Rules for ${guide.label}`;
  document.getElementById('diet-rules-list').innerHTML = guide.dietRules
    .map(
      (rule, idx) => `
      <li>
        <span class="rule-idx">0${idx + 1}.</span>
        ${escapeHtml(rule)}
      </li>
    `
    )
    .join('');

  document.getElementById('guide-strategy-kicker').textContent = `Calorie Strategy · ${guide.label}`;
  document.getElementById('guide-strategy-title').textContent = guide.calorieStrategy;
  document.getElementById('guide-strategy-copy').textContent = guide.subtitle;
  document.getElementById('guide-fiber').textContent = `${results.fiberG}g/day`;
  document.getElementById('guide-hydration').textContent = `${results.hydrationL}L/day`;

  // Workout details
  document.getElementById('workout-template-title').textContent = `${guide.label} Weekly Training Template`;
  document.getElementById('workout-summary-copy').textContent = guide.workoutSummary;
  document.getElementById('workout-schedule-body').innerHTML = guide.workoutSplit
    .map(
      (row) => `
      <tr>
        <td class="font-semibold">${escapeHtml(row.day)}</td>
        <td class="font-semibold">${escapeHtml(row.session)}</td>
        <td>${escapeHtml(row.primaryWork)}</td>
        <td class="num font-mono tabular-nums">${escapeHtml(row.volumeAndIntensity)}</td>
      </tr>
    `
    )
    .join('');
}

function renderCoachPool() {
  const goalLabel = GOAL_DATA[state.goal].label;
  const onlineCount = state.coachPool.filter((c) => c.isOnline && c.availableSlots > 0).length;
  const totalSlots = state.coachPool.reduce(
    (sum, c) => sum + (c.isOnline ? c.availableSlots : 0),
    0
  );

  document.getElementById('pool-online-count').textContent = String(onlineCount);
  document.getElementById('pool-open-slots').textContent = String(totalSlots);

  const grid = document.getElementById('coach-pool-grid');
  grid.innerHTML = state.coachPool
    .map((coach) => {
      const isAvailable = coach.isOnline && coach.availableSlots > 0;
      const matchesGoal = coach.goalSpecialties.includes(state.goal);
      const initials = coach.name
        .split(' ')
        .map((p) => p[0] || '')
        .slice(0, 2)
        .join('')
        .toUpperCase();

      const avatarHtml = coach.imageUrl
        ? `<div class="coach-avatar"><img src="${escapeHtml(coach.imageUrl)}" alt="${escapeHtml(
            coach.name
          )} — independent partner coach" referrerpolicy="no-referrer" class="js-resilient-img" data-fallback-label="${escapeHtml(
            initials
          )}" /></div>`
        : `<div class="coach-initials">${escapeHtml(initials)}</div>`;

      const statusHtml = isAvailable
        ? `<span class="status-available font-mono tabular-nums">Available · ${coach.availableSlots}/${coach.maxSlots} slots</span>`
        : `<span class="status-offline font-mono tabular-nums">${
            coach.availableSlots === 0 ? 'Full Capacity' : 'Offline'
          }</span>`;

      const eligibleBadge =
        matchesGoal && isAvailable
          ? `<span class="text-accent font-semibold">Eligible for ${escapeHtml(goalLabel)}</span>`
          : '';

      const goalsText = coach.goalSpecialties.map((g) => GOAL_DATA[g].label).join(' · ');

      return `
        <div class="coach-card">
          <div>
            <div class="coach-card-top">
              ${avatarHtml}
              <div class="coach-meta">
                <div class="coach-creds font-mono">${escapeHtml(coach.credentials)}</div>
                <h3 class="coach-name">${escapeHtml(coach.name)}</h3>
                <div class="coach-spec">${escapeHtml(coach.specialty)}</div>
              </div>
            </div>

            <div class="coach-card-body">
              <div class="coach-goals-row">
                <span>Goals: <strong>${escapeHtml(goalsText)}</strong></span>
                ${eligibleBadge}
              </div>
              <p class="coach-bio">${escapeHtml(coach.bio)}</p>
            </div>
          </div>

          <div class="coach-card-foot">
            <div>${statusHtml}</div>
            <button type="button" class="toggle-avail-btn" data-toggle-coach="${escapeHtml(coach.id)}">
              ${coach.isOnline ? 'Set Offline' : 'Set Available'}
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  wireResilientImages();
}

function wireResilientImages() {
  document.querySelectorAll('img.js-resilient-img').forEach((img) => {
    if (img.dataset.boundError) return;
    img.dataset.boundError = 'true';
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (!parent) return;
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.alt || 'Image unavailable');
      fallback.textContent = img.dataset.fallbackLabel || img.alt || 'TheGymBros';
      parent.replaceChild(fallback, img);
    });
  });
}

function syncApplicationModalPreview() {
  const results = calculateMacros();
  const goalInfo = GOAL_DATA[state.goal];

  document.getElementById('app-sync-goal').textContent = goalInfo.label;
  document.getElementById('app-sync-macros').textContent =
    `${results.targetCalories.toLocaleString()} kcal · ${results.proteinG}g P · ${results.carbsG}g C · ${results.fatsG}g F`;

  document.querySelectorAll('#app-tier-switch [data-app-tier]').forEach((btn) => {
    const tier = btn.dataset.appTier;
    btn.classList.remove('is-active', 'is-dark-active');
    if (tier === state.appTier) {
      btn.classList.add(tier === 'coaching' ? 'is-dark-active' : 'is-active');
    }
  });

  const dispatchBox = document.getElementById('app-dispatch-preview');
  const submitBtn = document.getElementById('app-submit-btn');
  const modalTitle = document.getElementById('application-modal-title');

  if (state.appTier === 'coaching') {
    modalTitle.textContent = 'Request 1-on-1 Coach Match ($89/mo)';
    submitBtn.textContent = 'Match Me With a Coach';
    dispatchBox.classList.remove('is-hidden');

    const matchingAvailable = state.coachPool.filter(
      (c) => c.isOnline && c.availableSlots > 0 && c.goalSpecialties.includes(state.goal)
    ).length;

    document.getElementById('app-dispatch-title').textContent = `Automated Coach Matching (${goalInfo.label})`;
    document.getElementById('app-dispatch-copy').textContent =
      matchingAvailable > 0
        ? `${matchingAvailable} qualified ${goalInfo.label.toLowerCase()} ${
            matchingAvailable === 1 ? 'coach is' : 'coaches are'
          } currently online with open trainee slots. Submitting dispatches you to an available partner coach automatically.`
        : `All matching ${goalInfo.label.toLowerCase()} coaches are currently at capacity. Submitting places you in the priority dispatch queue for the next available coach.`;
  } else {
    modalTitle.textContent = 'Apply for Personalized Membership ($9/mo)';
    submitBtn.textContent = 'Submit Application';
    dispatchBox.classList.add('is-hidden');
  }
}

function openApplicationModal(tier) {
  state.appTier = tier === 'coaching' ? 'coaching' : 'membership';
  document.getElementById('app-modal-form').classList.remove('is-hidden');
  document.getElementById('app-modal-receipt').classList.add('is-hidden');
  document.getElementById('app-modal-error').classList.add('is-hidden');
  syncApplicationModalPreview();
  document.getElementById('application-modal').classList.remove('is-hidden');
}

function closeApplicationModal() {
  document.getElementById('application-modal').classList.add('is-hidden');
}

function openCoachModal() {
  document.getElementById('coach-modal-form').classList.remove('is-hidden');
  document.getElementById('coach-modal-receipt').classList.add('is-hidden');
  document.getElementById('coach-modal-error').classList.add('is-hidden');
  document.getElementById('coach-modal-title').textContent = 'Apply to Coach on TheGymBros';
  document.getElementById('coach-modal').classList.remove('is-hidden');
}

function closeCoachModal() {
  document.getElementById('coach-modal').classList.add('is-hidden');
}

function renderAll() {
  renderCalculator();
  renderGuides();
  renderCoachPool();
}

function init() {
  wireResilientImages();
  renderAll();

  // Goal selection from Hero, Calculator, and Guides
  document.addEventListener('click', (event) => {
    const target = event.target.closest('button, a');
    if (!target) return;

    if (target.dataset.goalSelect) {
      state.goal = target.dataset.goalSelect;
      renderAll();
      document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (target.dataset.goalTab) {
      state.goal = target.dataset.goalTab;
      renderAll();
      return;
    }

    if (target.dataset.guideTab) {
      state.guideView = target.dataset.guideTab;
      renderGuides();
      return;
    }

    if (target.dataset.unit) {
      state.unitSystem = target.dataset.unit;
      renderCalculator();
      return;
    }

    if (target.dataset.sex) {
      state.sex = target.dataset.sex;
      renderAll();
      return;
    }

    if (target.dataset.scrollTarget) {
      const el = document.getElementById(target.dataset.scrollTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (target.dataset.openApplication) {
      openApplicationModal(target.dataset.openApplication);
      return;
    }

    if (target.dataset.toggleCoach) {
      const coachId = target.dataset.toggleCoach;
      state.coachPool = state.coachPool.map((c) => {
        if (c.id !== coachId) return c;
        const nextOnline = !c.isOnline;
        return {
          ...c,
          isOnline: nextOnline,
          availableSlots: nextOnline && c.availableSlots === 0 ? 1 : c.availableSlots,
        };
      });
      renderCoachPool();
      return;
    }

    if (target.dataset.appTier) {
      state.appTier = target.dataset.appTier;
      syncApplicationModalPreview();
      return;
    }

    if (target.dataset.coachGoal) {
      const g = target.dataset.coachGoal;
      if (state.coachGoalsSelection.includes(g)) {
        if (state.coachGoalsSelection.length > 1) {
          state.coachGoalsSelection = state.coachGoalsSelection.filter((item) => item !== g);
        }
      } else {
        state.coachGoalsSelection = [...state.coachGoalsSelection, g];
      }
      document.querySelectorAll('#coach-goal-toggles [data-coach-goal]').forEach((btn) => {
        btn.classList.toggle('is-selected', state.coachGoalsSelection.includes(btn.dataset.coachGoal));
      });
    }
  });

  // Calculator numeric inputs & reset
  document.getElementById('calc-age').addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (!Number.isNaN(val) && val > 0) {
      state.age = Math.max(15, Math.min(85, val));
      renderAll();
    }
  });

  document.getElementById('calc-weight').addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (!Number.isNaN(val) && val > 0) {
      const kg = state.unitSystem === 'metric' ? val : val / 2.20462;
      state.weightKg = Math.max(35, Math.min(220, kg));
      renderAll();
    }
  });

  document.getElementById('calc-height').addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (!Number.isNaN(val) && val > 0) {
      const cm = state.unitSystem === 'metric' ? val : val * 2.54;
      state.heightCm = Math.max(120, Math.min(230, cm));
      renderAll();
    }
  });

  document.getElementById('calc-activity').addEventListener('change', (e) => {
    state.activityLevel = e.target.value;
    renderAll();
  });

  document.getElementById('calc-reset-btn').addEventListener('click', () => {
    state.goal = DEFAULT_STATE.goal;
    state.sex = DEFAULT_STATE.sex;
    state.unitSystem = DEFAULT_STATE.unitSystem;
    state.age = DEFAULT_STATE.age;
    state.weightKg = DEFAULT_STATE.weightKg;
    state.heightCm = DEFAULT_STATE.heightCm;
    state.activityLevel = DEFAULT_STATE.activityLevel;
    document.getElementById('calc-age').value = String(state.age);
    document.getElementById('calc-weight').value = String(state.weightKg);
    document.getElementById('calc-height').value = String(state.heightCm);
    renderAll();
  });

  // Modal triggers
  document.getElementById('hero-open-coach-signup').addEventListener('click', openCoachModal);
  document.getElementById('network-open-coach-signup').addEventListener('click', openCoachModal);
  document.getElementById('footer-open-coach-signup').addEventListener('click', openCoachModal);

  document.getElementById('app-modal-close').addEventListener('click', closeApplicationModal);
  document.getElementById('app-receipt-done').addEventListener('click', closeApplicationModal);
  document.getElementById('coach-modal-close').addEventListener('click', closeCoachModal);
  document.getElementById('coach-receipt-done').addEventListener('click', closeCoachModal);

  document.getElementById('application-modal').addEventListener('click', (e) => {
    if (e.target.id === 'application-modal') closeApplicationModal();
  });
  document.getElementById('coach-modal').addEventListener('click', (e) => {
    if (e.target.id === 'coach-modal') closeCoachModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeApplicationModal();
      closeCoachModal();
    }
  });

  // Trainee Application submit
  document.getElementById('app-modal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('modal-name').value.trim();
    const email = document.getElementById('modal-email').value.trim();
    const equipment = document.getElementById('modal-equipment').value;
    const weeklyDays = document.getElementById('modal-days').value;
    const errorEl = document.getElementById('app-modal-error');

    if (fullName.length < 2) {
      errorEl.textContent = 'Please enter your full name.';
      errorEl.classList.remove('is-hidden');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = 'Please enter a valid email address so we can send your onboarding packet.';
      errorEl.classList.remove('is-hidden');
      return;
    }

    errorEl.classList.add('is-hidden');

    const results = calculateMacros();
    const goalInfo = GOAL_DATA[state.goal];
    const firstName = fullName.split(' ')[0];
    let assignedCoach = null;

    if (state.appTier === 'coaching') {
      assignedCoach = matchCoachForGoal(state.goal);
      if (assignedCoach) {
        state.coachPool = state.coachPool.map((c) => {
          if (c.id !== assignedCoach.id) return c;
          const nextSlots = Math.max(0, c.availableSlots - 1);
          return {
            ...c,
            availableSlots: nextSlots,
            isOnline: nextSlots > 0 ? c.isOnline : false,
          };
        });
        renderCoachPool();
      }
    }

    const modalTitle = document.getElementById('application-modal-title');
    const headingEl = document.getElementById('app-receipt-heading');
    const copyEl = document.getElementById('app-receipt-copy');

    if (state.appTier === 'membership') {
      modalTitle.textContent = 'Membership Application Received';
      headingEl.textContent = `You are queued for onboarding, ${firstName}.`;
      copyEl.textContent = `We sent your intake confirmation to ${email}. Your customized 7-day meal plan (${results.targetCalories.toLocaleString()} kcal · ${results.proteinG}P / ${results.carbsG}C / ${results.fatsG}F) and weekly ${goalInfo.label.toLowerCase()} workout schedule will arrive within 2 hours.`;
    } else if (assignedCoach) {
      modalTitle.textContent = 'Coach Assigned & Dispatched';
      headingEl.textContent = `Matched with ${assignedCoach.name} (${assignedCoach.credentials}).`;
      copyEl.textContent = `TheGymBros matched your ${goalInfo.label} profile to an available qualified partner coach in our network. ${assignedCoach.name} has received your macros and schedule at ${email} and will send your kickoff invite within 18 hours.`;
    } else {
      modalTitle.textContent = 'Added to Priority Coach Queue';
      headingEl.textContent = `Your request is queued for the next available ${goalInfo.label} coach.`;
      copyEl.textContent = `All currently online ${goalInfo.label} coaches are at full capacity right now. As soon as a qualified coach opens a slot or comes online in the pool, TheGymBros will automatically assign you and notify ${email}.`;
    }

    const coachLabel =
      state.appTier === 'membership'
        ? 'Automated Plan Engine'
        : assignedCoach
        ? assignedCoach.name
        : 'Queued for Next Open Slot';

    document.getElementById('app-receipt-grid').innerHTML = `
      <span>Goal: ${escapeHtml(goalInfo.label)}</span>
      <span>Target: ${results.targetCalories.toLocaleString()} kcal/day</span>
      <span>Macros: ${results.proteinG}P / ${results.carbsG}C / ${results.fatsG}F</span>
      <span>Schedule: ${escapeHtml(weeklyDays)}</span>
      <span>Equipment: ${escapeHtml(equipment)}</span>
      <span>Coach: ${escapeHtml(coachLabel)}</span>
    `;

    document.getElementById('app-modal-form').classList.add('is-hidden');
    document.getElementById('app-modal-receipt').classList.remove('is-hidden');
  });

  // Coach Onboarding submit
  document.getElementById('coach-modal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('coach-name').value.trim();
    const email = document.getElementById('coach-email').value.trim();
    const credentials = document.getElementById('coach-creds').value.trim();
    const specialtyTitle = document.getElementById('coach-specialty').value.trim();
    const experienceYears = Number(document.getElementById('coach-exp').value) || 3;
    const maxSlots = Number(document.getElementById('coach-slots').value) || 4;
    const bio = document.getElementById('coach-bio').value.trim();
    const errorEl = document.getElementById('coach-modal-error');

    if (name.length < 2) {
      errorEl.textContent = 'Please enter your full name.';
      errorEl.classList.remove('is-hidden');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      errorEl.classList.remove('is-hidden');
      return;
    }
    if (credentials.length < 3) {
      errorEl.textContent = 'Please enter your active certification or license ID (e.g. NASM-CPT, CSCS).';
      errorEl.classList.remove('is-hidden');
      return;
    }

    errorEl.classList.add('is-hidden');

    const goalsCopy = [...state.coachGoalsSelection];
    const newCoach = {
      id: `coach-${Date.now()}`,
      name,
      credentials,
      specialty:
        specialtyTitle || `${goalsCopy.map((g) => GOAL_DATA[g].label).join(' & ')} Coaching`,
      goalSpecialties: goalsCopy,
      bio:
        bio ||
        `Independent qualified coach (${Math.max(
          1,
          Math.min(40, experienceYears)
        )} yrs exp) available for remote ${goalsCopy
          .map((g) => GOAL_DATA[g].label.toLowerCase())
          .join(' and ')} trainee assignments.`,
      availableSlots: maxSlots,
      maxSlots,
      isOnline: true,
    };

    state.coachPool = [newCoach, ...state.coachPool];
    renderCoachPool();

    document.getElementById('coach-modal-title').textContent = 'Coach Profile Added to Active Pool';
    document.getElementById('coach-receipt-heading').textContent = `You are live in the TheGymBros coach pool, ${
      name.split(' ')[0]
    }.`;
    document.getElementById('coach-receipt-copy').textContent =
      `Your credentials (${credentials}) are registered. When a trainee requests 1-on-1 coaching matching your selected goals, the system will automatically dispatch them to one of your ${maxSlots} open trainee slots.`;
    document.getElementById('coach-receipt-status').textContent = `Status: Available · ${maxSlots} / ${maxSlots} open slots`;
    document.getElementById('coach-receipt-goals').textContent = `Goal Matching: ${goalsCopy
      .map((g) => GOAL_DATA[g].label)
      .join(', ')}`;

    document.getElementById('coach-modal-form').classList.add('is-hidden');
    document.getElementById('coach-modal-receipt').classList.remove('is-hidden');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
