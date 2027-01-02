// Animated stick-figure demos for the workout exercises. Drawn locally (no downloads, works offline).
// Side view, figure faces right, ground at y = 0, units ≈ percent of standing height.
// A pose gives the hip, torso angle, and where the hands and feet are; elbows and knees are solved (two-bone IK).

const L = { torso: 30, upper: 15, fore: 14, thigh: 21, shin: 20, head: 5.5, neck: 8.5 };
const rad = (d) => (d * Math.PI) / 180;

function ik(root, target, a, b, pole) {
  const dx = target[0] - root[0], dy = target[1] - root[1];
  const d = Math.max(Math.abs(a - b) + 0.01, Math.min(a + b - 0.01, Math.hypot(dx, dy)));
  const base = Math.atan2(dy, dx);
  const off = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const j1 = [root[0] + a * Math.cos(base + off), root[1] + a * Math.sin(base + off)];
  const j2 = [root[0] + a * Math.cos(base - off), root[1] + a * Math.sin(base - off)];
  const dist = (p) => (p[0] - pole[0]) ** 2 + (p[1] - pole[1]) ** 2;
  const joint = dist(j1) <= dist(j2) ? j1 : j2; // the elbow/knee goes towards the pole point
  const end = [root[0] + d * Math.cos(base), root[1] + d * Math.sin(base)];
  return [joint, end];
}

// A pose: hip, torso angle (deg, 90 = upright, 0 = lying with head to the right), hands/feet targets,
// elbow/knee "pole" points (the joint bends towards them), toe = foot direction vector.
const STAND = { hip: [50, 42], torso: 90, hands: [[51, 44], [51, 44]], feet: [[50, 1.5], [50, 1.5]], elbow: [[35, 55], [35, 55]], knee: [[95, 30], [95, 30]], toe: [[6, -1.5], [6, -1.5]] };
const P = (o) => {
  const two = (v) => (v && typeof v[0] === 'number' ? [v, v] : v);
  const q = { ...STAND, ...o };
  for (const k of ['hands', 'feet', 'elbow', 'knee', 'toe']) q[k] = two(q[k]);
  return q;
};
const LIE = { hip: [40, 5.5], torso: 0, feet: [22, 1.5], knee: [30, 45], toe: [-6, -1.5] };

// Each move: frames [A, B] (looped A→B→A), db = dumbbell drawing ('end' = seen end-on, 'bar' = seen from the side),
// shared = one dumbbell in both hands, cue = one-line how-to.
export const MOVES = {
  pushup: {
    cue: 'Hands under shoulders, body in one straight line from head to heels. Lower your chest to just above the floor, then push back up.',
    frames: [
      P({ hip: [52, 19], torso: 24, hands: [80, 1.5], elbow: [60, 45], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
      P({ hip: [54, 10], torso: 8, hands: [80, 1.5], elbow: [60, 45], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
    ],
  },
  floorPress: {
    db: 'end',
    cue: 'Lie on your back, knees bent, feet flat. Elbows start on the floor; press both dumbbells straight up over your chest, then lower slowly.',
    frames: [
      P({ ...LIE, hands: [68, 17], elbow: [55, -5] }),
      P({ ...LIE, hands: [70, 34], elbow: [55, -5] }),
    ],
  },
  fly: {
    db: 'end',
    cue: 'Lie on your back, dumbbells together over your chest, slight bend in the elbows. Open your arms out wide to the sides like a big hug until your elbows touch the floor, then squeeze them back up.',
    frames: [
      P({ ...LIE, hands: [70, 34], elbow: [60, 30] }),
      P({ ...LIE, hands: [71, 11], elbow: [60, 30] }),
    ],
  },
  overheadExt: {
    db: 'bar', shared: true,
    cue: 'Hold one dumbbell with both hands straight above your head. Elbows point up and stay still; lower it behind your head, then straighten your arms.',
    frames: [
      P({ hands: [51, 101], elbow: [65, 90] }),
      P({ hands: [41, 77], elbow: [65, 105] }),
    ],
  },
  kickback: {
    db: 'end',
    cue: 'Lean forward with a flat back, upper arm tucked against your side. Keep the upper arm still and straighten your arm back, then bend it again.',
    frames: [
      P({ hip: [45, 38], torso: 20, hands: [59, 33], elbow: [55, 60], feet: [[40, 1.5], [56, 1.5]] }),
      P({ hip: [45, 38], torso: 20, hands: [45, 44], elbow: [55, 60], feet: [[40, 1.5], [56, 1.5]] }),
    ],
  },
  oneArmRow: {
    db: 'end', oneSide: true,
    cue: 'Staggered stance, free hand on your front knee, flat back. Pull the dumbbell up to your hip with your elbow going back, then lower. Switch sides.',
    frames: [
      P({ hip: [42, 37], torso: 22, hands: [[69, 20], [65, 23]], elbow: [[85, 35], [85, 40]], feet: [[30, 1.5], [60, 1.5]] }),
      P({ hip: [42, 37], torso: 22, hands: [[57, 40], [65, 23]], elbow: [[55, 70], [85, 40]], feet: [[30, 1.5], [60, 1.5]] }),
    ],
  },
  bentRow: {
    db: 'end',
    cue: 'Hinge forward with a flat back, knees soft. Pull both dumbbells to your stomach, squeezing your shoulder blades together, then lower.',
    frames: [
      P({ hip: [42, 38], torso: 28, hands: [67, 24], elbow: [85, 40], feet: [46, 1.5] }),
      P({ hip: [42, 38], torso: 28, hands: [56, 42], elbow: [50, 75], feet: [46, 1.5] }),
    ],
  },
  reverseFly: {
    db: 'end',
    cue: 'Hinge forward, arms hanging with a slight bend. Raise your arms out to the sides up to shoulder height (like wings), squeezing your upper back, then lower.',
    frames: [
      P({ hip: [42, 38], torso: 20, hands: [69, 21], elbow: [85, 35], feet: [46, 1.5] }),
      P({ hip: [42, 38], torso: 20, hands: [64, 47], elbow: [62, 72], feet: [46, 1.5] }),
    ],
  },
  curl: {
    db: 'end',
    cue: 'Stand tall, palms facing forward, elbows pinned to your sides. Curl the dumbbells up to your shoulders, then lower slowly all the way.',
    frames: [
      P({ hands: [51, 44], elbow: [35, 55] }),
      P({ hands: [57, 68], elbow: [48, 35] }),
    ],
  },
  hammer: {
    db: 'bar',
    cue: 'Like a curl, but palms face each other the whole time (as if holding a hammer). Elbows stay at your sides.',
    frames: [
      P({ hands: [51, 44], elbow: [35, 55] }),
      P({ hands: [57, 68], elbow: [48, 35] }),
    ],
  },
  gobletSquat: {
    db: 'bar', shared: true,
    cue: 'Hold one dumbbell upright against your chest. Sit back and down until your thighs are about level with the floor, chest up, heels down, then stand.',
    frames: [
      P({ hip: [48, 42], torso: 88, hands: [56, 64], elbow: [52, 45] }),
      P({ hip: [37, 22], torso: 70, hands: [54, 43], elbow: [50, 25] }),
    ],
  },
  rdl: {
    db: 'end',
    cue: 'Soft knees. Push your hips back and slide the dumbbells down the front of your legs with a flat back until you feel your hamstrings stretch, then drive your hips forward to stand.',
    frames: [
      P({ hip: [48, 42], hands: [50, 44] }),
      P({ hip: [38, 39], torso: 15, hands: [66, 18], elbow: [85, 30] }),
    ],
  },
  reverseLunge: {
    db: 'end', oneSide: true,
    cue: 'Step one foot back and lower until your back knee nearly touches the floor; front knee stays over your foot. Push through the front heel to stand. Switch legs.',
    frames: [
      P({ hip: [50, 42], hands: [51, 44], feet: [[50, 1.5], [52, 1.5]] }),
      P({ hip: [42, 23], torso: 88, hands: [44, 25], elbow: [30, 40], feet: [[19, 4], [58, 1.5]], knee: [[35, -15], [95, 30]], toe: [[3, -4], [6, -1.5]] }),
    ],
  },
  glutebridge: {
    cue: 'Lie on your back, knees bent, feet flat near your bum. Squeeze your glutes and lift your hips until you are straight from knees to shoulders. Pause, then lower slowly.',
    frames: [
      P({ ...LIE, hip: [45, 5.5], feet: [27, 1.5], hands: [46, 2], elbow: [60, 10] }),
      P({ ...LIE, hip: [45, 20], torso: -28, feet: [27, 1.5], hands: [46, 2], elbow: [60, 10] }),
    ],
  },
  calfRaise: {
    db: 'end',
    cue: 'Stand tall, dumbbells by your sides. Rise up onto your toes as high as you can, pause, then lower your heels slowly.',
    frames: [
      P({}),
      P({ hip: [50, 48], hands: [51, 50], feet: [50, 7.5], toe: [4, -7.5] }),
    ],
  },
  plank: {
    hold: true,
    cue: 'Forearms on the floor, elbows under your shoulders, body in one straight line. Squeeze your glutes and stomach and hold — no sagging hips.',
    frames: [
      P({ hip: [55, 11], torso: 13, hands: [98, 1.5], elbow: [84, -20], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
      P({ hip: [55, 11.6], torso: 12, hands: [98, 1.5], elbow: [84, -20], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
    ],
  },
  deadBug: {
    oneSide: true,
    cue: 'Lie on your back, arms straight up, knees bent over your hips. Slowly lower one arm overhead and the opposite leg out straight, keeping your lower back pressed down. Return and switch.',
    frames: [
      P({ ...LIE, hands: [70, 34], elbow: [60, 40], feet: [21, 25], knee: [40, 60], toe: [0, 5] }),
      P({ ...LIE, hands: [[98, 8], [70, 34]], elbow: [[85, 40], [60, 40]], feet: [[21, 25], [0, 9]], knee: [[40, 60], [20, 30]], toe: [[0, 5], [-1, 5]] }),
    ],
  },
  legRaise: {
    cue: 'Lie on your back, legs straight, lower back pressed into the floor. Lift your legs up to vertical, then lower them slowly without touching the floor.',
    frames: [
      P({ ...LIE, hands: [42, 2], elbow: [60, 10], feet: [0, 8], knee: [20, 30], toe: [-1, 5] }),
      P({ ...LIE, hands: [42, 2], elbow: [60, 10], feet: [39, 46], knee: [60, 25], toe: [5, 1] }),
    ],
  },
  bicycle: {
    oneSide: true,
    cue: 'Lie back with shoulders lifted, hands lightly behind your head. Bring one knee in while twisting the opposite elbow towards it, other leg straight. Switch sides in a pedalling motion.',
    frames: [
      P({ ...LIE, torso: 28, hands: [76, 27], elbow: [72, 45], feet: [[27, 22], [3, 12]], knee: [[50, 50], [20, 40]], toe: [[5, 2], [-1, 5]] }),
      P({ ...LIE, torso: 28, hands: [76, 27], elbow: [72, 45], feet: [[3, 12], [27, 22]], knee: [[20, 40], [50, 50]], toe: [[-1, 5], [5, 2]] }),
    ],
  },
  russianTwist: {
    db: 'bar', shared: true,
    cue: 'Sit leaning back with knees bent and feet lifted. Hold one dumbbell with both hands and twist your shoulders to bring it beside one hip, then the other.',
    frames: [
      P({ hip: [40, 5.5], torso: 118, hands: [40, 13], elbow: [25, 15], feet: [64, 10], knee: [50, 45], toe: [5, 2] }),
      P({ hip: [40, 5.5], torso: 118, hands: [45, 25], elbow: [30, 10], feet: [64, 10], knee: [50, 45], toe: [5, 2] }),
    ],
  },
};

// Which demo fits an exercise: by the default ids first, then by words in the name (so renamed or new exercises still match).
const BY_ID = { ct1: 'pushup', ct2: 'floorPress', ct3: 'fly', ct4: 'overheadExt', ct5: 'kickback', bb1: 'oneArmRow', bb2: 'bentRow', bb3: 'reverseFly', bb4: 'curl', bb5: 'hammer', lg1: 'gobletSquat', lg2: 'rdl', lg3: 'reverseLunge', lg4: 'glutebridge', lg5: 'calfRaise', co1: 'plank', co2: 'deadBug', co3: 'legRaise', co4: 'bicycle', co5: 'russianTwist' };
const BY_NAME = [[/push.?up/, 'pushup'], [/floor press|bench press|chest press/, 'floorPress'], [/fly|flye/, (n) => (/reverse|rear/.test(n) ? 'reverseFly' : 'fly')], [/overhead.*(tricep|extension)|skull|french press/, 'overheadExt'], [/kick.?back/, 'kickback'], [/one.?arm.*row|single.?arm.*row/, 'oneArmRow'], [/row/, 'bentRow'], [/hammer/, 'hammer'], [/curl/, 'curl'], [/goblet|squat/, 'gobletSquat'], [/romanian|rdl|deadlift/, 'rdl'], [/lunge|split squat/, 'reverseLunge'], [/bridge|hip thrust/, 'glutebridge'], [/calf/, 'calfRaise'], [/plank/, 'plank'], [/dead.?bug/, 'deadBug'], [/leg raise/, 'legRaise'], [/bicycle/, 'bicycle'], [/russian|twist/, 'russianTwist']];
export function moveFor(ex) {
  if (!ex) return null;
  const name = String(ex.name || ex.exName || '').toLowerCase();
  // If the owner renamed a default exercise, trust the name over the id.
  for (const [re, k] of BY_NAME) if (re.test(name)) return typeof k === 'function' ? k(name) : k;
  const id = ex.id || ex.exId;
  return BY_ID[id] || null;
}

// ---- drawing ----
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

function solve(p) {
  const hip = p.hip, tr = rad(p.torso);
  const sh = [hip[0] + L.torso * Math.cos(tr), hip[1] + L.torso * Math.sin(tr)];
  const head = [sh[0] + L.neck * Math.cos(tr), sh[1] + L.neck * Math.sin(tr)];
  const arms = [0, 1].map((i) => { const [e, h] = ik(sh, p.hands[i], L.upper, L.fore, p.elbow[i]); return { a: sh, j: e, b: h }; });
  const legs = [0, 1].map((i) => { const [k, f] = ik(hip, p.feet[i], L.thigh, L.shin, p.knee[i]); return { a: hip, j: k, b: f }; });
  return { hip, sh, head, arms, legs, toe: p.toe };
}
function interp(A, B, t) {
  const two = (k) => [0, 1].map((i) => lerp2(A[k][i], B[k][i], t));
  return { hip: lerp2(A.hip, B.hip, t), torso: lerp(A.torso, B.torso, t), hands: two('hands'), feet: two('feet'), elbow: two('elbow'), knee: two('knee'), toe: two('toe') };
}

const live = new Set();
let raf = 0;
function loop(now) {
  for (const f of live) { if (!f.svg.isConnected) { live.delete(f); continue; } f.draw(now); }
  raf = live.size ? requestAnimationFrame(loop) : 0;
}

/** An animated demo as an <svg>. size: 'sm' thumbnail or 'lg'. Returns null when there's no demo for this exercise. */
export function moveFigure(key, { size = 'sm', period = 2600, frame = null } = {}) {
  const m = MOVES[key];
  if (!m) return null;
  // Frame the figure tightly so small thumbnails stay readable.
  let x0 = Infinity, x1 = -Infinity, y1 = 0;
  for (const fr of m.frames) {
    const q = solve(fr);
    for (const pt of [q.hip, q.sh, ...q.arms.flatMap((l) => [l.j, l.b]), ...q.legs.flatMap((l) => [l.j, l.b])]) { x0 = Math.min(x0, pt[0]); x1 = Math.max(x1, pt[0]); y1 = Math.max(y1, pt[1]); }
    x0 = Math.min(x0, q.head[0] - L.head); x1 = Math.max(x1, q.head[0] + L.head); y1 = Math.max(y1, q.head[1] + L.head, ...q.arms.map((l) => l.b[1] + 5));
  }
  const pad = 7, w0 = x1 - x0 + pad * 2, h0 = Math.max(y1 + pad + 3, 34);
  const ratio = size === 'lg' ? 1.25 : 1.4; // box width ÷ height
  const W = Math.max(w0, h0 * ratio), Hh = W / ratio; // figure centred horizontally, sitting on the ground
  const vx = x0 - pad - (W - w0) / 2, vy = -Hh + 3;
  const svg = el('svg', { viewBox: `${vx.toFixed(1)} ${vy.toFixed(1)} ${W.toFixed(1)} ${Hh.toFixed(1)}`, class: `movefig ${size}`, role: 'img', 'aria-label': 'Exercise demonstration' });
  svg.appendChild(el('line', { x1: vx, y1: 0, x2: vx + W, y2: 0, class: 'mf-ground' }));
  const g = el('g', {}); svg.appendChild(g);
  const Y = (p) => [p[0], -p[1]];
  const seg = (a, b, cls) => { const A = Y(a), B = Y(b); return el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], class: cls }); };
  const limb = (l, cls) => [seg(l.a, l.j, cls), seg(l.j, l.b, cls)];
  const dumbbell = (hand, elbow, cls) => {
    if (!m.db) return [];
    const H = Y(hand);
    if (m.db === 'end') return [el('rect', { x: H[0] - 3, y: H[1] - 3, width: 6, height: 6, rx: 1.2, class: cls })];
    const dx = hand[0] - elbow[0], dy = hand[1] - elbow[1], n = Math.hypot(dx, dy) || 1;
    const px = (-dy / n) * 5, py = (dx / n) * 5; // perpendicular to the forearm
    const a = Y([hand[0] - px, hand[1] - py]), b = Y([hand[0] + px, hand[1] + py]);
    return [el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: `${cls} bar` }), el('rect', { x: a[0] - 2, y: a[1] - 2, width: 4, height: 4, class: cls }), el('rect', { x: b[0] - 2, y: b[1] - 2, width: 4, height: 4, class: cls })];
  };
  const foot = (leg, cls, toe) => seg(leg.b, [leg.b[0] + toe[0], leg.b[1] + toe[1]], cls);
  const render = (p) => {
    const s = solve(p);
    const parts = [];
    // far side first (dim), then body, then near side
    parts.push(...limb(s.legs[1], 'mf-far'), foot(s.legs[1], 'mf-far', s.toe[1]), ...limb(s.arms[1], 'mf-far'));
    if (!m.shared) parts.push(...dumbbell(s.arms[1].b, s.arms[1].j, 'mf-db far'));
    parts.push(seg(s.hip, s.sh, 'mf-body'));
    const H = Y(s.head); parts.push(el('circle', { cx: H[0], cy: H[1], r: L.head, class: 'mf-head' }));
    parts.push(...limb(s.legs[0], 'mf-near'), foot(s.legs[0], 'mf-near', s.toe[0]), ...limb(s.arms[0], 'mf-near'));
    parts.push(...dumbbell(s.arms[0].b, s.arms[0].j, 'mf-db'));
    while (g.firstChild) g.removeChild(g.firstChild);
    for (const x of parts) g.appendChild(x);
  };
  const [A, B] = m.frames;
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (frame != null) { render(frame ? B : A); return svg; }
  if (reduce) { render(B); return svg; }
  const f = { svg, draw: (now) => {
    const ph = (now % period) / period; // 0..1: hold A, move to B, hold B, move back
    let t;
    if (ph < 0.15) t = 0; else if (ph < 0.45) t = (ph - 0.15) / 0.3; else if (ph < 0.6) t = 1; else if (ph < 0.9) t = 1 - (ph - 0.6) / 0.3; else t = 0;
    t = t * t * (3 - 2 * t); // ease
    render(interp(A, B, t));
  } };
  render(A);
  live.add(f);
  if (!raf) raf = requestAnimationFrame(loop);
  return svg;
}

export const videoUrl = (name) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`how to do ${name} dumbbell proper form`)}`;
