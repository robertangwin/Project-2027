// Generic public defaults. Personal identity (names, ages, body metrics, pets,
// business names, the weekly childcare pattern) is NOT hardcoded here; it is loaded
// from a private preset file the owner imports locally (Settings → Data → Import preset).
// Every value below is editable in the app.

export const SCHEMA_VERSION = 1;
export const APP_ID = 'project2027';

let _n = 0;
const bid = (p) => `${p}${++_n}`;
const B = (start, end, title, cat, extra = {}) => ({ id: extra.id || bid('b'), start, end, title, cat, ...extra });

export const CATEGORIES = {
  family: { label: 'Family', color: '#4fb3ff', attr: 'fatherhood' },
  health: { label: 'Health', color: '#3ddc84', attr: 'health' },
  training: { label: 'Training', color: '#ff5a36', attr: 'strength' },
  work: { label: 'Work', color: '#ffb020', attr: 'wealth' },
  study: { label: 'Study', color: '#b388ff', attr: 'knowledge' },
  household: { label: 'Household', color: '#26c6da', attr: 'environment' },
  personal: { label: 'Personal', color: '#9e9e9e', attr: 'discipline' },
  relationship: { label: 'Relationship', color: '#ff6fae', attr: 'relationship' },
  sleep: { label: 'Sleep/Recovery', color: '#5c6bc0', attr: 'health' },
  buffer: { label: 'Buffer', color: '#616161', attr: 'discipline' },
};

export const ATTRIBUTES = ['strength', 'health', 'wealth', 'knowledge', 'discipline', 'fatherhood', 'relationship', 'environment'];

// ---------- Day templates ----------
export function defaultTemplates() {
  return {
    morning: {
      name: 'Morning (all days)', blocks: [
        B('05:00', '05:05', 'Wake, toilet, optional weigh-in', 'health', { id: 'm_wake', essential: true }),
        B('05:05', '05:10', 'Water (400 mL by 05:15) + black espresso', 'health', { id: 'm_water', essential: true }),
        B('05:10', '05:30', 'Business checks: printer safety/status, queue, orders, urgent messages', 'work', { id: 'm_biz', xp: 'bizMorning', note: 'Follow manufacturer guidance. Never leave equipment running unsafely or unattended against guidance.' }),
        B('05:30', '06:00', '{cardio}', 'training', { id: 'm_cardio', xp: 'cardio', dynamic: 'cardio' }),
        B('06:00', '06:20', 'Shower, teeth, grooming, dress', 'personal', { id: 'm_shower', essential: true }),
        B('06:20', '06:35', 'Reading / learning{faith}', 'study', { id: 'm_read', xp: 'reading', dynamic: 'faith' }),
        B('06:35', '06:45', 'Review priorities, expenses, commitments', 'personal', { id: 'm_review' }),
        B('06:45', '07:00', "Household reset + prepare children's breakfast", 'household', { id: 'm_reset', essential: true }),
      ]
    },
    home: {
      name: 'Home day', bufferKey: 'home', blocks: [
        B('07:00', '08:00', "Children's breakfast, hygiene, dressing, connection", 'family', { id: 'h1' }),
        B('08:00', '08:30', 'Undistracted child-led play with Dad', 'family', { id: 'h2' }),
        B('08:30', '09:15', 'Independent/sibling play opportunity + nearby supervised chores', 'household', { id: 'h3', play: 45, supervised: true }),
        B('09:15', '09:45', 'Guided learning through play — {theme}', 'family', { id: 'h4', xp: 'learningBoys', dynamic: 'theme' }),
        B('09:45', '11:15', 'Outdoor activities, active play or family outing', 'family', { id: 'h5' }),
        B('11:15', '12:00', "Children's lunch (owner's first meal 11:45 if fasting)", 'family', { id: 'h6', meal: '11:45' }),
        B('12:00', '13:00', 'Quiet time or nap if appropriate', 'family', { id: 'h7' }),
        B('13:00', '13:45', 'Independent/sibling play + supervised household tasks', 'household', { id: 'h8', play: 45, supervised: true }),
        B('13:45', '14:15', 'Play together / turn-taking', 'family', { id: 'h9' }),
        B('14:15', '15:30', 'Flexible: errands, appointments, household, buffer', 'buffer', { id: 'h10', buffer: true }),
        B('15:30', '16:00', 'Independent/sibling play', 'household', { id: 'h11', play: 30, supervised: true }),
        B('16:00', '17:00', 'Family activities and outdoor play', 'family', { id: 'h12' }),
        B('17:00', '17:30', 'Dinner prep + household reset (kids help safely)', 'household', { id: 'h13' }),
        B('17:30', '18:00', 'Family dinner', 'family', { id: 'h14' }),
        B('18:00', '19:00', 'Bath, teeth, stories, affection, bedtime', 'family', { id: 'h15', xp: 'bedtime' }),
      ]
    },
    kindyFull: {
      name: 'Full childcare day', bufferKey: 'kindy', blocks: [
        B('07:00', '08:20', 'Breakfast, hygiene, childcare preparation', 'family', { id: 'k1' }),
        B('08:20', '09:00', 'Drop-off and return', 'family', { id: 'k2', fixed: true }),
        B('09:00', '09:30', 'Dedicated play with youngest', 'family', { id: 'k3' }),
        B('09:30', '10:00', 'Independent play (supervised)', 'household', { id: 'k4', play: 30, supervised: true }),
        B('10:00', '10:30', 'Learning activity with youngest — {theme}', 'family', { id: 'k5', xp: 'learningBoys', dynamic: 'theme' }),
        B('10:30', '11:30', 'Outdoor play or errands', 'family', { id: 'k6' }),
        B('11:30', '12:00', "Lunch (owner's meal ~11:45)", 'family', { id: 'k7', meal: '11:45' }),
        B('12:00', '13:00', 'Quiet time or nap if appropriate', 'family', { id: 'k8' }),
        B('13:00', '13:45', 'Independent play (supervised)', 'household', { id: 'k9', play: 45, supervised: true }),
        B('13:45', '14:20', 'Flexible household tasks, buffer, pickup prep', 'buffer', { id: 'k10', buffer: true }),
        B('14:20', '15:00', 'Pickup and return', 'family', { id: 'k11', fixed: true }),
        B('15:00', '15:30', 'Reconnect, snack, talk about the day', 'family', { id: 'k12' }),
        B('15:30', '16:00', 'Independent/sibling play', 'household', { id: 'k13', play: 30, supervised: true }),
        B('16:00', '17:00', 'Family play and outdoor activity', 'family', { id: 'k14' }),
        B('17:00', '17:30', 'Dinner prep + household reset', 'household', { id: 'k15' }),
        B('17:30', '18:00', 'Family dinner', 'family', { id: 'k16' }),
        B('18:00', '19:00', 'Bath, teeth, stories, affection, bedtime', 'family', { id: 'k17', xp: 'bedtime' }),
      ]
    },
    kindyShort: {
      name: 'Short childcare day', bufferKey: 'kindy', blocks: [
        B('07:00', '08:20', 'Breakfast, hygiene, childcare preparation', 'family', { id: 's1' }),
        B('08:20', '09:00', 'Drop-off and return', 'family', { id: 's2', fixed: true }),
        B('09:00', '09:30', 'Dedicated play with youngest', 'family', { id: 's3' }),
        B('09:30', '10:00', 'Independent play (supervised)', 'household', { id: 's4', play: 30, supervised: true }),
        B('10:00', '10:30', 'Learning activity with youngest — {theme}', 'family', { id: 's5', xp: 'learningBoys', dynamic: 'theme' }),
        B('10:30', '11:20', 'Outdoor activity or errands', 'family', { id: 's6' }),
        B('11:20', '12:00', 'Pickup and return', 'family', { id: 's7', fixed: true }),
        B('12:00', '12:30', "Lunch together (owner's first meal 12:00)", 'family', { id: 's8', meal: '12:00' }),
        B('12:30', '13:30', 'Quiet time or nap if appropriate', 'family', { id: 's9' }),
        B('13:30', '14:15', 'Independent/sibling play', 'household', { id: 's10', play: 45, supervised: true }),
        B('14:15', '15:00', 'Play together / family play', 'family', { id: 's11' }),
        B('15:00', '15:45', 'Independent/sibling play', 'household', { id: 's12', play: 45, supervised: true }),
        B('15:45', '17:00', 'Outdoor and family activity', 'family', { id: 's13' }),
        B('17:00', '17:30', 'Dinner prep + household reset', 'household', { id: 's14' }),
        B('17:30', '18:00', 'Family dinner', 'family', { id: 's15' }),
        B('18:00', '19:00', 'Bath, teeth, stories, affection, bedtime', 'family', { id: 's16', xp: 'bedtime' }),
      ]
    },
  };
}

export const MISSION_TYPES = {
  study: { label: 'Study', cat: 'study', xp: 'studyMission' },
  cars: { label: 'Cars', cat: 'work', xp: 'incomeMission' },
  spe3dy: { label: 'Business', cat: 'work', xp: 'incomeMission' },
  personal: { label: 'Personal projects', cat: 'personal', xp: 'personalTime' },
  gaming: { label: 'Gaming (protected)', cat: 'personal', xp: 'personalTime', protected: true },
  date: { label: 'Movie / date night (protected)', cat: 'relationship', xp: 'dateNight', protected: true },
  recovery: { label: 'Recovery / personal time', cat: 'sleep', xp: 'personalTime' },
  prep: { label: "Next day's preparation", cat: 'personal', xp: null },
};

export function defaultEvening() {
  return {
    mon: { strength: 'upperA', priorities: ['study', 'cars', 'personal'] },
    tue: { strength: 'lowerA', priorities: ['cars', 'spe3dy', 'personal'] },
    wed: { strength: null, priorities: ['cars', 'study', 'personal'] },
    thu: { strength: 'upperB', priorities: ['spe3dy', 'cars', 'personal'] },
    fri: { strength: null, priorities: ['cars', 'spe3dy', 'personal'] },
    sat: { strength: 'lowerB', priorities: ['gaming', 'cars', 'personal'] },
    sun: { strength: null, priorities: ['date'] },
  };
}

export const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export function defaultCardio() {
  return {
    mon: { type: 'Brisk walk', min: 30, moderate: true },
    tue: { type: 'Mobility', min: 15, moderate: false },
    wed: { type: 'Cardio', min: 30, moderate: true },
    thu: { type: 'Brisk walk', min: 30, moderate: true },
    fri: { type: 'Cardio', min: 30, moderate: true },
    sat: { type: 'Mobility', min: 15, moderate: false },
    sun: { type: 'Family walk / recovery', min: 30, moderate: true },
  };
}

export const THEMES = ['Numbers · count · sort', 'Language · stories · sounds', 'Science · sink/float · plants', 'Creativity · music · drawing', 'Practical skills · safe gardening & cooking', 'Adventure · physical play', 'Family · values · gratitude'];

// ---------- Training ----------
export function defaultWorkouts() {
  // Short dumbbell rotation (~15 min): 2 sets of each exercise to failure, good form, stop when form breaks.
  const F = (id, name, opts = {}) => ({ id, name, sets: opts.sets || 2, repMin: null, repMax: null, toFailure: true, unit: opts.unit || 'reps', rest: opts.rest || 45, alt: opts.alt || '', each: !!opts.each, requires: null });
  return {
    chestTri: { name: 'Chest & triceps', simple: true, exercises: [
      F('ct1', 'Push-ups', { alt: 'Knee push-ups' }),
      F('ct2', 'Dumbbell floor press'),
      F('ct3', 'Dumbbell flyes (on the floor)'),
      F('ct4', 'Overhead triceps extension (one dumbbell, both hands)'),
      F('ct5', 'Triceps kickbacks', { each: true }),
    ] },
    backBi: { name: 'Back & biceps', simple: true, exercises: [
      F('bb1', 'One-arm dumbbell row', { each: true }),
      F('bb2', 'Bent-over dumbbell row'),
      F('bb3', 'Reverse flyes'),
      F('bb4', 'Bicep curls'),
      F('bb5', 'Hammer curls'),
    ] },
    legs: { name: 'Legs', simple: true, exercises: [
      F('lg1', 'Goblet squats'),
      F('lg2', 'Dumbbell Romanian deadlifts'),
      F('lg3', 'Reverse lunges', { each: true }),
      F('lg4', 'Glute bridges'),
      F('lg5', 'Calf raises'),
    ] },
    core: { name: 'Core', simple: true, exercises: [
      F('co1', 'Plank', { unit: 'sec' }),
      F('co2', 'Dead bugs'),
      F('co3', 'Leg raises'),
      F('co4', 'Bicycle crunches'),
      F('co5', 'Russian twists'),
    ] },
  };
}

/** Default order of the workout rotation: one a day, each muscle group gets 3 days off. */
export const DEFAULT_ROTATION = ['chestTri', 'backBi', 'legs', 'core'];
export const OLD_DEFAULT_WORKOUTS = ['upperA', 'lowerA', 'upperB', 'lowerB'];

/** What counts toward the day's 100%. Everything else is bonus. */
export function defaultCoreGoals() {
  return [
    { key: 'water', enabled: true },
    { key: 'workout', enabled: true },
    { key: 'morning', enabled: true },
    { key: 'evening', enabled: true },
    { key: 'bedtime', enabled: true },
  ];
}

export function defaultEquipment() {
  return [
    { name: 'Dumbbells', available: true, loads: '', increment: null, notes: 'Enter available weights' },
    { name: 'Lat pulldown', available: null, loads: '', increment: null, notes: 'Multi-gym capability unknown' },
    { name: 'Cable / pushdown', available: null, loads: '', increment: null, notes: '' },
    { name: 'Chest press', available: null, loads: '', increment: null, notes: '' },
    { name: 'Leg extension', available: null, loads: '', increment: null, notes: '' },
    { name: 'Bench / stable support', available: null, loads: '', increment: null, notes: '' },
  ];
}

// ---------- XP ----------
export function defaultXpRules() {
  return {
    strength: { label: 'Strength session', xp: 100, attr: 'strength' },
    cardio: { label: 'Cardio / mobility', xp: 50, attr: 'health' },
    hydration: { label: 'Hydration target', xp: 30, attr: 'health' },
    nutrition: { label: 'Nutrition (protein) target', xp: 50, attr: 'health' },
    studyMission: { label: 'Study session', xp: 100, attr: 'knowledge' },
    reading: { label: 'Reading / learning', xp: 30, attr: 'knowledge' },
    incomeMission: { label: 'Income mission', xp: 100, attr: 'wealth' },
    carSale: { label: 'Profitable car sale', xp: 300, attr: 'wealth' },
    morning: { label: 'Morning routine complete', xp: 75, attr: 'discipline' },
    household: { label: 'Household mission', xp: 50, attr: 'environment' },
    chore: { label: 'Household task', xp: 10, attr: 'environment' },
    learningBoys: { label: 'Learning with the boys', xp: 50, attr: 'fatherhood' },
    dateNight: { label: 'Date night', xp: 100, attr: 'relationship' },
    bedtime: { label: 'Bedtime routine', xp: 50, attr: 'fatherhood' },
    personalTime: { label: 'Scheduled recovery / personal time', xp: 50, attr: 'health' },
    bizMorning: { label: 'Business morning operations', xp: 50, attr: 'wealth' },
    familyActivity: { label: 'Family activity logged', xp: 20, attr: 'fatherhood' },
    connection: { label: 'Daily connection', xp: 20, attr: 'relationship' },
    sleep: { label: 'Sleep target met', xp: 30, attr: 'health' },
    habit: { label: 'Habit replacement kept', xp: 10, attr: 'discipline' },
    review: { label: 'Review completed', xp: 50, attr: 'discipline' },
    block: { label: 'Planned block', xp: 0, attr: 'discipline' },
  };
}

export const RANKS = [
  [1, 'Recruit'], [5, 'Private'], [10, 'Corporal'], [20, 'Sergeant'], [30, 'Lieutenant'],
  [40, 'Captain'], [50, 'Major'], [60, 'Colonel'], [75, 'Commander'], [100, 'General'],
];

export function defaultAchievements() {
  return [
    { id: 'early_bird', name: 'Early Bird', desc: '30 scheduled mornings completed', metric: 'xp:morning', threshold: 30, icon: '🌅' },
    { id: 'iron_discipline', name: 'Iron Discipline', desc: '100 strength sessions', metric: 'xp:strength', threshold: 100, icon: '🏋️' },
    { id: 'well_hydrated', name: 'Well Hydrated', desc: '30 planned fluid target days', metric: 'xp:hydration', threshold: 30, icon: '💧' },
    { id: 'debt_destroyer', name: 'Debt Destroyer', desc: 'One tracked debt fully paid', metric: 'debtsPaid', threshold: 1, icon: '⚔️' },
    { id: 'master_mechanic', name: 'Master Mechanic', desc: '10 realised profitable cars', metric: 'profitableCars', threshold: 10, icon: '🔧' },
    { id: 'industrialist', name: 'Industrialist', desc: 'User-set business profit goal achieved', metric: 'bizGoal', threshold: 1, icon: '🏭' },
    { id: 'memory_maker', name: 'Memory Maker', desc: '50 family outings/adventures logged', metric: 'adventures', threshold: 50, icon: '🗺️' },
    { id: 'unbreakable_bond', name: 'Unbreakable Bond', desc: '12 planned dates completed (participation milestone)', metric: 'xp:dateNight', threshold: 12, icon: '❤️' },
    { id: 'scholar', name: 'Scholar', desc: 'Degree completion entered', metric: 'degree', threshold: 1, icon: '🎓' },
    { id: 'full_campaign', name: 'Full Campaign', desc: 'One-year review completed', metric: 'annualReview', threshold: 1, icon: '🎖️' },
    { id: 'first_blood', name: 'First Mission', desc: 'First day with all core goals done', metric: 'perfectDays', threshold: 1, icon: '🎯' },
  ];
}

// ---------- Household seed library ----------
export function defaultHouseholdTasks() {
  const T = (title, freqType, extra = {}) => ({ id: bid('ht'), title, area: 'household', cat: 'household', freq: { type: freqType, ...(extra.freq || {}) }, priority: extra.priority || 3, effortMin: extra.effortMin ?? 15, waitMin: extra.waitMin || 0, owner: extra.owner || 'mine', active: extra.active ?? false, xpRule: 'chore', carry: 'inherit', notes: extra.notes || '', safety: extra.safety || '', preset: extra.preset || 'current', group: freqType });
  const W = (d) => ({ freq: { days: [d] } });
  return [
    // Daily
    T('Unstack dishwasher', 'daily', { effortMin: 10, active: true }),
    T('Stack / run dishwasher as needed', 'daily', { effortMin: 10, active: true }),
    T('Clean stove, table and benches', 'daily', { effortMin: 10, active: true }),
    T('Rubbish check', 'daily', { effortMin: 5, active: true }),
    T('Tidy toys and living area', 'daily', { effortMin: 10, active: true }),
    T('Make beds', 'daily', { effortMin: 5, active: true }),
    T('Laundry as needed', 'daily', { effortMin: 15, waitMin: 90, active: true }),
    T('Pet food/water and welfare checks', 'daily', { effortMin: 10, active: true, notes: 'Follow species-specific care needs per pet profile.' }),
    T('Evening reset', 'daily', { effortMin: 15, active: true }),
    T('Meal plan check', 'daily', { effortMin: 5, active: true }),
    // Weekly focus areas
    T('Focus: bedrooms, bedding, laundry', 'weekly', { ...W(0), effortMin: 45, priority: 3, active: true, xp: 'household' }),
    T('Focus: bathroom and toilet', 'weekly', { ...W(1), effortMin: 40, active: true }),
    T('Focus: kitchen, fridge, pantry', 'weekly', { ...W(2), effortMin: 40, active: true }),
    T('Focus: workspace and garage', 'weekly', { ...W(3), effortMin: 40, active: true }),
    T('Focus: floors and dusting', 'weekly', { ...W(4), effortMin: 45, active: true }),
    T('Focus: lawn, garden, outdoors', 'weekly', { ...W(5), effortMin: 60, active: true }),
    T('Focus: groceries, meal prep, weekly planning', 'weekly', { ...W(6), effortMin: 90, active: true }),
    T('Mop hard floors', 'weekly', { ...W(4), effortMin: 30 }),
    T('Vacuum / sweep', 'weekly', { ...W(4), effortMin: 30 }),
    T('Wash bedding and towels', 'weekly', { ...W(0), effortMin: 20, waitMin: 120 }),
    T('Clean toilets, sinks, showers', 'weekly', { ...W(1), effortMin: 40 }),
    T('Mow / weed (seasonal)', 'weekly', { ...W(5), effortMin: 60, safety: 'Children supervised away from mower.' }),
    T('Put kerbside bins out', 'weekly', { effortMin: 5, notes: 'Set your actual collection day.' }),
    T('Pet enclosure maintenance / bathing as appropriate', 'weekly', { effortMin: 30 }),
    T('Freezer meal prep', 'weekly', { ...W(6), effortMin: 90 }),
    T('Workspace reset', 'weekly', { ...W(3), effortMin: 20 }),
    T('Plan family outing', 'weekly', { ...W(6), effortMin: 10, active: true }),
    T('Personal grooming and nail care', 'weekly', { ...W(6), effortMin: 15, active: true, area: 'personal' }),
    // Fortnightly
    T('Household budget reconciliation', 'fortnightly', { effortMin: 30, active: true, notes: 'Linked to Finance.' }),
    T('Stocktake household essentials', 'fortnightly', { effortMin: 15 }),
    T('Selected deeper cleaning', 'fortnightly', { effortMin: 45 }),
    // Monthly
    T('Wash rubbish bins as needed', 'monthly', { effortMin: 20 }),
    T('Organise pantry', 'monthly', { effortMin: 30 }),
    T('Deep-clean fridge', 'monthly', { effortMin: 40 }),
    T('Clean oven as needed', 'monthly', { effortMin: 45 }),
    T('Dishwasher filter / cleaning cycle', 'monthly', { effortMin: 10, active: true }),
    T('Washing machine cleaning cycle', 'monthly', { effortMin: 10 }),
    T('Clean ceiling fans', 'monthly', { effortMin: 20, safety: 'Stable ladder; children clear.' }),
    T('Clean windows', 'monthly', { effortMin: 45 }),
    T("Check vehicles' fluids and tyres (safely)", 'monthly', { effortMin: 20, active: true }),
    T('Printer maintenance per manufacturer', 'monthly', { effortMin: 30, active: true }),
    T('Subscription review', 'monthly', { effortMin: 15, active: true }),
    T('Declutter one area', 'monthly', { effortMin: 30 }),
    T('Aquarium / filter maintenance (per actual care needs)', 'monthly', { effortMin: 30, notes: 'Adjust frequency to actual husbandry requirements.' }),
    // Quarterly
    T('Decluttering round', 'quarterly', { effortMin: 60 }),
    T('Emergency supplies review', 'quarterly', { effortMin: 20, active: true }),
    T('Air conditioner filter check (per manual)', 'quarterly', { effortMin: 20 }),
    T('Business and household financial review', 'quarterly', { effortMin: 60, active: true }),
    T('Relationship check-in', 'quarterly', { effortMin: 30, active: true, area: 'relationship', cat: 'relationship' }),
    // Six-monthly
    T('Smoke alarm checks (local requirements / manufacturer)', 'sixMonthly', { effortMin: 15, active: true }),
    T('Home safety and emergency contacts review', 'sixMonthly', { effortMin: 20, active: true }),
    T("Children's clothing / equipment review", 'sixMonthly', { effortMin: 30, active: true }),
    T('Inspect home maintenance backlog', 'sixMonthly', { effortMin: 30 }),
    // Yearly
    T('Move appliances and clean behind (safely)', 'yearly', { effortMin: 60 }),
    T('Wash curtains / clean blinds', 'yearly', { effortMin: 60 }),
    T('Deep clean pantry, cupboards, wardrobes', 'yearly', { effortMin: 120 }),
    T('Prune trees (if seasonal and safe)', 'yearly', { effortMin: 90 }),
    T('Insurance / registration renewals', 'yearly', { effortMin: 30, active: true }),
    T('Vehicle servicing (per intervals)', 'yearly', { effortMin: 30 }),
    T('Tax tasks', 'yearly', { effortMin: 120, active: true }),
    T('Preventative health appointments', 'yearly', { effortMin: 30, active: true, area: 'health', cat: 'health' }),
    T('Will / beneficiary / emergency document review', 'yearly', { effortMin: 60 }),
    T('Annual goals and family holiday planning', 'yearly', { effortMin: 60, active: true }),
    // Partner-working preset additions (inactive until preset enabled)
    T('Extra: weekday school/kindy lunch prep', 'daily', { effortMin: 15, preset: 'partnerWorking' }),
    T('Extra: second laundry cycle', 'weekly', { ...W(3), effortMin: 30, waitMin: 90, preset: 'partnerWorking' }),
    T('Extra: midweek grocery top-up', 'weekly', { ...W(2), effortMin: 45, preset: 'partnerWorking' }),
  ];
}

export function defaultSuggestions() {
  const S = (theme, title, minutes, materials, how, adapt = '') => ({ id: bid('sg'), theme, title, minutes, materials, how, adapt });
  return [
    S(0, 'Sort the toy box', 15, 'Toys, 3 baskets', 'Sort by colour, then by size. Count each pile together.', 'Younger: two colours only.'),
    S(0, 'Number hunt', 20, 'Paper numbers 1–10, tape', 'Hide numbers around the room; find and put in order.', ''),
    S(0, 'Pasta counting', 15, 'Large pasta, cups', 'Count pasta into cups labelled with dots. Use large pieces only — supervise for choking.', ''),
    S(1, 'Story stones', 20, 'Pictures or toys in a bag', 'Pull an item, add a sentence to a shared story.', ''),
    S(1, 'Sound walk', 20, 'None', 'Walk the yard; name every sound you hear. Copy the sounds.', ''),
    S(1, 'Library-book acting', 15, 'Favourite picture book', 'Act out the story with actions and voices.', ''),
    S(2, 'Sink or float', 20, 'Tub of water, safe household items', 'Guess, test, sort into sink/float piles. Supervise water at all times.', ''),
    S(2, 'Plant a seed', 20, 'Pot, soil, bean seeds', 'Plant together, water, and check daily.', ''),
    S(2, 'Shadow tracing', 15, 'Chalk, sunny day', 'Trace shadows of toys; check again an hour later.', ''),
    S(3, 'Kitchen band', 15, 'Pots, wooden spoons', 'Play loud/soft, fast/slow; march to the beat.', ''),
    S(3, 'Big paper drawing', 20, 'Butcher paper, crayons', 'Trace each other, then draw clothes and faces.', ''),
    S(4, 'Wash the vegetables', 15, 'Vegetables, bowl, brush', 'Scrub veg for dinner; talk about colours and names.', 'No knives for children.'),
    S(4, 'Water the garden', 15, 'Small watering cans', 'Water plants and count snails/bugs (look only).', ''),
    S(4, 'Pair the socks', 10, 'Clean laundry', 'Match socks, sort by family member.', ''),
    S(5, 'Obstacle course', 30, 'Cushions, chairs, hoops', 'Build a course: crawl, jump, balance. Time each run.', ''),
    S(5, 'Nature treasure hunt', 30, 'Bag, list of items', 'Find a leaf, stick, smooth rock, flower…', ''),
    S(6, 'Gratitude circle', 10, 'None', 'At dinner, everyone names one good thing today.', ''),
    S(6, 'Help-a-family-member job', 15, 'None', 'Pick one kind job for Mum or a sibling.', ''),
  ];
}

export function defaultHabits() {
  const H = (from, to) => ({ id: bid('hb'), from, to, active: true });
  return [
    H('Sugary coffee', 'Prepared black espresso (if tolerated)'),
    H('Soft drinks', 'Water / unsweetened option'),
    H('Impulse spending', '24-hour consideration rule'),
    H('Scrolling', 'Intentional phone use'),
    H('Procrastination', 'Start the scheduled action'),
    H('Staying up late', 'Protect sleep — lights out on time'),
    H('Random snacking', 'Planned meals'),
    H('Unfinished projects', 'Review inbox / backlog'),
    H('Excessive gaming', 'Scheduled enjoyment'),
    H('Work without direction', 'Define session outcome first'),
  ];
}

export function defaultGoals() {
  const G = (title, category) => ({ id: bid('g'), title, category, metric: '', unit: '', baseline: null, current: null, target: null, deadline: '2027-12-31', milestones: [], actions: '', status: 'active', reviewFreq: 'monthly', horizon: '1y' });
  return [
    G('Body recomposition: stronger, leaner waist', 'health'),
    G('Be present and consistent with the boys', 'family'),
    G('Grow the print business', 'business'),
    G('Progress university study', 'study'),
    G('Build financial reserve', 'finance'),
    G('Home in good order', 'home'),
    G('Enjoy protected downtime', 'enjoyment'),
  ];
}

export function defaultSettings() {
  return {
    schemaVersion: SCHEMA_VERSION,
    tz: 'Australia/Adelaide',
    campaignName: 'PROJECT 2027',
    tagline: 'MAKE EVERY FUCKING DAY COUNT.',
    taglineClean: 'MAKE EVERY DAY COUNT.',
    campaignStart: '2027-01-01',
    countTrainingXp: false,
    migrations: [],
    firstUseDate: null,
    firstUseTs: null,
    presetLoaded: null,
    ownerName: '',
    profile: { ageAtStart: null, heightCm: null, startWeightKg: null, waistCm: null, targetWeightKg: null, sex: null, fitnessGoal: 'Body recomposition: stronger, broader, leaner waist', trainingBackground: 'Occasional training', children: [], partnerName: '' },
    sleep: { wake: '05:00', bed: '21:30', targetMinH: 7, targetMaxH: 9, idealH: 8 },
    childrenWake: '07:00', childrenBed: '19:00',
    week: { mon: 'home', tue: 'home', wed: 'home', thu: 'home', fri: 'home', sat: 'home', sun: 'home' },
    templates: defaultTemplates(),
    evening: defaultEvening(),
    cardio: defaultCardio(),
    workoutTemplates: defaultWorkouts(),
    training: { rotation: [...DEFAULT_ROTATION], minutes: 15 },
    coreGoals: defaultCoreGoals(),
    themes: [...THEMES],
    labels: { business: 'Print business', printers: [] },
    targets: { kcal: 2300, protein: 170, carbs: 247, fat: 70, fibre: 30, fruit: 2, veg: 6, fluidMl: 2600, steps: 10000, strengthPerWeek: 4, cardioMinPerWeek: 150, fastHours: 16 },
    hydrationMilestones: [['05:15', 400], ['07:00', 900], ['10:00', 1200], ['12:30', 1600], ['15:30', 2000], ['19:00', 2600]],
    fluidOverrides: {},
    fasting: { enabled: true, plannedStart: '19:45', plannedEnd: '11:45', fridayFirstMeal: '12:00' },
    meals: [
      { time: '11:45', label: 'First meal', protein: 50 },
      { time: '14:30', label: 'Meal 2', protein: 45 },
      { time: '17:30', label: 'Family dinner', protein: 40 },
      { time: '19:45', label: 'Post-workout shake (training nights)', protein: 35, trainingOnly: true },
    ],
    buffers: { home: 60, kindy: 30, transitionMin: 5 },
    carryPolicy: 'rollForward',
    commander: { mode: 'military', profanity: true, speech: false, voiceURI: '', sound: true, rate: 1 },
    notifications: { enabled: false, neutral: true, blockStart: true, hydration: true },
    theme: 'dark', viewMode: 'simple', reducedMotion: false,
    xpRules: defaultXpRules(), levelXp: 1000,
    modules: { nutrition: true, body: true, fasting: true, alcohol: false, photos: true, bmi: true },
    faith: { enabled: false, label: 'prayer / reflection' },
    availability: { study: 'unknown', cars: 'unknown', spe3dy: 'unknown' },
    householdPreset: 'current',
    fortnightAnchor: '2026-12-11',
    backup: { lastAt: null, reminderDays: 7 },
    finance: { tariffCentsPerKwh: null, spe3dyProfitGoalCents: null, emergencyTargetCents: null, impulseHours: 24 },
    degreeComplete: false,
    alcohol: { baselinePerWeek: null, goalPerWeek: null },
    reviewDates: [
      { date: '2027-01-10', label: 'First review' },
      { date: '2027-01-31', label: '30-day review (30 elapsed days)' },
      { date: '2027-04-11', label: '100-day review (100 elapsed days)' },
      { date: '2027-12-31', label: 'Final 2027 review' },
      { date: '2028-01-01', label: 'Campaign anniversary' },
    ],
    demo: false,
  };
}

/** Collections (IndexedDB object stores). Add new names here and bump SCHEMA_VERSION. */
export const COLLECTIONS = [
  'occurrences', 'taskTemplates', 'dayOverrides', 'inbox', 'sessions', 'calendarEvents',
  'fluids', 'foods', 'recipes', 'foodEntries', 'fasts', 'sleep', 'body', 'activity', 'equipment', 'workouts', 'habits', 'habitLogs', 'alcohol',
  'familyActivities', 'suggestions', 'relationship', 'pets',
  'accounts', 'transactions', 'budgets', 'bills', 'debts', 'savingsGoals',
  'vehicles', 'vehicleExpenses', 'vehicleJobs',
  'printers', 'products', 'orders', 'printJobs', 'bizExpenses',
  'subjects', 'assessments', 'projects',
  'goals', 'reviews', 'xpEvents', 'achievementDefs', 'achievementAwards', 'rewards', 'attachments', 'meta',
];

export function seedCollections() {
  return {
    taskTemplates: defaultHouseholdTasks(),
    suggestions: defaultSuggestions(),
    habits: defaultHabits(),
    equipment: defaultEquipment().map((e, i) => ({ id: 'eq' + (i + 1), ...e })),
    achievementDefs: defaultAchievements(),
    goals: defaultGoals(),
    foods: [],
    recipes: [
      { id: 'rc_chicken', name: 'Chicken, broccoli & potato (freezer meal)', ingredients: [], yieldServings: null, notes: 'Macros unknown until ingredients are entered.', frozenStock: 0 },
      { id: 'rc_beef', name: 'Beef mince & roasted potato (freezer meal)', ingredients: [], yieldServings: null, notes: 'Macros unknown until ingredients are entered.', frozenStock: 0 },
    ],
    accounts: [
      { id: 'ac_house', name: 'Household essentials', bucket: 'household', openingCents: null },
      { id: 'ac_reserve', name: 'Emergency reserve', bucket: 'reserve', openingCents: null },
      { id: 'ac_cars', name: 'Car flipping', bucket: 'cars', openingCents: null },
      { id: 'ac_biz', name: 'Print business', bucket: 'spe3dy', openingCents: null },
      { id: 'ac_personal', name: 'Personal / discretionary', bucket: 'personal', openingCents: null },
    ],
  };
}
