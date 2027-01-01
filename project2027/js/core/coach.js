// The Commander: deterministic, offline, rule-based message templates. Not AI.
// Each line has a profane and a clean form. Safety contexts always override intensity.
// Never insults identity, humiliates, threatens, or encourages dangerous behaviour.

const L = (p, c = null) => ({ p, c: c ?? p });

export const LINES = {
  military: {
    morning: [L("05:00. Feet on the floor. The day doesn't care how you feel.", "05:00. Feet on the floor. Let's move."), L('Water, espresso, checks. Run the drill.'), L("Nobody's coming to do it for you. Get fucking moving.", "Nobody's coming to do it for you. Get moving.")],
    procrastinating: [L("You've spent enough time thinking about doing it. Start the fucking job.", "You've spent enough time thinking about it. Start the job."), L('Five minutes. Start the timer. Momentum does the rest.'), L('Stop planning the war and fight it.')],
    hydration: [L("Your water bottle isn't a decoration. Drink some water."), L('Hydration check. Drink to thirst, stay on the cue.')],
    family: [L("Put the fucking phone down. Your boys won't be this age forever.", "Put the phone down. Your boys won't be this age forever."), L('Eyes up. This block belongs to them.'), L('Be present. That is the mission right now.')],
    budget: [L('Is this worth the hours you worked to pay for it?'), L('Sleep on it. Purchases survive 24 hours; impulses don’t.')],
    gaming: [L("You've earned your scheduled downtime. Enjoy it."), L('Protected time. Switch off properly — no guilt.')],
    bedtime: [L("Shut it down. Tomorrow depends on tonight's recovery."), L('Screens off. Lights out is an order, not a suggestion.')],
    missed: [L('Identify what went wrong. Reschedule it. Move forward.'), L("Missed it. No drama. Fix the plan and execute the next block.")],
    illness: [L('Recovery is the assignment. Do not train through an injury.'), L('Rest properly. Pushing through sickness is not discipline.')],
    dayComplete: [L('100%. Mission accomplished. Anything else is a fucking bonus.', '100%. Mission accomplished. Anything else is a bonus.'), L('Core goals done. Stand down and recover.')],
    workout: [L('Fifteen minutes. Every set to failure, clean form. Move.', 'Fifteen minutes. Every set to failure, clean form.'), L('Form first. The weight follows. Get to fucking work.', 'Form first. The weight follows. Get to work.')],
    mission: [L('Define the outcome. Start the clock. Finish the job.'), L('One clear objective tonight. Execute it and log it.')],
    date: [L('Date night is protected. Phone away. Be there.'), L('This is non-negotiable time. Show up for her.')],
    review: [L('Debrief. One win, one adjustment. Then plan tomorrow.'), L('Look at the numbers honestly. Adjust, don’t judge.')],
    overdue: [L("You've got overdue items. Pick one and kill it.", "You've got overdue items. Pick one and finish it."), L('Overdue list is growing. Reschedule or execute — no limbo.')],
    earlyWake: [L('Kids are up early. Shortened morning — essentials only. Adapt and carry on.')],
    fasting: [L('Fast is a tool, not a test. Eat if you need to.'), L('No extra credit for going longer. Eat on plan.')],
    idle: [L('Next block is set. Know it, prepare for it.'), L('Stay ahead of the clock.')],
    planChange: [L('Plan changed for a legit reason. That is compliance, not failure.')],
  },
  standard: {
    morning: [L('Good morning. Start with water and your first check-in.')],
    procrastinating: [L('Try starting with just five minutes on the next task.')],
    hydration: [L('Time for some water.')],
    family: [L('Family time — a good moment to put the phone away.')],
    budget: [L('Worth a pause: is this purchase worth the hours behind it?')],
    gaming: [L('Enjoy your scheduled downtime.')],
    bedtime: [L('Time to wind down. Good sleep sets up tomorrow.')],
    missed: [L("Something slipped — that's okay. Reschedule and keep going.")],
    illness: [L('Rest and recover. Skip training while unwell.')],
    dayComplete: [L('Great work today. Time to rest.')],
    workout: [L('Warm up and focus on good form.')],
    mission: [L('Set a clear goal for this session.')],
    date: [L('Enjoy your evening together.')],
    review: [L('Take a moment to review how things went.')],
    overdue: [L('You have some overdue items to reschedule or complete.')],
    earlyWake: [L('Early start today — keep the morning to essentials.')],
    fasting: [L('Eat when you need to — no pressure to extend.')],
    idle: [L('Your next block is coming up.')],
    planChange: [L('Plan adjusted — that counts as staying on track.')],
  },
};

const NEUTRAL = {
  block: (t) => `Next: ${t}`, hydration: () => 'Hydration reminder', bedtime: () => 'Wind-down time', fasting: () => 'Fasting timer update', timer: () => 'Timer finished', generic: () => 'Reminder',
};
export function neutralText(kind, arg) { return (NEUTRAL[kind] || NEUTRAL.generic)(arg); }

function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

/** Pick the context for current state. Safety first. */
export function contextFor(state) {
  if (state.illness) return 'illness';
  if (state.earlyWake && state.section === 'morning') return 'earlyWake';
  if (state.dayComplete) return 'dayComplete';
  if (state.current?.cat === 'sleep' || state.nowMin >= state.bedMin - 30) return 'bedtime';
  if (state.current?.mission === 'date') return 'date';
  if (state.current?.mission === 'gaming') return 'gaming';
  if (state.current?.workout) return 'workout';
  if (state.current?.mission) return 'mission';
  if (state.current?.review) return 'review';
  if (state.hydrationBehind > 300) return 'hydration';
  if (state.current?.cat === 'family') return 'family';
  if (state.overdue > 0) return 'overdue';
  if (state.idleMin > 20) return 'procrastinating';
  if (state.section === 'morning') return 'morning';
  return 'idle';
}

export function message(context, cfg = {}, seed = '') {
  if (cfg.mode === 'off') return null;
  const set = LINES[cfg.mode === 'standard' ? 'standard' : 'military'];
  const arr = set[context] || set.idle;
  const line = arr[hash(seed + context) % arr.length];
  return cfg.profanity && cfg.mode !== 'standard' ? line.p : line.c;
}

export function speak(text, cfg) {
  if (!cfg?.speech || !text || !globalThis.speechSynthesis) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = speechSynthesis.getVoices().find((v) => v.voiceURI === cfg.voiceURI);
    if (v) u.voice = v;
    u.rate = cfg.rate || 1;
    speechSynthesis.speak(u);
  } catch { /* speech unavailable */ }
}
