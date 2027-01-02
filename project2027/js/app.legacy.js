/* GENERATED from js/ by 'npm run build:legacy' for older iPads/iPhones (iOS 13). Do not edit; rebuild after changing any file in js/. */
(() => {
  // js/core/defaults.js
  var SCHEMA_VERSION = 1;
  var APP_ID = "project2027";
  var _n = 0;
  var bid = (p) => "".concat(p).concat(++_n);
  var B = (start, end, title, cat, extra = {}) => ({ id: extra.id || bid("b"), start, end, title, cat, ...extra });
  var CATEGORIES = {
    family: { label: "Family", color: "#4fb3ff", attr: "fatherhood" },
    health: { label: "Health", color: "#3ddc84", attr: "health" },
    training: { label: "Training", color: "#ff5a36", attr: "strength" },
    work: { label: "Work", color: "#ffb020", attr: "wealth" },
    study: { label: "Study", color: "#b388ff", attr: "knowledge" },
    household: { label: "Household", color: "#26c6da", attr: "environment" },
    personal: { label: "Personal", color: "#9e9e9e", attr: "discipline" },
    relationship: { label: "Relationship", color: "#ff6fae", attr: "relationship" },
    sleep: { label: "Sleep/Recovery", color: "#5c6bc0", attr: "health" },
    buffer: { label: "Buffer", color: "#616161", attr: "discipline" }
  };
  var ATTRIBUTES = ["strength", "health", "wealth", "knowledge", "discipline", "fatherhood", "relationship", "environment"];
  function defaultTemplates() {
    return {
      morning: {
        name: "Morning (all days)",
        blocks: [
          B("05:00", "05:05", "Wake, toilet, optional weigh-in", "health", { id: "m_wake", essential: true }),
          B("05:05", "05:10", "Water (400 mL by 05:15) + black espresso", "health", { id: "m_water", essential: true }),
          B("05:10", "05:30", "Business checks: printer safety/status, queue, orders, urgent messages", "work", { id: "m_biz", xp: "bizMorning", note: "Follow manufacturer guidance. Never leave equipment running unsafely or unattended against guidance." }),
          B("05:30", "06:00", "{cardio}", "training", { id: "m_cardio", xp: "cardio", dynamic: "cardio" }),
          B("06:00", "06:20", "Shower, teeth, grooming, dress", "personal", { id: "m_shower", essential: true }),
          B("06:20", "06:35", "Reading / learning{faith}", "study", { id: "m_read", xp: "reading", dynamic: "faith" }),
          B("06:35", "06:45", "Review priorities, expenses, commitments", "personal", { id: "m_review" }),
          B("06:45", "07:00", "Household reset + prepare children's breakfast", "household", { id: "m_reset", essential: true })
        ]
      },
      home: {
        name: "Home day",
        bufferKey: "home",
        blocks: [
          B("07:00", "08:00", "Children's breakfast, hygiene, dressing, connection", "family", { id: "h1" }),
          B("08:00", "08:30", "Undistracted child-led play with Dad", "family", { id: "h2" }),
          B("08:30", "09:15", "Independent/sibling play opportunity + nearby supervised chores", "household", { id: "h3", play: 45, supervised: true }),
          B("09:15", "09:45", "Guided learning through play \u2014 {theme}", "family", { id: "h4", xp: "learningBoys", dynamic: "theme" }),
          B("09:45", "11:15", "Outdoor activities, active play or family outing", "family", { id: "h5" }),
          B("11:15", "12:00", "Children's lunch (owner's first meal 11:45 if fasting)", "family", { id: "h6", meal: "11:45" }),
          B("12:00", "13:00", "Quiet time or nap if appropriate", "family", { id: "h7" }),
          B("13:00", "13:45", "Independent/sibling play + supervised household tasks", "household", { id: "h8", play: 45, supervised: true }),
          B("13:45", "14:15", "Play together / turn-taking", "family", { id: "h9" }),
          B("14:15", "15:30", "Flexible: errands, appointments, household, buffer", "buffer", { id: "h10", buffer: true }),
          B("15:30", "16:00", "Independent/sibling play", "household", { id: "h11", play: 30, supervised: true }),
          B("16:00", "17:00", "Family activities and outdoor play", "family", { id: "h12" }),
          B("17:00", "17:30", "Dinner prep + household reset (kids help safely)", "household", { id: "h13" }),
          B("17:30", "18:00", "Family dinner", "family", { id: "h14" }),
          B("18:00", "19:00", "Bath, teeth, stories, affection, bedtime", "family", { id: "h15", xp: "bedtime" })
        ]
      },
      kindyFull: {
        name: "Full childcare day",
        bufferKey: "kindy",
        blocks: [
          B("07:00", "08:20", "Breakfast, hygiene, childcare preparation", "family", { id: "k1" }),
          B("08:20", "09:00", "Drop-off and return", "family", { id: "k2", fixed: true }),
          B("09:00", "09:30", "Dedicated play with youngest", "family", { id: "k3" }),
          B("09:30", "10:00", "Independent play (supervised)", "household", { id: "k4", play: 30, supervised: true }),
          B("10:00", "10:30", "Learning activity with youngest \u2014 {theme}", "family", { id: "k5", xp: "learningBoys", dynamic: "theme" }),
          B("10:30", "11:30", "Outdoor play or errands", "family", { id: "k6" }),
          B("11:30", "12:00", "Lunch (owner's meal ~11:45)", "family", { id: "k7", meal: "11:45" }),
          B("12:00", "13:00", "Quiet time or nap if appropriate", "family", { id: "k8" }),
          B("13:00", "13:45", "Independent play (supervised)", "household", { id: "k9", play: 45, supervised: true }),
          B("13:45", "14:20", "Flexible household tasks, buffer, pickup prep", "buffer", { id: "k10", buffer: true }),
          B("14:20", "15:00", "Pickup and return", "family", { id: "k11", fixed: true }),
          B("15:00", "15:30", "Reconnect, snack, talk about the day", "family", { id: "k12" }),
          B("15:30", "16:00", "Independent/sibling play", "household", { id: "k13", play: 30, supervised: true }),
          B("16:00", "17:00", "Family play and outdoor activity", "family", { id: "k14" }),
          B("17:00", "17:30", "Dinner prep + household reset", "household", { id: "k15" }),
          B("17:30", "18:00", "Family dinner", "family", { id: "k16" }),
          B("18:00", "19:00", "Bath, teeth, stories, affection, bedtime", "family", { id: "k17", xp: "bedtime" })
        ]
      },
      kindyShort: {
        name: "Short childcare day",
        bufferKey: "kindy",
        blocks: [
          B("07:00", "08:20", "Breakfast, hygiene, childcare preparation", "family", { id: "s1" }),
          B("08:20", "09:00", "Drop-off and return", "family", { id: "s2", fixed: true }),
          B("09:00", "09:30", "Dedicated play with youngest", "family", { id: "s3" }),
          B("09:30", "10:00", "Independent play (supervised)", "household", { id: "s4", play: 30, supervised: true }),
          B("10:00", "10:30", "Learning activity with youngest \u2014 {theme}", "family", { id: "s5", xp: "learningBoys", dynamic: "theme" }),
          B("10:30", "11:20", "Outdoor activity or errands", "family", { id: "s6" }),
          B("11:20", "12:00", "Pickup and return", "family", { id: "s7", fixed: true }),
          B("12:00", "12:30", "Lunch together (owner's first meal 12:00)", "family", { id: "s8", meal: "12:00" }),
          B("12:30", "13:30", "Quiet time or nap if appropriate", "family", { id: "s9" }),
          B("13:30", "14:15", "Independent/sibling play", "household", { id: "s10", play: 45, supervised: true }),
          B("14:15", "15:00", "Play together / family play", "family", { id: "s11" }),
          B("15:00", "15:45", "Independent/sibling play", "household", { id: "s12", play: 45, supervised: true }),
          B("15:45", "17:00", "Outdoor and family activity", "family", { id: "s13" }),
          B("17:00", "17:30", "Dinner prep + household reset", "household", { id: "s14" }),
          B("17:30", "18:00", "Family dinner", "family", { id: "s15" }),
          B("18:00", "19:00", "Bath, teeth, stories, affection, bedtime", "family", { id: "s16", xp: "bedtime" })
        ]
      }
    };
  }
  var MISSION_TYPES = {
    study: { label: "Study", cat: "study", xp: "studyMission" },
    cars: { label: "Cars", cat: "work", xp: "incomeMission" },
    spe3dy: { label: "Business", cat: "work", xp: "incomeMission" },
    personal: { label: "Personal projects", cat: "personal", xp: "personalTime" },
    gaming: { label: "Gaming (protected)", cat: "personal", xp: "personalTime", protected: true },
    date: { label: "Movie / date night (protected)", cat: "relationship", xp: "dateNight", protected: true },
    recovery: { label: "Recovery / personal time", cat: "sleep", xp: "personalTime" },
    prep: { label: "Next day's preparation", cat: "personal", xp: null }
  };
  function defaultEvening() {
    return {
      mon: { strength: "upperA", priorities: ["study", "cars", "personal"] },
      tue: { strength: "lowerA", priorities: ["cars", "spe3dy", "personal"] },
      wed: { strength: null, priorities: ["cars", "study", "personal"] },
      thu: { strength: "upperB", priorities: ["spe3dy", "cars", "personal"] },
      fri: { strength: null, priorities: ["cars", "spe3dy", "personal"] },
      sat: { strength: "lowerB", priorities: ["gaming", "cars", "personal"] },
      sun: { strength: null, priorities: ["date"] }
    };
  }
  var DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  function defaultCardio() {
    return {
      mon: { type: "Brisk walk", min: 30, moderate: true },
      tue: { type: "Mobility", min: 15, moderate: false },
      wed: { type: "Cardio", min: 30, moderate: true },
      thu: { type: "Brisk walk", min: 30, moderate: true },
      fri: { type: "Cardio", min: 30, moderate: true },
      sat: { type: "Mobility", min: 15, moderate: false },
      sun: { type: "Family walk / recovery", min: 30, moderate: true }
    };
  }
  var THEMES = ["Numbers \xB7 count \xB7 sort", "Language \xB7 stories \xB7 sounds", "Science \xB7 sink/float \xB7 plants", "Creativity \xB7 music \xB7 drawing", "Practical skills \xB7 safe gardening & cooking", "Adventure \xB7 physical play", "Family \xB7 values \xB7 gratitude"];
  function defaultWorkouts() {
    const F = (id, name, opts = {}) => ({ id, name, sets: opts.sets || 2, repMin: null, repMax: null, toFailure: true, unit: opts.unit || "reps", rest: opts.rest || 45, alt: opts.alt || "", each: !!opts.each, requires: null });
    return {
      chestTri: { name: "Chest & triceps", simple: true, exercises: [
        F("ct1", "Push-ups", { alt: "Knee push-ups" }),
        F("ct2", "Dumbbell floor press"),
        F("ct3", "Dumbbell flyes (on the floor)"),
        F("ct4", "Overhead triceps extension (one dumbbell, both hands)"),
        F("ct5", "Triceps kickbacks", { each: true })
      ] },
      backBi: { name: "Back & biceps", simple: true, exercises: [
        F("bb1", "One-arm dumbbell row", { each: true }),
        F("bb2", "Bent-over dumbbell row"),
        F("bb3", "Reverse flyes"),
        F("bb4", "Bicep curls"),
        F("bb5", "Hammer curls")
      ] },
      legs: { name: "Legs", simple: true, exercises: [
        F("lg1", "Goblet squats"),
        F("lg2", "Dumbbell Romanian deadlifts"),
        F("lg3", "Reverse lunges", { each: true }),
        F("lg4", "Glute bridges"),
        F("lg5", "Calf raises")
      ] },
      core: { name: "Core", simple: true, exercises: [
        F("co1", "Plank", { unit: "sec" }),
        F("co2", "Dead bugs"),
        F("co3", "Leg raises"),
        F("co4", "Bicycle crunches"),
        F("co5", "Russian twists")
      ] }
    };
  }
  var DEFAULT_ROTATION = ["chestTri", "backBi", "legs", "core"];
  var OLD_DEFAULT_WORKOUTS = ["upperA", "lowerA", "upperB", "lowerB"];
  function defaultCoreGoals() {
    return [
      { key: "water", enabled: true },
      { key: "workout", enabled: true },
      { key: "morning", enabled: true },
      { key: "evening", enabled: true },
      { key: "bedtime", enabled: true }
    ];
  }
  function defaultEquipment() {
    return [
      { name: "Dumbbells", available: true, loads: "", increment: null, notes: "Enter available weights" },
      { name: "Lat pulldown", available: null, loads: "", increment: null, notes: "Multi-gym capability unknown" },
      { name: "Cable / pushdown", available: null, loads: "", increment: null, notes: "" },
      { name: "Chest press", available: null, loads: "", increment: null, notes: "" },
      { name: "Leg extension", available: null, loads: "", increment: null, notes: "" },
      { name: "Bench / stable support", available: null, loads: "", increment: null, notes: "" }
    ];
  }
  function defaultXpRules() {
    return {
      strength: { label: "Strength session", xp: 100, attr: "strength" },
      cardio: { label: "Cardio / mobility", xp: 50, attr: "health" },
      hydration: { label: "Hydration target", xp: 30, attr: "health" },
      nutrition: { label: "Nutrition (protein) target", xp: 50, attr: "health" },
      studyMission: { label: "Study session", xp: 100, attr: "knowledge" },
      reading: { label: "Reading / learning", xp: 30, attr: "knowledge" },
      incomeMission: { label: "Income mission", xp: 100, attr: "wealth" },
      carSale: { label: "Profitable car sale", xp: 300, attr: "wealth" },
      morning: { label: "Morning routine complete", xp: 75, attr: "discipline" },
      household: { label: "Household mission", xp: 50, attr: "environment" },
      chore: { label: "Household task", xp: 10, attr: "environment" },
      learningBoys: { label: "Learning with the boys", xp: 50, attr: "fatherhood" },
      dateNight: { label: "Date night", xp: 100, attr: "relationship" },
      bedtime: { label: "Bedtime routine", xp: 50, attr: "fatherhood" },
      personalTime: { label: "Scheduled recovery / personal time", xp: 50, attr: "health" },
      bizMorning: { label: "Business morning operations", xp: 50, attr: "wealth" },
      familyActivity: { label: "Family activity logged", xp: 20, attr: "fatherhood" },
      connection: { label: "Daily connection", xp: 20, attr: "relationship" },
      sleep: { label: "Sleep target met", xp: 30, attr: "health" },
      habit: { label: "Habit replacement kept", xp: 10, attr: "discipline" },
      review: { label: "Review completed", xp: 50, attr: "discipline" },
      block: { label: "Planned block", xp: 0, attr: "discipline" }
    };
  }
  var RANKS = [
    [1, "Recruit"],
    [5, "Private"],
    [10, "Corporal"],
    [20, "Sergeant"],
    [30, "Lieutenant"],
    [40, "Captain"],
    [50, "Major"],
    [60, "Colonel"],
    [75, "Commander"],
    [100, "General"]
  ];
  function defaultAchievements() {
    return [
      { id: "early_bird", name: "Early Bird", desc: "30 scheduled mornings completed", metric: "xp:morning", threshold: 30, icon: "\u{1F305}" },
      { id: "iron_discipline", name: "Iron Discipline", desc: "100 strength sessions", metric: "xp:strength", threshold: 100, icon: "\u{1F3CB}\uFE0F" },
      { id: "well_hydrated", name: "Well Hydrated", desc: "30 planned fluid target days", metric: "xp:hydration", threshold: 30, icon: "\u{1F4A7}" },
      { id: "debt_destroyer", name: "Debt Destroyer", desc: "One tracked debt fully paid", metric: "debtsPaid", threshold: 1, icon: "\u2694\uFE0F" },
      { id: "master_mechanic", name: "Master Mechanic", desc: "10 realised profitable cars", metric: "profitableCars", threshold: 10, icon: "\u{1F527}" },
      { id: "industrialist", name: "Industrialist", desc: "User-set business profit goal achieved", metric: "bizGoal", threshold: 1, icon: "\u{1F3ED}" },
      { id: "memory_maker", name: "Memory Maker", desc: "50 family outings/adventures logged", metric: "adventures", threshold: 50, icon: "\u{1F5FA}\uFE0F" },
      { id: "unbreakable_bond", name: "Unbreakable Bond", desc: "12 planned dates completed (participation milestone)", metric: "xp:dateNight", threshold: 12, icon: "\u2764\uFE0F" },
      { id: "scholar", name: "Scholar", desc: "Degree completion entered", metric: "degree", threshold: 1, icon: "\u{1F393}" },
      { id: "full_campaign", name: "Full Campaign", desc: "One-year review completed", metric: "annualReview", threshold: 1, icon: "\u{1F396}\uFE0F" },
      { id: "first_blood", name: "First Mission", desc: "First day with all core goals done", metric: "perfectDays", threshold: 1, icon: "\u{1F3AF}" }
    ];
  }
  function defaultHouseholdTasks() {
    const T = (title, freqType, extra = {}) => {
      var _a, _b;
      return { id: bid("ht"), title, area: "household", cat: "household", freq: { type: freqType, ...extra.freq || {} }, priority: extra.priority || 3, effortMin: (_a = extra.effortMin) != null ? _a : 15, waitMin: extra.waitMin || 0, owner: extra.owner || "mine", active: (_b = extra.active) != null ? _b : false, xpRule: "chore", carry: "inherit", notes: extra.notes || "", safety: extra.safety || "", preset: extra.preset || "current", group: freqType };
    };
    const W = (d) => ({ freq: { days: [d] } });
    return [
      // Daily
      T("Unstack dishwasher", "daily", { effortMin: 10, active: true }),
      T("Stack / run dishwasher as needed", "daily", { effortMin: 10, active: true }),
      T("Clean stove, table and benches", "daily", { effortMin: 10, active: true }),
      T("Rubbish check", "daily", { effortMin: 5, active: true }),
      T("Tidy toys and living area", "daily", { effortMin: 10, active: true }),
      T("Make beds", "daily", { effortMin: 5, active: true }),
      T("Laundry as needed", "daily", { effortMin: 15, waitMin: 90, active: true }),
      T("Pet food/water and welfare checks", "daily", { effortMin: 10, active: true, notes: "Follow species-specific care needs per pet profile." }),
      T("Evening reset", "daily", { effortMin: 15, active: true }),
      T("Meal plan check", "daily", { effortMin: 5, active: true }),
      // Weekly focus areas
      T("Focus: bedrooms, bedding, laundry", "weekly", { ...W(0), effortMin: 45, priority: 3, active: true, xp: "household" }),
      T("Focus: bathroom and toilet", "weekly", { ...W(1), effortMin: 40, active: true }),
      T("Focus: kitchen, fridge, pantry", "weekly", { ...W(2), effortMin: 40, active: true }),
      T("Focus: workspace and garage", "weekly", { ...W(3), effortMin: 40, active: true }),
      T("Focus: floors and dusting", "weekly", { ...W(4), effortMin: 45, active: true }),
      T("Focus: lawn, garden, outdoors", "weekly", { ...W(5), effortMin: 60, active: true }),
      T("Focus: groceries, meal prep, weekly planning", "weekly", { ...W(6), effortMin: 90, active: true }),
      T("Mop hard floors", "weekly", { ...W(4), effortMin: 30 }),
      T("Vacuum / sweep", "weekly", { ...W(4), effortMin: 30 }),
      T("Wash bedding and towels", "weekly", { ...W(0), effortMin: 20, waitMin: 120 }),
      T("Clean toilets, sinks, showers", "weekly", { ...W(1), effortMin: 40 }),
      T("Mow / weed (seasonal)", "weekly", { ...W(5), effortMin: 60, safety: "Children supervised away from mower." }),
      T("Put kerbside bins out", "weekly", { effortMin: 5, notes: "Set your actual collection day." }),
      T("Pet enclosure maintenance / bathing as appropriate", "weekly", { effortMin: 30 }),
      T("Freezer meal prep", "weekly", { ...W(6), effortMin: 90 }),
      T("Workspace reset", "weekly", { ...W(3), effortMin: 20 }),
      T("Plan family outing", "weekly", { ...W(6), effortMin: 10, active: true }),
      T("Personal grooming and nail care", "weekly", { ...W(6), effortMin: 15, active: true, area: "personal" }),
      // Fortnightly
      T("Household budget reconciliation", "fortnightly", { effortMin: 30, active: true, notes: "Linked to Finance." }),
      T("Stocktake household essentials", "fortnightly", { effortMin: 15 }),
      T("Selected deeper cleaning", "fortnightly", { effortMin: 45 }),
      // Monthly
      T("Wash rubbish bins as needed", "monthly", { effortMin: 20 }),
      T("Organise pantry", "monthly", { effortMin: 30 }),
      T("Deep-clean fridge", "monthly", { effortMin: 40 }),
      T("Clean oven as needed", "monthly", { effortMin: 45 }),
      T("Dishwasher filter / cleaning cycle", "monthly", { effortMin: 10, active: true }),
      T("Washing machine cleaning cycle", "monthly", { effortMin: 10 }),
      T("Clean ceiling fans", "monthly", { effortMin: 20, safety: "Stable ladder; children clear." }),
      T("Clean windows", "monthly", { effortMin: 45 }),
      T("Check vehicles' fluids and tyres (safely)", "monthly", { effortMin: 20, active: true }),
      T("Printer maintenance per manufacturer", "monthly", { effortMin: 30, active: true }),
      T("Subscription review", "monthly", { effortMin: 15, active: true }),
      T("Declutter one area", "monthly", { effortMin: 30 }),
      T("Aquarium / filter maintenance (per actual care needs)", "monthly", { effortMin: 30, notes: "Adjust frequency to actual husbandry requirements." }),
      // Quarterly
      T("Decluttering round", "quarterly", { effortMin: 60 }),
      T("Emergency supplies review", "quarterly", { effortMin: 20, active: true }),
      T("Air conditioner filter check (per manual)", "quarterly", { effortMin: 20 }),
      T("Business and household financial review", "quarterly", { effortMin: 60, active: true }),
      T("Relationship check-in", "quarterly", { effortMin: 30, active: true, area: "relationship", cat: "relationship" }),
      // Six-monthly
      T("Smoke alarm checks (local requirements / manufacturer)", "sixMonthly", { effortMin: 15, active: true }),
      T("Home safety and emergency contacts review", "sixMonthly", { effortMin: 20, active: true }),
      T("Children's clothing / equipment review", "sixMonthly", { effortMin: 30, active: true }),
      T("Inspect home maintenance backlog", "sixMonthly", { effortMin: 30 }),
      // Yearly
      T("Move appliances and clean behind (safely)", "yearly", { effortMin: 60 }),
      T("Wash curtains / clean blinds", "yearly", { effortMin: 60 }),
      T("Deep clean pantry, cupboards, wardrobes", "yearly", { effortMin: 120 }),
      T("Prune trees (if seasonal and safe)", "yearly", { effortMin: 90 }),
      T("Insurance / registration renewals", "yearly", { effortMin: 30, active: true }),
      T("Vehicle servicing (per intervals)", "yearly", { effortMin: 30 }),
      T("Tax tasks", "yearly", { effortMin: 120, active: true }),
      T("Preventative health appointments", "yearly", { effortMin: 30, active: true, area: "health", cat: "health" }),
      T("Will / beneficiary / emergency document review", "yearly", { effortMin: 60 }),
      T("Annual goals and family holiday planning", "yearly", { effortMin: 60, active: true }),
      // Partner-working preset additions (inactive until preset enabled)
      T("Extra: weekday school/kindy lunch prep", "daily", { effortMin: 15, preset: "partnerWorking" }),
      T("Extra: second laundry cycle", "weekly", { ...W(3), effortMin: 30, waitMin: 90, preset: "partnerWorking" }),
      T("Extra: midweek grocery top-up", "weekly", { ...W(2), effortMin: 45, preset: "partnerWorking" })
    ];
  }
  function defaultSuggestions() {
    const S = (theme, title, minutes, materials, how, adapt = "") => ({ id: bid("sg"), theme, title, minutes, materials, how, adapt });
    return [
      S(0, "Sort the toy box", 15, "Toys, 3 baskets", "Sort by colour, then by size. Count each pile together.", "Younger: two colours only."),
      S(0, "Number hunt", 20, "Paper numbers 1\u201310, tape", "Hide numbers around the room; find and put in order.", ""),
      S(0, "Pasta counting", 15, "Large pasta, cups", "Count pasta into cups labelled with dots. Use large pieces only \u2014 supervise for choking.", ""),
      S(1, "Story stones", 20, "Pictures or toys in a bag", "Pull an item, add a sentence to a shared story.", ""),
      S(1, "Sound walk", 20, "None", "Walk the yard; name every sound you hear. Copy the sounds.", ""),
      S(1, "Library-book acting", 15, "Favourite picture book", "Act out the story with actions and voices.", ""),
      S(2, "Sink or float", 20, "Tub of water, safe household items", "Guess, test, sort into sink/float piles. Supervise water at all times.", ""),
      S(2, "Plant a seed", 20, "Pot, soil, bean seeds", "Plant together, water, and check daily.", ""),
      S(2, "Shadow tracing", 15, "Chalk, sunny day", "Trace shadows of toys; check again an hour later.", ""),
      S(3, "Kitchen band", 15, "Pots, wooden spoons", "Play loud/soft, fast/slow; march to the beat.", ""),
      S(3, "Big paper drawing", 20, "Butcher paper, crayons", "Trace each other, then draw clothes and faces.", ""),
      S(4, "Wash the vegetables", 15, "Vegetables, bowl, brush", "Scrub veg for dinner; talk about colours and names.", "No knives for children."),
      S(4, "Water the garden", 15, "Small watering cans", "Water plants and count snails/bugs (look only).", ""),
      S(4, "Pair the socks", 10, "Clean laundry", "Match socks, sort by family member.", ""),
      S(5, "Obstacle course", 30, "Cushions, chairs, hoops", "Build a course: crawl, jump, balance. Time each run.", ""),
      S(5, "Nature treasure hunt", 30, "Bag, list of items", "Find a leaf, stick, smooth rock, flower\u2026", ""),
      S(6, "Gratitude circle", 10, "None", "At dinner, everyone names one good thing today.", ""),
      S(6, "Help-a-family-member job", 15, "None", "Pick one kind job for Mum or a sibling.", "")
    ];
  }
  function defaultHabits() {
    const H = (from, to) => ({ id: bid("hb"), from, to, active: true });
    return [
      H("Sugary coffee", "Prepared black espresso (if tolerated)"),
      H("Soft drinks", "Water / unsweetened option"),
      H("Impulse spending", "24-hour consideration rule"),
      H("Scrolling", "Intentional phone use"),
      H("Procrastination", "Start the scheduled action"),
      H("Staying up late", "Protect sleep \u2014 lights out on time"),
      H("Random snacking", "Planned meals"),
      H("Unfinished projects", "Review inbox / backlog"),
      H("Excessive gaming", "Scheduled enjoyment"),
      H("Work without direction", "Define session outcome first")
    ];
  }
  function defaultGoals() {
    const G = (title, category) => ({ id: bid("g"), title, category, metric: "", unit: "", baseline: null, current: null, target: null, deadline: "2027-12-31", milestones: [], actions: "", status: "active", reviewFreq: "monthly", horizon: "1y" });
    return [
      G("Body recomposition: stronger, leaner waist", "health"),
      G("Be present and consistent with the boys", "family"),
      G("Grow the print business", "business"),
      G("Progress university study", "study"),
      G("Build financial reserve", "finance"),
      G("Home in good order", "home"),
      G("Enjoy protected downtime", "enjoyment")
    ];
  }
  function defaultSettings() {
    return {
      schemaVersion: SCHEMA_VERSION,
      tz: "Australia/Adelaide",
      campaignName: "PROJECT 2027",
      tagline: "MAKE EVERY FUCKING DAY COUNT.",
      taglineClean: "MAKE EVERY DAY COUNT.",
      campaignStart: "2027-01-01",
      countTrainingXp: false,
      migrations: [],
      firstUseDate: null,
      firstUseTs: null,
      presetLoaded: null,
      ownerName: "",
      profile: { ageAtStart: null, heightCm: null, startWeightKg: null, waistCm: null, targetWeightKg: null, sex: null, fitnessGoal: "Body recomposition: stronger, broader, leaner waist", trainingBackground: "Occasional training", children: [], partnerName: "" },
      sleep: { wake: "05:00", bed: "21:30", targetMinH: 7, targetMaxH: 9, idealH: 8 },
      childrenWake: "07:00",
      childrenBed: "19:00",
      week: { mon: "home", tue: "home", wed: "home", thu: "home", fri: "home", sat: "home", sun: "home" },
      templates: defaultTemplates(),
      evening: defaultEvening(),
      cardio: defaultCardio(),
      workoutTemplates: defaultWorkouts(),
      training: { rotation: [...DEFAULT_ROTATION], minutes: 15 },
      coreGoals: defaultCoreGoals(),
      themes: [...THEMES],
      labels: { business: "Print business", printers: [] },
      targets: { kcal: 2300, protein: 170, carbs: 247, fat: 70, fibre: 30, fruit: 2, veg: 6, fluidMl: 2600, steps: 1e4, strengthPerWeek: 4, cardioMinPerWeek: 150, fastHours: 16 },
      hydrationMilestones: [["05:15", 400], ["07:00", 900], ["10:00", 1200], ["12:30", 1600], ["15:30", 2e3], ["19:00", 2600]],
      fluidOverrides: {},
      fasting: { enabled: true, plannedStart: "19:45", plannedEnd: "11:45", fridayFirstMeal: "12:00" },
      meals: [
        { time: "11:45", label: "First meal", protein: 50 },
        { time: "14:30", label: "Meal 2", protein: 45 },
        { time: "17:30", label: "Family dinner", protein: 40 },
        { time: "19:45", label: "Post-workout shake (training nights)", protein: 35, trainingOnly: true }
      ],
      buffers: { home: 60, kindy: 30, transitionMin: 5 },
      carryPolicy: "rollForward",
      commander: { mode: "military", profanity: true, speech: false, voiceURI: "", sound: true, rate: 1 },
      notifications: { enabled: false, neutral: true, blockStart: true, hydration: true },
      theme: "dark",
      viewMode: "simple",
      reducedMotion: false,
      xpRules: defaultXpRules(),
      levelXp: 1e3,
      modules: { nutrition: true, body: true, fasting: true, alcohol: false, photos: true, bmi: true },
      faith: { enabled: false, label: "prayer / reflection" },
      availability: { study: "unknown", cars: "unknown", spe3dy: "unknown" },
      householdPreset: "current",
      fortnightAnchor: "2026-12-11",
      backup: { lastAt: null, reminderDays: 7 },
      finance: { tariffCentsPerKwh: null, spe3dyProfitGoalCents: null, emergencyTargetCents: null, impulseHours: 24 },
      degreeComplete: false,
      alcohol: { baselinePerWeek: null, goalPerWeek: null },
      reviewDates: [
        { date: "2027-01-10", label: "First review" },
        { date: "2027-01-31", label: "30-day review (30 elapsed days)" },
        { date: "2027-04-11", label: "100-day review (100 elapsed days)" },
        { date: "2027-12-31", label: "Final 2027 review" },
        { date: "2028-01-01", label: "Campaign anniversary" }
      ],
      demo: false
    };
  }
  var COLLECTIONS = [
    "occurrences",
    "taskTemplates",
    "dayOverrides",
    "inbox",
    "sessions",
    "calendarEvents",
    "fluids",
    "foods",
    "recipes",
    "foodEntries",
    "fasts",
    "sleep",
    "body",
    "activity",
    "equipment",
    "workouts",
    "habits",
    "habitLogs",
    "alcohol",
    "familyActivities",
    "suggestions",
    "relationship",
    "pets",
    "accounts",
    "transactions",
    "budgets",
    "bills",
    "debts",
    "savingsGoals",
    "vehicles",
    "vehicleExpenses",
    "vehicleJobs",
    "printers",
    "products",
    "orders",
    "printJobs",
    "bizExpenses",
    "subjects",
    "assessments",
    "projects",
    "goals",
    "reviews",
    "xpEvents",
    "achievementDefs",
    "achievementAwards",
    "rewards",
    "attachments",
    "meta"
  ];
  function seedCollections() {
    return {
      taskTemplates: defaultHouseholdTasks(),
      suggestions: defaultSuggestions(),
      habits: defaultHabits(),
      equipment: defaultEquipment().map((e, i) => ({ id: "eq" + (i + 1), ...e })),
      achievementDefs: defaultAchievements(),
      goals: defaultGoals(),
      foods: [],
      recipes: [
        { id: "rc_chicken", name: "Chicken, broccoli & potato (freezer meal)", ingredients: [], yieldServings: null, notes: "Macros unknown until ingredients are entered.", frozenStock: 0 },
        { id: "rc_beef", name: "Beef mince & roasted potato (freezer meal)", ingredients: [], yieldServings: null, notes: "Macros unknown until ingredients are entered.", frozenStock: 0 }
      ],
      accounts: [
        { id: "ac_house", name: "Household essentials", bucket: "household", openingCents: null },
        { id: "ac_reserve", name: "Emergency reserve", bucket: "reserve", openingCents: null },
        { id: "ac_cars", name: "Car flipping", bucket: "cars", openingCents: null },
        { id: "ac_biz", name: "Print business", bucket: "spe3dy", openingCents: null },
        { id: "ac_personal", name: "Personal / discretionary", bucket: "personal", openingCents: null }
      ]
    };
  }

  // js/core/time.js
  var DEFAULT_TZ = "Australia/Adelaide";
  var fmtCache = /* @__PURE__ */ new Map();
  function formatter(tz) {
    if (!fmtCache.has(tz)) {
      fmtCache.set(tz, new Intl.DateTimeFormat("en-AU", {
        timeZone: tz,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }));
    }
    return fmtCache.get(tz);
  }
  function zonedParts(ts, tz = DEFAULT_TZ) {
    const o = {};
    for (const p of formatter(tz).formatToParts(new Date(ts))) o[p.type] = p.value;
    return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute, s: +o.second };
  }
  var pad = (n, w = 2) => String(n).padStart(w, "0");
  function localDate(ts = Date.now(), tz = DEFAULT_TZ) {
    const p = zonedParts(ts, tz);
    return "".concat(p.y, "-").concat(pad(p.m), "-").concat(pad(p.d));
  }
  function localTime(ts = Date.now(), tz = DEFAULT_TZ) {
    const p = zonedParts(ts, tz);
    return "".concat(pad(p.h), ":").concat(pad(p.min));
  }
  function localMinutes(ts = Date.now(), tz = DEFAULT_TZ) {
    const p = zonedParts(ts, tz);
    return p.h * 60 + p.min + p.s / 60;
  }
  function tzOffset(ts, tz = DEFAULT_TZ) {
    const p = zonedParts(ts, tz);
    return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(ts / 1e3) * 1e3;
  }
  function zonedTs(dateStr, time = "00:00", tz = DEFAULT_TZ) {
    const [y, m, d] = parseDate(dateStr);
    const mins = typeof time === "number" ? time : toMin(time);
    const wall = Date.UTC(y, m - 1, d, 0, 0, 0) + mins * 6e4;
    let ts = wall - tzOffset(wall, tz);
    const off2 = tzOffset(ts, tz);
    ts = wall - off2;
    return ts;
  }
  function parseDate(s2) {
    const [y, m, d] = s2.split("-").map(Number);
    return [y, m, d];
  }
  function toMin(hhmm) {
    if (hhmm == null || hhmm === "") return null;
    const [h2, m] = String(hhmm).split(":").map(Number);
    return h2 * 60 + (m || 0);
  }
  function fromMin(min) {
    min = Math.round(min);
    const h2 = Math.floor(min / 60) % 24;
    return "".concat(pad(h2), ":").concat(pad((min % 60 + 60) % 60));
  }
  function utcDay(s2) {
    const [y, m, d] = parseDate(s2);
    return Date.UTC(y, m - 1, d) / 864e5;
  }
  function daysBetween(a, b) {
    return Math.round(utcDay(b) - utcDay(a));
  }
  function addDays(s2, n) {
    const t = new Date((utcDay(s2) + n) * 864e5);
    return "".concat(t.getUTCFullYear(), "-").concat(pad(t.getUTCMonth() + 1), "-").concat(pad(t.getUTCDate()));
  }
  function weekday(s2) {
    const t = new Date(utcDay(s2) * 864e5).getUTCDay();
    return (t + 6) % 7;
  }
  var WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function weekStart(s2) {
    return addDays(s2, -weekday(s2));
  }
  function monthKey(s2) {
    return s2.slice(0, 7);
  }
  function quarterKey(s2) {
    const [y, m] = parseDate(s2);
    return "".concat(y, "-Q").concat(Math.floor((m - 1) / 3) + 1);
  }
  function halfKey(s2) {
    const [y, m] = parseDate(s2);
    return "".concat(y, "-H").concat(m <= 6 ? 1 : 2);
  }
  function yearKey(s2) {
    return s2.slice(0, 4);
  }
  function fortnightIndex(s2, anchor) {
    return Math.floor(daysBetween(anchor, s2) / 14);
  }
  function daysInMonth(y, m) {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }
  function campaignDay(start, today) {
    return daysBetween(start, today) + 1;
  }
  function fmtDuration(ms) {
    if (ms == null || isNaN(ms)) return "\u2014";
    const neg = ms < 0;
    ms = Math.abs(ms);
    const h2 = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), s2 = Math.floor(ms % 6e4 / 1e3);
    return (neg ? "-" : "") + (h2 ? "".concat(h2, "h ").concat(pad(m), "m") : "".concat(m, "m ").concat(pad(s2), "s"));
  }
  function fmtClock(ms) {
    ms = Math.max(0, ms);
    const h2 = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), s2 = Math.floor(ms % 6e4 / 1e3);
    return h2 ? "".concat(h2, ":").concat(pad(m), ":").concat(pad(s2)) : "".concat(pad(m), ":").concat(pad(s2));
  }
  function fmtDateLong(s2) {
    const [y, m, d] = parseDate(s2);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return "".concat(WEEKDAY_NAMES[weekday(s2)], " ").concat(d, " ").concat(months[m - 1], " ").concat(y);
  }
  function fmtDateShort(s2) {
    if (!s2) return "\u2014";
    const [, m, d] = parseDate(s2);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return "".concat(d, " ").concat(months[m - 1]);
  }

  // js/core/store.js
  var uid = () => {
    var _a;
    return ((_a = globalThis.crypto) == null ? void 0 : _a.randomUUID) ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  };
  function deepMerge(base, over) {
    if (Array.isArray(base) || Array.isArray(over)) return over === void 0 ? structuredClone(base) : over;
    if (base && typeof base === "object" && over && typeof over === "object") {
      const out = { ...base };
      for (const k of Object.keys(over)) out[k] = k in base ? deepMerge(base[k], over[k]) : over[k];
      return out;
    }
    return over === void 0 ? base : over;
  }
  var Store = class {
    constructor(adapter, opts = {}) {
      this.adapter = adapter;
      this.c = {};
      this.listeners = /* @__PURE__ */ new Set();
      this._now = opts.now || (() => Date.now());
      this.settings = null;
    }
    now() {
      return this._now();
    }
    today() {
      var _a;
      return localDate(this.now(), (_a = this.settings) == null ? void 0 : _a.tz);
    }
    async init({ seed = true } = {}) {
      var _a, _b, _c;
      await this.adapter.open();
      for (const c of COLLECTIONS) {
        const rows = await this.adapter.getAll(c);
        this.c[c] = new Map(rows.map((r) => [r.id, r]));
      }
      const saved = await this.adapter.getKV("settings");
      this.firstRun = !saved;
      this.settings = deepMerge(defaultSettings(), saved || {});
      this.settings.schemaVersion = SCHEMA_VERSION;
      if (this.firstRun) {
        this.settings.firstUseDate = this.today();
        this.settings.firstUseTs = this.now();
        if (seed) await this.seed();
        await this.adapter.setKV("settings", this.settings);
      } else {
        const renames = { home: { h9: ["Individual attention (~15 min per child)", "Play together / turn-taking"] }, kindyFull: { k14: ["Family play, outdoor activity, individual attention", "Family play and outdoor activity"] }, kindyShort: { s11: ["Individual attention and family play", "Play together / family play"] } };
        let changed = false;
        for (const [tk, m] of Object.entries(renames)) for (const blk of ((_b = (_a = this.settings.templates) == null ? void 0 : _a[tk]) == null ? void 0 : _b.blocks) || []) if (m[blk.id] && blk.title === m[blk.id][0]) {
          blk.title = m[blk.id][1];
          changed = true;
        }
        const mig = this.settings.migrations || (this.settings.migrations = []);
        if (!mig.includes("campaign2027")) {
          if (this.settings.campaignStart === "2026-12-11") this.settings.campaignStart = "2027-01-01";
          if ((this.settings.reviewDates || []).some((r) => r.date === "2026-12-20")) this.settings.reviewDates = defaultSettings().reviewDates;
          mig.push("campaign2027");
          changed = true;
        }
        if (!mig.includes("rotation2027")) {
          for (const k of OLD_DEFAULT_WORKOUTS) delete this.settings.workoutTemplates[k];
          const d = defaultSettings();
          this.settings.training = { ...d.training, ...this.settings.training || {}, rotation: [...DEFAULT_ROTATION] };
          if (!Array.isArray(this.settings.coreGoals) || !this.settings.coreGoals.length) this.settings.coreGoals = d.coreGoals;
          const fm = (_c = this.c.achievementDefs) == null ? void 0 : _c.get("first_blood");
          if (fm && fm.desc === "First day with 100% execution") {
            const upd = { ...fm, desc: "First day with all core goals done" };
            this.c.achievementDefs.set(fm.id, upd);
            await this.adapter.put("achievementDefs", upd);
          }
          mig.push("rotation2027");
          changed = true;
        }
        if (changed) await this.adapter.setKV("settings", this.settings);
      }
      if (!this.firstRun && !this.settings.firstUseDate) {
        this.settings.firstUseDate = this.today();
        await this.adapter.setKV("settings", this.settings);
      }
      return this;
    }
    async seed() {
      const s2 = seedCollections();
      const ts = this.now();
      for (const [coll, recs] of Object.entries(s2)) {
        const full = recs.map((r) => ({ createdAt: ts, updatedAt: ts, ...r, id: r.id || uid() }));
        full.forEach((r) => this.c[coll].set(r.id, r));
        await this.adapter.putMany(coll, full);
      }
    }
    on(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }
    emit(info) {
      for (const fn of this.listeners) {
        try {
          fn(info);
        } catch (e) {
          console.error(e);
        }
      }
    }
    all(coll) {
      var _a;
      return [...((_a = this.c[coll]) == null ? void 0 : _a.values()) || []];
    }
    get(coll, id) {
      var _a;
      return ((_a = this.c[coll]) == null ? void 0 : _a.get(id)) || null;
    }
    where(coll, pred) {
      return this.all(coll).filter(pred);
    }
    _stamp(rec) {
      const ts = this.now();
      return { ...rec, id: rec.id || uid(), createdAt: rec.createdAt || ts, updatedAt: ts };
    }
    async put(coll, rec, { silent } = {}) {
      if (!this.c[coll]) throw new Error("Unknown collection " + coll);
      const r = this._stamp(rec);
      this.c[coll].set(r.id, r);
      await this.adapter.put(coll, r);
      if (!silent) this.emit({ coll, id: r.id, op: "put" });
      return r;
    }
    /** Insert only if no record with this id exists (idempotent generation). */
    async ensure(coll, rec) {
      const ex = this.get(coll, rec.id);
      if (ex) return ex;
      return this.put(coll, rec, { silent: true });
    }
    async patch(coll, id, changes) {
      const ex = this.get(coll, id);
      if (!ex) throw new Error("Missing ".concat(coll, "/").concat(id));
      return this.put(coll, { ...ex, ...changes });
    }
    async remove(coll, id) {
      this.c[coll].delete(id);
      await this.adapter.del(coll, id);
      this.emit({ coll, id, op: "del" });
    }
    /** Linked writes in one transaction. ops: [{coll, put}|{coll, del}] */
    async batch(ops) {
      const prepared = ops.map((o) => o.put ? { coll: o.coll, put: this._stamp(o.put) } : o);
      await this.adapter.batch(prepared);
      for (const o of prepared) {
        if (o.put) this.c[o.coll].set(o.put.id, o.put);
        else this.c[o.coll].delete(o.del);
      }
      this.emit({ op: "batch" });
      return prepared.map((o) => o.put).filter(Boolean);
    }
    async saveSettings(patchOrFn) {
      const next = typeof patchOrFn === "function" ? patchOrFn(structuredClone(this.settings)) || this.settings : deepMerge(this.settings, patchOrFn);
      this.settings = next;
      await this.adapter.setKV("settings", next);
      this.emit({ coll: "settings", op: "put" });
      return next;
    }
    async replaceAll(snapshot) {
      for (const c of COLLECTIONS) {
        await this.adapter.clear(c);
        const recs = snapshot.collections[c] || [];
        if (recs.length) await this.adapter.putMany(c, recs);
        this.c[c] = new Map(recs.map((r) => [r.id, r]));
      }
      this.settings = deepMerge(defaultSettings(), snapshot.settings || {});
      await this.adapter.setKV("settings", this.settings);
      this.emit({ op: "replace" });
    }
    async mergeAll(snapshot) {
      for (const c of COLLECTIONS) {
        const recs = snapshot.collections[c] || [];
        if (!recs.length) continue;
        await this.adapter.putMany(c, recs);
        recs.forEach((r) => this.c[c].set(r.id, r));
      }
      this.emit({ op: "merge" });
    }
  };

  // js/core/db.js
  var DB_NAME = "project2027";
  var IDBAdapter = class {
    constructor(name = DB_NAME) {
      this.name = name;
      this.db = null;
      this.kind = "indexeddb";
    }
    open() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(this.name, SCHEMA_VERSION);
        req.onupgradeneeded = (e) => {
          const db = req.result;
          for (const c of [...COLLECTIONS, "kv"]) {
            if (!db.objectStoreNames.contains(c)) db.createObjectStore(c, c === "kv" ? void 0 : { keyPath: "id" });
          }
        };
        req.onsuccess = () => {
          this.db = req.result;
          this.db.onversionchange = () => this.db.close();
          resolve();
        };
        req.onerror = () => reject(req.error);
        req.onblocked = () => reject(new Error("Database upgrade blocked: close other open tabs of the app."));
      });
    }
    _tx(stores, mode, fn) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(stores, mode);
        let result;
        tx.oncomplete = () => resolve(result);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error("Transaction aborted"));
        result = fn(tx);
      });
    }
    getAll(coll) {
      return new Promise((resolve, reject) => {
        const r = this.db.transaction(coll).objectStore(coll).getAll();
        r.onsuccess = () => resolve(r.result || []);
        r.onerror = () => reject(r.error);
      });
    }
    put(coll, rec) {
      return this._tx([coll], "readwrite", (tx) => {
        tx.objectStore(coll).put(rec);
      });
    }
    putMany(coll, recs) {
      return this._tx([coll], "readwrite", (tx) => {
        const s2 = tx.objectStore(coll);
        recs.forEach((r) => s2.put(r));
      });
    }
    del(coll, id) {
      return this._tx([coll], "readwrite", (tx) => {
        tx.objectStore(coll).delete(id);
      });
    }
    clear(coll) {
      return this._tx([coll], "readwrite", (tx) => {
        tx.objectStore(coll).clear();
      });
    }
    /** Atomic multi-collection write: ops = [{coll, put?:rec, del?:id}] */
    batch(ops) {
      const stores = [...new Set(ops.map((o) => o.coll))];
      return this._tx(stores, "readwrite", (tx) => {
        for (const o of ops) {
          const s2 = tx.objectStore(o.coll);
          if (o.del != null) s2.delete(o.del);
          else s2.put(o.put);
        }
      });
    }
    getKV(key) {
      return new Promise((resolve, reject) => {
        const r = this.db.transaction("kv").objectStore("kv").get(key);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
    }
    setKV(key, value) {
      return this._tx(["kv"], "readwrite", (tx) => {
        tx.objectStore("kv").put(value, key);
      });
    }
  };
  var MemoryAdapter = class {
    constructor() {
      this.data = {};
      this.kv = {};
      this.kind = "memory";
    }
    async open() {
      for (const c of COLLECTIONS) this.data[c] = this.data[c] || /* @__PURE__ */ new Map();
    }
    async getAll(c) {
      return [...this.data[c].values()].map((r) => structuredClone(r));
    }
    async put(c, r) {
      this.data[c].set(r.id, structuredClone(r));
    }
    async putMany(c, rs) {
      rs.forEach((r) => this.data[c].set(r.id, structuredClone(r)));
    }
    async del(c, id) {
      this.data[c].delete(id);
    }
    async clear(c) {
      this.data[c].clear();
    }
    async batch(ops) {
      for (const o of ops) {
        if (o.del != null) this.data[o.coll].delete(o.del);
        else this.data[o.coll].set(o.put.id, structuredClone(o.put));
      }
    }
    async getKV(k) {
      return structuredClone(this.kv[k]);
    }
    async setKV(k, v) {
      this.kv[k] = structuredClone(v);
    }
  };

  // js/core/schedule.js
  var STATUS = {
    scheduled: "Scheduled",
    active: "Active",
    complete: "Complete",
    deferred: "Rescheduled",
    skipped: "Skipped",
    excused: "Excused",
    overdue: "Overdue",
    na: "Not applicable",
    missed: "Missed"
  };
  var NON_ELIGIBLE = /* @__PURE__ */ new Set(["excused", "na", "deferred"]);
  var dayKey = (date) => DAY_KEYS[weekday(date)];
  function templateKeyFor(date, settings, override, events = []) {
    var _a;
    if (override == null ? void 0 : override.templateKey) return override.templateKey;
    const closure = events.some((e) => e.date === date && (e.type === "kindyClosure" || e.type === "holiday"));
    if (closure || ((_a = override == null ? void 0 : override.flags) == null ? void 0 : _a.kindyHoliday)) return "home";
    return settings.week[dayKey(date)] || "home";
  }
  function resolveTitle(b, date, settings) {
    var _a;
    let t = b.title;
    const dk = dayKey(date);
    if (b.dynamic === "cardio") {
      const c = settings.cardio[dk];
      t = c ? "".concat(c.type, " ").concat(c.min, " min").concat(c.min < 30 ? " + personal development" : "") : "Cardio / mobility";
    }
    if (t.includes("{faith}")) t = t.replace("{faith}", ((_a = settings.faith) == null ? void 0 : _a.enabled) ? ", optional ".concat(settings.faith.label) : "");
    if (t.includes("{theme}")) t = t.replace("{theme}", settings.themes[weekday(date)] || "");
    return t;
  }
  function rotationKeyFor(date, settings, done = []) {
    var _a;
    const rot = (((_a = settings.training) == null ? void 0 : _a.rotation) || []).filter((k) => {
      var _a2;
      return (_a2 = settings.workoutTemplates) == null ? void 0 : _a2[k];
    });
    if (!rot.length) return null;
    const inRot = done.filter((d) => rot.includes(d.key));
    const today = inRot.filter((d) => d.date === date).sort((a, b) => (a.ts || 0) - (b.ts || 0)).pop();
    if (today) return today.key;
    const last = inRot.filter((d) => d.date < date).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.ts || 0) - (b.ts || 0)).pop();
    return last ? rot[(rot.indexOf(last.key) + 1) % rot.length] : rot[0];
  }
  function eveningBlocks(date, settings, selection, workoutKey) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const dk = dayKey(date);
    const ev = settings.evening[dk] || { priorities: [] };
    const start = toMin(settings.childrenBed || "19:00");
    const bed = toMin(settings.sleep.bed || "21:30");
    const prep = bed - 30;
    const out = [];
    const missionTitle = (m) => m ? "Evening mission: ".concat(labelFor(m, settings)) : "Evening mission";
    const rotation = (((_a = settings.training) == null ? void 0 : _a.rotation) || []).length > 0;
    const woMin = Math.max(5, ((_b = settings.training) == null ? void 0 : _b.minutes) || 15);
    if (rotation) {
      const w = workoutKey ? (_c = settings.workoutTemplates) == null ? void 0 : _c[workoutKey] : null;
      let t = start;
      out.push({ id: "e_strength", start: fromMin(t), end: fromMin(t + woMin), title: "Workout: ".concat((w == null ? void 0 : w.name) || "next in rotation"), cat: "training", workout: workoutKey || "rotation", xp: null });
      t += woMin;
      if (dk === "sun") {
        out.push({ id: "e_review", start: fromMin(t), end: fromMin(t + 15), title: "Weekly review", cat: "personal", xp: "review", review: "weekly" });
        t += 15;
        out.push({ id: "e_date", start: fromMin(t), end: fromMin(prep), title: "Movie / date night (protected)", cat: "relationship", xp: "dateNight", protected: true, mission: "date" });
      } else {
        out.push({ id: "e_mission", start: fromMin(t), end: fromMin(prep), title: missionTitle(selection == null ? void 0 : selection.category), cat: ((_d = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _d.cat) || "work", mission: (selection == null ? void 0 : selection.category) || "pending", protected: (_e = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _e.protected });
      }
    } else if (dk === "sun") {
      out.push({ id: "e_review", start: fromMin(start), end: fromMin(start + 15), title: "Weekly review", cat: "personal", xp: "review", review: "weekly" });
      out.push({ id: "e_date", start: fromMin(start + 15), end: fromMin(prep), title: "Movie / date night (protected)", cat: "relationship", xp: "dateNight", protected: true, mission: "date" });
    } else if (ev.strength) {
      const w = (_f = settings.workoutTemplates) == null ? void 0 : _f[ev.strength];
      out.push({ id: "e_strength", start: fromMin(start), end: fromMin(start + 45), title: "Strength: ".concat((w == null ? void 0 : w.name) || ev.strength, " (incl. warm-up)"), cat: "training", workout: ev.strength, xp: null });
      out.push({ id: "e_protein", start: fromMin(start + 45), end: fromMin(start + 60), title: "Protein + quick shower", cat: "health" });
      out.push({ id: "e_mission", start: fromMin(start + 60), end: fromMin(prep), title: missionTitle(selection == null ? void 0 : selection.category), cat: ((_g = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _g.cat) || "work", mission: (selection == null ? void 0 : selection.category) || "pending", protected: (_h = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _h.protected });
    } else {
      out.push({ id: "e_settle", start: fromMin(start), end: fromMin(start + 15), title: "Settle children / prepare", cat: "family" });
      out.push({ id: "e_mission", start: fromMin(start + 15), end: fromMin(prep), title: missionTitle(selection == null ? void 0 : selection.category), cat: ((_i = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _i.cat) || "work", mission: (selection == null ? void 0 : selection.category) || "pending", protected: (_j = MISSION_TYPES[selection == null ? void 0 : selection.category]) == null ? void 0 : _j.protected });
    }
    out.push({ id: "e_prep", start: fromMin(prep), end: fromMin(bed), title: "Tomorrow's prep + wind-down", cat: "sleep" });
    out.push({ id: "e_lights", start: fromMin(bed), end: fromMin(bed), title: "Lights out", cat: "sleep", marker: true });
    return out;
  }
  function labelFor(m, settings) {
    var _a, _b;
    if (m === "spe3dy") return ((_a = settings.labels) == null ? void 0 : _a.business) || "Business";
    return ((_b = MISSION_TYPES[m]) == null ? void 0 : _b.label) || m;
  }
  function buildDay(date, settings, ctx = {}) {
    var _a, _b;
    const { override, events = [], selection, workoutKey } = ctx;
    const tplKey = templateKeyFor(date, settings, override, events);
    const T = settings.templates;
    const flags = (override == null ? void 0 : override.flags) || {};
    let blocks = [
      ...T.morning.blocks.map((b) => ({ ...b, section: "morning" })),
      ...(((_a = T[tplKey]) == null ? void 0 : _a.blocks) || []).map((b) => ({ ...b, section: "day" })),
      ...eveningBlocks(date, settings, selection, workoutKey).map((b) => ({ ...b, section: "evening" }))
    ];
    const removed = new Set((override == null ? void 0 : override.removedBlocks) || []);
    blocks = blocks.filter((b) => !removed.has(b.id));
    const edits = (override == null ? void 0 : override.blockEdits) || {};
    blocks = blocks.map((b) => edits[b.id] ? { ...b, ...edits[b.id], edited: true } : b);
    for (const x of (override == null ? void 0 : override.extraBlocks) || []) blocks.push({ ...x, section: x.section || sectionFor(toMin(x.start)), extra: true });
    for (const e of events.filter((e2) => e2.date === date && e2.start && e2.end && ["appointment", "outing", "partner", "other", "birthday"].includes(e2.type))) {
      blocks.push({ id: "ev_" + e.id, start: e.start, end: e.end, title: e.title, cat: e.type === "partner" ? "relationship" : "personal", fixed: true, section: sectionFor(toMin(e.start)), event: e.id, checkable: e.type !== "partner" });
    }
    blocks = blocks.map((b) => {
      const startMin = toMin(b.start), endMin = toMin(b.end);
      const r = { ...b, title: resolveTitle(b, date, settings), startMin, endMin, durMin: Math.max(0, endMin - startMin), occId: "blk:".concat(date, ":").concat(b.id) };
      if (flags.earlyWake && b.section === "morning" && !b.essential) r.autoStatus = { status: "excused", reason: "Child woke early \u2014 shortened morning" };
      if ((flags.illness || flags.recovery) && (b.cat === "training" || b.workout)) r.autoStatus = { status: "excused", reason: flags.illness ? "Illness \u2014 recovery is the assignment" : "Planned recovery" };
      if (b.marker) r.checkable = false;
      return r;
    });
    blocks.sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
    return { date, tplKey, tplName: ((_b = T[tplKey]) == null ? void 0 : _b.name) || tplKey, blocks, conflicts: findConflicts(blocks), flags };
  }
  function sectionFor(min) {
    return min < toMin("07:00") ? "morning" : min < toMin("19:00") ? "day" : "evening";
  }
  function findConflicts(blocks) {
    const out = [];
    const timed = blocks.filter((b) => !b.marker && b.durMin > 0);
    for (let i = 0; i < timed.length; i++) for (let j = i + 1; j < timed.length; j++) {
      const a = timed[i], b = timed[j];
      if (b.startMin >= a.endMin) continue;
      if (a.startMin < b.endMin && b.startMin < a.endMin && (a.extra || b.extra || a.event || b.event || a.edited || b.edited)) out.push([a, b]);
    }
    return out;
  }
  function eveningCapacity(settings) {
    var _a, _b;
    let total = 0, gaming = 0;
    const perDay = {};
    for (const dk of DAY_KEYS) {
      if (dk === "sun") continue;
      const start = toMin(settings.childrenBed), prep = toMin(settings.sleep.bed) - 30;
      const ev = settings.evening[dk];
      const min = (((_a = settings.training) == null ? void 0 : _a.rotation) || []).length ? prep - (start + Math.max(5, settings.training.minutes || 15)) : ev.strength ? prep - (start + 60) : prep - (start + 15);
      perDay[dk] = min;
      total += min;
      if (((_b = ev.priorities) == null ? void 0 : _b[0]) === "gaming") gaming += min;
    }
    return { total, gaming, work: total - gaming, perDay };
  }
  function independentPlay(blocks) {
    return blocks.reduce((s2, b) => s2 + (b.play || 0), 0);
  }
  function lastOfMonth(y, m) {
    return "".concat(y, "-").concat(String(m).padStart(2, "0"), "-").concat(String(daysInMonth(y, m)).padStart(2, "0"));
  }
  function periodFor(t, date, settings) {
    var _a, _b;
    const f = t.freq || { type: "daily" };
    const [y, m] = parseDate(date);
    const wd = weekday(date);
    let p = null;
    switch (f.type) {
      case "daily":
        p = { key: date, start: date, end: date, showFrom: date, due: date };
        break;
      case "days":
        if ((f.days || []).includes(wd)) p = { key: date, start: date, end: date, showFrom: date, due: date };
        break;
      case "weekly": {
        const ws = weekStart(date);
        const pref = ((_a = f.days) == null ? void 0 : _a.length) ? Math.min(...f.days) : 0;
        p = { key: "W" + ws, start: ws, end: addDays(ws, 6), showFrom: addDays(ws, pref), due: addDays(ws, pref) };
        break;
      }
      case "fortnightly": {
        const anchor = f.anchor || settings.fortnightAnchor;
        const idx = fortnightIndex(date, anchor);
        const start = addDays(anchor, idx * 14);
        p = { key: "F" + start, start, end: addDays(start, 13), showFrom: addDays(start, f.offset || 0), due: addDays(start, 13) };
        break;
      }
      case "monthly": {
        const start = "".concat(monthKey(date), "-01"), end = lastOfMonth(y, m);
        const dom = f.dayOfMonth ? Math.min(f.dayOfMonth, daysInMonth(y, m)) : null;
        const sf = dom ? "".concat(monthKey(date), "-").concat(String(dom).padStart(2, "0")) : start;
        p = { key: "M" + monthKey(date), start, end, showFrom: sf, due: dom ? sf : end };
        break;
      }
      case "quarterly": {
        const q = Math.floor((m - 1) / 3);
        const sm = q * 3 + 1;
        const start = "".concat(y, "-").concat(String(sm).padStart(2, "0"), "-01"), end = lastOfMonth(y, sm + 2);
        p = { key: quarterKey(date), start, end, showFrom: start, due: end };
        break;
      }
      case "sixMonthly": {
        const sm = m <= 6 ? 1 : 7;
        const start = "".concat(y, "-").concat(String(sm).padStart(2, "0"), "-01"), end = lastOfMonth(y, sm + 5);
        p = { key: halfKey(date), start, end, showFrom: start, due: end };
        break;
      }
      case "yearly": {
        const start = "".concat(y, "-01-01"), end = "".concat(y, "-12-31");
        const dd = f.date ? "".concat(y, "-").concat(f.date) : null;
        p = { key: "Y" + yearKey(date), start, end, showFrom: dd ? addDays(dd, -((_b = f.leadDays) != null ? _b : 14)) : start, due: dd || end };
        break;
      }
      case "once":
        if (f.date && date >= f.date) p = { key: "once", start: f.date, end: f.date, showFrom: f.date, due: f.date };
        break;
      default:
        p = null;
    }
    if (!p || date < p.showFrom) return null;
    return p;
  }
  var occIdFor = (t, period2) => "tt:".concat(t.id, ":").concat(period2.key);
  function tasksForDate(templates, date, settings, getOcc) {
    const out = [];
    for (const t of templates) {
      if (!t.active || t.owner === "notMine") continue;
      if (t.preset === "partnerWorking" && settings.householdPreset !== "partnerWorking") continue;
      let p = periodFor(t, date, settings);
      if (!p) continue;
      if (settings.firstUseDate && p.due < settings.firstUseDate && t.freq.type !== "once") p = { ...p, due: p.end };
      const id = occIdFor(t, p);
      const occ = getOcc(id);
      if (t.freq.type === "once" && occ && ["complete", "skipped", "excused", "na", "deferred"].includes(occ.status) && occ.date !== date) continue;
      const policy = t.carry && t.carry !== "inherit" ? t.carry : settings.carryPolicy;
      if (t.freq.type === "once" && date > p.due && policy === "skip") continue;
      const item = { occId: id, template: t, period: p, overdue: date > p.due, occ };
      if (!["daily", "days", "once"].includes(t.freq.type)) {
        const prevP = periodFor(t, addDays(p.start, -1), settings) || periodFor({ ...t, freq: { ...t.freq, days: void 0, dayOfMonth: void 0, date: void 0 } }, addDays(p.start, -1), settings);
        if (prevP) {
          const prevOcc = getOcc(occIdFor(t, prevP));
          const prevOpen = prevOcc && !["complete", "skipped", "excused", "na", "deferred"].includes(prevOcc.status);
          if (prevOpen) {
            if (policy === "rollForward") item.carriedFrom = prevP.key;
            else if (policy === "keepOverdue") out.push({ occId: prevOcc.id, template: t, period: prevP, overdue: true, occ: prevOcc, isCarry: true });
          }
        }
      }
      out.push(item);
    }
    return out;
  }
  function dayStats(occs) {
    const c = { total: occs.length, complete: 0, excused: 0, deferred: 0, skipped: 0, na: 0, open: 0, missed: 0, plannedMin: 0, actualMin: 0 };
    for (const o of occs) {
      if (o.status === "complete") c.complete++;
      else if (o.status === "excused") c.excused++;
      else if (o.status === "deferred") c.deferred++;
      else if (o.status === "skipped") c.skipped++;
      else if (o.status === "na") c.na++;
      else if (o.status === "missed") c.missed++;
      else c.open++;
      c.plannedMin += o.durMin || 0;
      if (o.elapsedMs) c.actualMin += Math.round(o.elapsedMs / 6e4);
    }
    c.eligible = occs.filter((o) => !NON_ELIGIBLE.has(o.status)).length;
    c.pct = c.eligible ? Math.round(c.complete / c.eligible * 1e3) / 10 : null;
    return c;
  }
  var CORE_GOALS = {
    water: "Water target hit",
    workout: "Today's workout done",
    morning: "Morning routine",
    evening: "Evening task",
    bedtime: "Bedtime routine"
  };
  function coreStats(goals2, facts) {
    const items = goals2.filter((g) => g.enabled !== false && CORE_GOALS[g.key]).map((g) => ({ key: g.key, label: g.label || CORE_GOALS[g.key], state: facts[g.key] || "open" }));
    const eligible = items.filter((i) => i.state !== "excused");
    const complete = eligible.filter((i) => i.state === "done").length;
    return { items, total: items.length, eligible: eligible.length, complete, pct: eligible.length ? Math.round(complete / eligible.length * 1e3) / 10 : null };
  }
  function fitTasks(tasks, blocks, settings, tplKey) {
    var _a, _b, _c;
    const bufferReserve = (_c = (_b = settings.buffers) == null ? void 0 : _b[(_a = settings.templates[tplKey]) == null ? void 0 : _a.bufferKey]) != null ? _c : 0;
    const windows = blocks.filter((b) => b.supervised || b.buffer).map((b) => ({ id: b.id, title: b.title, start: b.start, cap: b.durMin, used: 0, items: [] }));
    let reserve = bufferReserve;
    for (const w of windows.filter((w2) => {
      var _a2;
      return (_a2 = blocks.find((b) => b.id === w2.id)) == null ? void 0 : _a2.buffer;
    })) {
      const r = Math.min(reserve, w.cap);
      w.reserved = r;
      w.cap -= r;
      reserve -= r;
    }
    const sorted = [...tasks].sort((a, b) => b.overdue - a.overdue || a.template.priority - b.template.priority || (a.period.due < b.period.due ? -1 : 1));
    const unplaced = [];
    for (const t of sorted) {
      const need = t.template.effortMin || 0;
      const w = windows.find((w2) => w2.cap - w2.used >= need);
      if (w) {
        w.used += need;
        w.items.push(t);
        t.window = w.id;
      } else unplaced.push(t);
    }
    const capacity = windows.reduce((s2, w) => s2 + w.cap, 0);
    const used = windows.reduce((s2, w) => s2 + w.used, 0);
    const waiting = tasks.reduce((s2, t) => s2 + (t.template.waitMin || 0), 0);
    return { windows, unplaced, capacity, used, waiting, bufferReserve };
  }

  // js/core/engine.js
  var OPEN_ORDER = (o) => !["shipped", "done", "cancelled"].includes(o.status);
  function actionableStudy(data2) {
    return (data2.assessments || []).filter((a) => !["done", "blocked"].includes(a.status)).sort((a, b) => (a.due || "9999") < (b.due || "9999") ? -1 : 1);
  }
  function actionableCars(data2) {
    const live2 = new Set((data2.vehicles || []).filter((v) => !["sold", "archived", "sourcing"].includes(v.status)).map((v) => v.id));
    return (data2.vehicleJobs || []).filter((j) => live2.has(j.vehicleId) && j.status === "todo" && !j.blocked && j.partsReady !== false && j.toolsReady !== false).sort((a, b) => {
      var _a, _b;
      return ((_a = a.order) != null ? _a : 99) - ((_b = b.order) != null ? _b : 99);
    });
  }
  function actionableBiz(data2, date) {
    const orders = (data2.orders || []).filter(OPEN_ORDER).sort((a, b) => (a.dueDate || "9999") < (b.dueDate || "9999") ? -1 : 1);
    const jobs = (data2.printJobs || []).filter((j) => ["queued", "failed"].includes(j.status));
    return { orders, jobs, dueToday: orders.filter((o) => o.dueDate && o.dueDate <= date) };
  }
  function selectEvening(date, settings, data2, override = {}) {
    var _a, _b, _c, _d, _e, _f, _g;
    const dk = DAY_KEYS[weekday(date)];
    const ev = settings.evening[dk] || { priorities: [] };
    const marks = override.missionMarks || {};
    const avail = settings.availability || {};
    const candidates = [];
    const prompts = [];
    for (const cat of ev.priorities) {
      const c = { cat, label: labelFor(cat, settings), status: "eligible", why: "", next: null };
      const mark = marks[cat];
      if (mark === "blocked" || mark === "notNeeded") {
        c.status = "ineligible";
        c.why = mark === "blocked" ? "Marked blocked today" : "Marked not needed today";
      } else if (cat === "date") {
        c.why = "Protected Sunday movie/date night \u2014 fixed.";
        c.status = "eligible";
      } else if (cat === "gaming") {
        c.why = "Protected Saturday gaming \u2014 scheduled downtime, no performance gate.";
      } else if (cat === "personal") {
        const p = (data2.projects || []).find((p2) => p2.status === "active");
        c.why = "Personal time is always available by owner choice.";
        c.next = p ? "Next: ".concat(p.name).concat(((_a = p.steps) == null ? void 0 : _a.find((s2) => !s2.done)) ? " \u2014 " + p.steps.find((s2) => !s2.done).text : "") : null;
      } else if (cat === "study") {
        const items = actionableStudy(data2);
        if (mark === "needed") {
          c.why = "Manually marked needed.";
          c.next = items[0] ? "".concat(items[0].title).concat(items[0].due ? " (due " + items[0].due + ")" : "") : null;
        } else if (avail.study === "unavailable") {
          c.status = "ineligible";
          c.why = "Study marked unavailable (e.g. between terms).";
        } else if (items.length) {
          c.why = "".concat(items.length, " actionable assessment(s) unfinished.");
          c.next = "".concat(items[0].title).concat(items[0].due ? " (due " + items[0].due + ")" : "");
        } else if (avail.study === "unknown") {
          c.status = "unknown";
          c.why = "Study workload unknown \u2014 set availability.";
          prompts.push(cat);
        } else {
          c.status = "ineligible";
          c.why = "No actionable study work entered.";
        }
      } else if (cat === "cars") {
        const jobs = actionableCars(data2);
        const blockedJobs = (data2.vehicleJobs || []).filter((j) => j.status === "todo" && (j.blocked || j.partsReady === false || j.toolsReady === false));
        if ((_b = override.flags) == null ? void 0 : _b.tooTired) {
          c.status = "ineligible";
          c.why = "Too tired to work safely on vehicles tonight.";
        } else if (mark === "needed") {
          c.why = "Manually marked needed.";
          c.next = ((_c = jobs[0]) == null ? void 0 : _c.title) || null;
        } else if (avail.cars === "unavailable") {
          c.status = "ineligible";
          c.why = "Car work marked unavailable.";
        } else if (jobs.length) {
          c.why = "".concat(jobs.length, " ready job(s): parts/tools available, not blocked.");
          c.next = jobs[0].title;
        } else if (blockedJobs.length) {
          c.status = "blocked";
          c.why = "All car jobs blocked (".concat(blockedJobs.length, ") \u2014 waiting on parts/tools/conditions.");
        } else if (avail.cars === "unknown" && !(data2.vehicles || []).length) {
          c.status = "unknown";
          c.why = "Car project status unknown \u2014 set availability or add a vehicle.";
          prompts.push(cat);
        } else {
          c.status = "ineligible";
          c.why = "No ready car job.";
        }
        if (c.status === "eligible") c.safety = "Quiet, safe tasks only at night. No noisy/hazardous work late; stop if too tired.";
      } else if (cat === "spe3dy") {
        const b = actionableBiz(data2, date);
        const n = b.orders.length + b.jobs.length;
        if (mark === "needed") {
          c.why = "Manually marked needed.";
        } else if (avail.spe3dy === "unavailable") {
          c.status = "ineligible";
          c.why = "Business marked unavailable.";
        } else if (n) {
          c.why = "".concat(b.orders.length, " open order(s), ").concat(b.jobs.length, " queued/failed print(s)").concat(b.dueToday.length ? ", ".concat(b.dueToday.length, " due today") : "", ".");
          c.next = b.dueToday[0] ? "Order due: ".concat(b.dueToday[0].title || b.dueToday[0].customer || "order") : ((_d = b.orders[0]) == null ? void 0 : _d.title) || ((_e = b.jobs[0]) == null ? void 0 : _e.title) || null;
        } else if (avail.spe3dy === "unknown") {
          c.status = "unknown";
          c.why = "Business workload unknown \u2014 set availability or add orders.";
          prompts.push(cat);
        } else {
          c.status = "ineligible";
          c.why = "No actionable business tasks.";
        }
      }
      candidates.push(c);
    }
    let selected = candidates.find((c) => c.status === "eligible");
    const reasons = [];
    if (selected) {
      const rank = candidates.indexOf(selected) + 1;
      reasons.push("Priority ".concat(rank, ": ").concat(selected.label, ". ").concat(selected.why));
      candidates.slice(0, rank - 1).forEach((c, i) => reasons.unshift("Skipped priority ".concat(i + 1, " (").concat(c.label, "): ").concat(c.why)));
    } else {
      selected = { cat: "recovery", label: MISSION_TYPES.recovery.label, status: "fallback", why: "All options blocked or unavailable \u2014 default to personal time / recovery or next-day preparation." };
      reasons.push(selected.why);
    }
    let warning = null;
    const auto = selected;
    if ((_f = override.eveningOverride) == null ? void 0 : _f.category) {
      const o = override.eveningOverride;
      if (auto && ((_g = MISSION_TYPES[auto.cat]) == null ? void 0 : _g.protected) && o.category !== auto.cat) warning = "Override replaces protected ".concat(auto.label, ". Only proceed by agreement.");
      selected = { cat: o.category, label: labelFor(o.category, settings), status: "override", why: "Manual override: ".concat(o.reason || "no reason given") };
      reasons.push(selected.why);
    }
    return { date, category: selected.cat, selected, auto: auto.cat, candidates, reasons, prompts: [...new Set(prompts)], warning };
  }

  // js/core/xp.js
  async function award(store, key, ruleKey, { date, label, xp: xp2, attr, source } = {}) {
    const rule = store.settings.xpRules[ruleKey] || { xp: 0, attr: "discipline", label: ruleKey };
    const amount = xp2 != null ? xp2 : rule.xp;
    if (!amount) return null;
    const ex = store.get("xpEvents", key);
    const ts = store.now();
    if (ex && !ex.reversed) return ex;
    const rec = ex ? { ...ex, reversed: false, history: [...ex.history || [], { ts, action: "restored" }] } : { id: key, rule: ruleKey, xp: amount, attr: attr || rule.attr, label: label || rule.label, date: date || store.today(), ts, source: source || null, reversed: false, history: [{ ts, action: "awarded" }] };
    if (!ex) rec.training = rec.date < store.settings.campaignStart;
    return store.put("xpEvents", rec);
  }
  async function reverse(store, key, why = "undo") {
    const ex = store.get("xpEvents", key);
    if (!ex || ex.reversed) return null;
    return store.put("xpEvents", { ...ex, reversed: true, history: [...ex.history || [], { ts: store.now(), action: "reversed", why }] });
  }
  var countTraining = false;
  var setCountTraining = (v) => {
    countTraining = !!v;
  };
  var activeEvents = (events, { includeTraining = countTraining } = {}) => events.filter((e) => !e.reversed && (includeTraining || !e.training));
  var trainingXp = (events) => events.filter((e) => !e.reversed && e.training).reduce((s2, e) => s2 + (e.xp || 0), 0);
  var allXp = (events) => activeEvents(events, { includeTraining: true }).reduce((s2, e) => s2 + (e.xp || 0), 0);
  var lifetimeXp = (events) => activeEvents(events).reduce((s2, e) => s2 + (e.xp || 0), 0);
  var levelFor = (xp2, per = 1e3) => 1 + Math.floor(Math.max(0, xp2) / per);
  function rankFor(level) {
    let r = RANKS[0][1];
    for (const [lv, name] of RANKS) if (level >= lv) r = name;
    return r;
  }
  function nextRank(level) {
    return RANKS.find(([lv]) => lv > level) || null;
  }
  function attributeXp(events) {
    const out = Object.fromEntries(ATTRIBUTES.map((a) => [a, 0]));
    for (const e of activeEvents(events)) out[e.attr] = (out[e.attr] || 0) + e.xp;
    return out;
  }
  var xpOnDate = (events, date) => activeEvents(events).filter((e) => e.date === date).reduce((s2, e) => s2 + e.xp, 0);
  var countRule = (events, rule) => activeEvents(events).filter((e) => e.rule === rule).length;
  function streak(today, firstUse, hit, excused2 = () => false) {
    let n = 0, d = today;
    if (!hit(d) && !excused2(d)) d = addDays(d, -1);
    while (d >= firstUse) {
      if (hit(d)) n++;
      else if (!excused2(d)) break;
      d = addDays(d, -1);
    }
    return n;
  }
  function evaluateAchievements(defs, awards, metrics) {
    const have = new Set(awards.map((a) => a.defId));
    return defs.filter((d) => {
      var _a;
      return !have.has(d.id) && ((_a = metrics(d.metric)) != null ? _a : 0) >= d.threshold;
    });
  }

  // js/core/calc.js
  var isNum = (v) => typeof v === "number" && !Number.isNaN(v);
  function toCents(input) {
    if (input === "" || input == null) return null;
    const n = Number(String(input).replace(/[$,\s]/g, ""));
    return Number.isFinite(n) ? Math.round(n * 100) : null;
  }
  function fmtMoney(cents, { unknown = "Unknown", sign = false } = {}) {
    if (!isNum(cents)) return unknown;
    const neg = cents < 0;
    const s2 = (Math.abs(cents) / 100).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return "".concat(neg ? "\u2212" : sign && cents > 0 ? "+" : "", "$").concat(s2);
  }
  var sum = (arr, f = (x) => x) => arr.reduce((s2, x) => s2 + (f(x) || 0), 0);
  function vehicleFinancials(v, expenses = [], sessions = []) {
    var _a;
    const exp = sum(expenses.filter((e) => e.vehicleId === v.id), (e) => e.cents);
    const loggedMin = sum(sessions.filter((s2) => s2.refType === "vehicle" && s2.refId === v.id), (s2) => s2.minutes);
    const hours = ((_a = v.manualHours) != null ? _a : 0) + loggedMin / 60;
    const purchase = isNum(v.purchaseCents) ? v.purchaseCents : null;
    const cost = purchase == null ? null : purchase + exp;
    const sold = v.status === "sold" && isNum(v.saleCents);
    const profit = sold && cost != null ? v.saleCents - cost : null;
    const roi = profit != null && cost > 0 ? profit / cost : null;
    const perHour = profit != null && hours > 0 ? profit / hours : null;
    const expectedProfit = !sold && isNum(v.plannedSaleCents) && cost != null ? v.plannedSaleCents - cost : null;
    return { expenses: exp, cost, hours, profit, roi, perHour, sold, expectedProfit, capitalTied: !sold && cost != null ? cost : 0 };
  }
  function carPortfolio(vehicles, expenses, sessions) {
    const rows = vehicles.map((v) => ({ v, f: vehicleFinancials(v, expenses, sessions) }));
    const sold = rows.filter((r) => r.f.sold && r.f.profit != null);
    const byMonth = {};
    for (const r of sold) {
      const k = (r.v.saleDate || "").slice(0, 7) || "unknown";
      byMonth[k] = byMonth[k] || { count: 0, profit: 0 };
      byMonth[k].count++;
      byMonth[k].profit += r.f.profit;
    }
    return {
      rows,
      capitalTied: sum(rows, (r) => r.f.capitalTied),
      realisedProfit: sold.length ? sum(sold, (r) => r.f.profit) : null,
      expectedProfit: sum(rows.filter((r) => !r.f.sold), (r) => r.f.expectedProfit),
      profitableCount: sold.filter((r) => r.f.profit > 0).length,
      soldCount: sold.length,
      byMonth
    };
  }
  var materialCents = (grams, costPerKgCents) => isNum(grams) && isNum(costPerKgCents) ? Math.round(grams / 1e3 * costPerKgCents) : null;
  var electricityCents = (kwh, tariffCentsPerKwh) => isNum(kwh) && isNum(tariffCentsPerKwh) ? Math.round(kwh * tariffCentsPerKwh) : null;
  function printJobCost(job, tariff) {
    const mat = materialCents(job.grams, job.costPerKgCents);
    const kwh = isNum(job.kwh) ? job.kwh : isNum(job.watts) && isNum(job.printMin) ? job.watts / 1e3 * (job.printMin / 60) : null;
    const elec = electricityCents(kwh, tariff);
    return { material: mat, electricity: elec, kwh, total: (mat != null ? mat : 0) + (elec != null ? elec : 0), complete: mat != null && elec != null };
  }
  function bizSummary({ orders = [], printJobs = [], bizExpenses = [], sessions = [] }, tariff, range = null) {
    const inR = (d) => !range || d && d >= range[0] && d <= range[1];
    const done = orders.filter((o) => ["shipped", "done"].includes(o.status) && inR(o.completedDate || o.dueDate));
    const revenue = sum(done, (o) => (o.priceCents || 0) * (o.qty || 1));
    const refunds = sum(orders.filter((o) => inR(o.refundDate || o.completedDate || o.dueDate)), (o) => o.refundCents);
    const fees = sum(done, (o) => (o.feesCents || 0) + (o.shippingCents || 0) + (o.packagingCents || 0));
    const jobs = printJobs.filter((j) => j.status !== "queued" && inR(j.date));
    const jobCosts = jobs.map((j) => printJobCost(j, tariff));
    const material = sum(jobCosts, (c) => c.material);
    const electricity = sum(jobCosts, (c) => c.electricity);
    const directExp = sum(bizExpenses.filter((e) => e.kind !== "overhead" && inR(e.date)), (e) => e.cents);
    const overhead = sum(bizExpenses.filter((e) => e.kind === "overhead" && inR(e.date)), (e) => e.cents);
    const directCosts = material + electricity + fees + directExp;
    const gross = revenue - refunds - directCosts;
    const net = gross - overhead;
    const printerHours = sum(jobs, (j) => j.printMin) / 60;
    const labourHours = sum(sessions.filter((s2) => s2.category === "spe3dy" && inR(s2.date)), (s2) => s2.minutes) / 60;
    return {
      revenue,
      refunds,
      fees,
      material,
      electricity,
      directExp,
      overhead,
      directCosts,
      gross,
      net,
      printerHours,
      labourHours,
      perPrinterHour: printerHours > 0 ? net / printerHours : null,
      perLabourHour: labourHours > 0 ? net / labourHours : null,
      electricityKnown: isNum(tariff),
      failed: printJobs.filter((j) => j.status === "failed" && inR(j.date)).length,
      orderCount: done.length
    };
  }
  function accountBalances(accounts, txs) {
    const bal = {};
    for (const a of accounts) bal[a.id] = isNum(a.openingCents) ? a.openingCents : null;
    const add = (id, d) => {
      var _a;
      if (!(id in bal)) return;
      bal[id] = ((_a = bal[id]) != null ? _a : 0) + d;
    };
    for (const t of txs) {
      const c = t.cents || 0;
      if (t.type === "income" || t.type === "refund") add(t.accountId, c);
      else if (t.type === "expense") add(t.accountId, -c);
      else if (t.type === "transfer") {
        add(t.accountId, -c);
        add(t.toAccountId, c);
      }
    }
    return bal;
  }
  function cashflow(txs, range = null, filter = () => true) {
    const inR = (d) => !range || d >= range[0] && d <= range[1];
    const rows = txs.filter((t) => inR(t.date) && filter(t));
    const income = sum(rows.filter((t) => t.type === "income"), (t) => t.cents);
    const expenses = sum(rows.filter((t) => t.type === "expense"), (t) => t.cents);
    const refunds = sum(rows.filter((t) => t.type === "refund"), (t) => t.cents);
    const byCat = {};
    for (const t of rows) {
      if (t.type === "expense") byCat[t.category || "Uncategorised"] = (byCat[t.category || "Uncategorised"] || 0) + t.cents;
      if (t.type === "refund") byCat[t.category || "Uncategorised"] = (byCat[t.category || "Uncategorised"] || 0) - t.cents;
    }
    return { income, expenses, refunds, netSpend: expenses - refunds, net: income - expenses + refunds, byCat, count: rows.length };
  }
  function netWorth(accounts, txs, debts) {
    const bal = accountBalances(accounts, txs);
    const known = Object.values(bal).filter(isNum);
    const assets = known.length ? known.reduce((a, b) => a + b, 0) : null;
    const liab = sum(debts.filter((d) => !d.paidOff), (d) => d.balanceCents);
    const unknownAccounts = Object.values(bal).filter((v) => !isNum(v)).length;
    return { assets, liabilities: liab, net: assets == null ? null : assets - liab, unknownAccounts };
  }
  function nextBillDate(bill, from) {
    if (!bill.nextDue) return null;
    let d = bill.nextDue;
    const step = { weekly: 7, fortnightly: 14 }[bill.freq];
    const addMonths = (s2, n) => {
      const [y, m, dd] = s2.split("-").map(Number);
      const t = new Date(Date.UTC(y, m - 1 + n, 1));
      const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
      return "".concat(t.getUTCFullYear(), "-").concat(String(t.getUTCMonth() + 1).padStart(2, "0"), "-").concat(String(Math.min(dd, last)).padStart(2, "0"));
    };
    let guard = 0;
    while (d < from && guard++ < 1e3) {
      if (step) {
        const t = new Date(Date.parse(d + "T00:00:00Z") + step * 864e5);
        d = t.toISOString().slice(0, 10);
      } else if (bill.freq === "monthly") d = addMonths(d, 1);
      else if (bill.freq === "quarterly") d = addMonths(d, 3);
      else if (bill.freq === "yearly") d = addMonths(d, 12);
      else break;
    }
    return d;
  }
  var MAC = ["kcal", "protein", "carbs", "fat", "fibre"];
  function recipeTotals(recipe, foods) {
    var _a, _b;
    const t = Object.fromEntries(MAC.map((k) => [k, 0]));
    let unknown = !((_a = recipe.ingredients) == null ? void 0 : _a.length);
    for (const ing of recipe.ingredients || []) {
      const f = foods.find((x) => x.id === ing.foodId);
      if (!f || !isNum(ing.grams)) {
        unknown = true;
        continue;
      }
      for (const k of MAC) {
        if (!isNum((_b = f.per100) == null ? void 0 : _b[k])) {
          if (k !== "fibre") unknown = true;
          continue;
        }
        t[k] += f.per100[k] * ing.grams / 100;
      }
    }
    const servings = isNum(recipe.yieldServings) && recipe.yieldServings > 0 ? recipe.yieldServings : null;
    const perServe = servings ? Object.fromEntries(MAC.map((k) => [k, t[k] / servings])) : null;
    const totalGrams = sum(recipe.ingredients || [], (i) => i.grams);
    return { total: t, perServe, servings, unknown, totalGrams };
  }
  function foodDayTotals(entries) {
    const t = Object.fromEntries([...MAC, "fruit", "veg", "alcoholKcal"].map((k) => [k, 0]));
    for (const e of entries) for (const k of Object.keys(t)) t[k] += e[k] || 0;
    return t;
  }
  function fluidTotals(entries) {
    const total = sum(entries, (e) => e.ml);
    const water = sum(entries.filter((e) => e.type === "water"), (e) => e.ml);
    return { total, water, other: total - water, count: entries.length };
  }
  function fastState(fast, now) {
    if (!fast) return null;
    const end = fast.endTs || null;
    const elapsed = (end || now) - fast.startTs;
    const plannedMs = (fast.plannedHours || 16) * 36e5;
    return { elapsed, plannedMs, plannedEndTs: fast.startTs + plannedMs, remaining: fast.startTs + plannedMs - now, active: !end, pct: Math.min(1, elapsed / plannedMs) };
  }
  function bmi(kg, cm) {
    return isNum(kg) && isNum(cm) && cm > 0 ? kg / (cm / 100) ** 2 : null;
  }
  function mifflin(kg, cm, age, sex = "male") {
    if (![kg, cm, age].every(isNum)) return null;
    return 10 * kg + 6.25 * cm - 5 * age + (sex === "female" ? -161 : 5);
  }
  function rollingAvg(points, days = 7) {
    return points.map((p, i) => {
      const win = points.filter((q) => q.date <= p.date && q.date > shift(p.date, -days));
      return { date: p.date, value: p.value, avg: win.reduce((s2, q) => s2 + q.value, 0) / win.length };
    });
  }
  function shift(d, n) {
    const t = new Date(Date.parse(d + "T00:00:00Z") + n * 864e5);
    return t.toISOString().slice(0, 10);
  }
  function progressionSuggestion(ex, lastSets, smallestIncrement) {
    const working = (lastSets || []).filter((s2) => s2.done && !s2.warmup);
    if (working.length < ex.sets) return { action: "hold", why: "Not enough completed working sets last session to judge." };
    const formIssue = working.some((s2) => s2.formIssue || isNum(s2.rir) && s2.rir < 0);
    if (formIssue) return { action: "reduce", why: "Form or recovery flagged \u2014 consider fewer reps or less weight." };
    const allTop = working.slice(0, ex.sets).every((s2) => isNum(s2.reps) && s2.reps >= ex.repMax);
    const load = Math.max(...working.map((s2) => s2.load || 0));
    if (allTop) {
      if (ex.unit === "sec") return { action: "increase", why: "All sets reached ".concat(ex.repMax, "s. Progress the variation or add load when ready.") };
      return { action: "increase", why: "All ".concat(ex.sets, " sets hit ").concat(ex.repMax, " reps. Suggest smallest available increase").concat(isNum(smallestIncrement) ? " (+".concat(smallestIncrement, " kg \u2192 ").concat(load + smallestIncrement, " kg)") : " (set equipment increments)", "."), load: isNum(smallestIncrement) ? load + smallestIncrement : null };
    }
    return { action: "hold", why: "Keep ".concat(load || "\u2014", " kg and build reps toward ").concat(ex.repMax, "."), load };
  }
  function personalRecords(workouts) {
    const pr = {};
    for (const w of workouts) for (const s2 of w.sets || []) {
      if (!s2.done || !isNum(s2.reps)) continue;
      const k = s2.exName;
      const vol = (s2.load || 0) * s2.reps;
      pr[k] = pr[k] || { maxLoad: 0, maxLoadDate: null, maxReps: 0, maxVol: 0, e1rm: 0 };
      const r = pr[k];
      if ((s2.load || 0) > r.maxLoad) {
        r.maxLoad = s2.load;
        r.maxLoadDate = w.date;
      }
      if (s2.reps > r.maxReps) r.maxReps = s2.reps;
      if (vol > r.maxVol) r.maxVol = vol;
      const e = s2.load ? s2.load * (1 + s2.reps / 30) : 0;
      if (e > r.e1rm) r.e1rm = Math.round(e * 10) / 10;
    }
    return pr;
  }
  function round(n, dp = 0) {
    if (!isNum(n)) return n;
    const f = 10 ** dp;
    return Math.round(n * f) / f;
  }

  // js/core/actions.js
  var Actions = class _Actions {
    constructor(store) {
      var _a;
      this.s = store;
      setCountTraining((_a = store.settings) == null ? void 0 : _a.countTrainingXp);
      store.on(() => {
        var _a2;
        return setCountTraining((_a2 = store.settings) == null ? void 0 : _a2.countTrainingXp);
      });
    }
    get settings() {
      return this.s.settings;
    }
    engineData() {
      const s2 = this.s;
      return { assessments: s2.all("assessments"), vehicles: s2.all("vehicles"), vehicleJobs: s2.all("vehicleJobs"), orders: s2.all("orders"), printJobs: s2.all("printJobs"), projects: s2.all("projects") };
    }
    override(date) {
      return this.s.get("dayOverrides", date) || null;
    }
    async setOverride(date, changes) {
      const ex = this.override(date) || { id: date, date, flags: {}, removedBlocks: [], blockEdits: {}, extraBlocks: [], missionMarks: {} };
      const next = { ...ex, ...changes, flags: { ...ex.flags, ...changes.flags || {} }, missionMarks: { ...ex.missionMarks, ...changes.missionMarks || {} } };
      await this.s.put("dayOverrides", next);
      await this.ensureDay(date);
      return next;
    }
    evening(date) {
      return selectEvening(date, this.settings, this.engineData(), this.override(date) || {});
    }
    plan(date) {
      const override = this.override(date);
      const events = this.s.all("calendarEvents").filter((e) => {
        var _a;
        return e.date === date || e.recurYearly && ((_a = e.date) == null ? void 0 : _a.slice(5)) === date.slice(5);
      });
      const selection = this.evening(date);
      return buildDay(date, this.settings, { override, events, selection, workoutKey: this.workoutKeyFor(date) });
    }
    /** Completed workouts as { date, key, ts }, from logged sessions and ticked workout blocks. */
    workoutHistory() {
      const out = this.s.where("workouts", (w) => w.status === "complete" && w.templateKey).map((w) => ({ date: w.date, key: w.templateKey, ts: w.endTs || w.startTs || 0 }));
      for (const o of this.s.where("occurrences", (o2) => o2.kind === "block" && o2.sourceId === "e_strength" && o2.status === "complete" && o2.workout)) out.push({ date: o.date, key: o.workout, ts: o.completedAt || 0 });
      return out;
    }
    /** Today's workout from the rotation (null when the rotation is switched off). */
    workoutKeyFor(date) {
      return rotationKeyFor(date, this.settings, this.workoutHistory());
    }
    /** The day's 100%: only the owner's chosen core goals count. Everything else is bonus. */
    core(date) {
      const occ = (id) => this.s.get("occurrences", "blk:".concat(date, ":").concat(id));
      const fromOcc = (o) => !o ? null : o.status === "complete" ? "done" : ["excused", "na", "deferred"].includes(o.status) ? "excused" : "open";
      const occs = this.dayOccurrences(date);
      const facts = {};
      facts.water = fluidTotals(this.fluidsOn(date)).total >= this.fluidTarget(date) ? "done" : "open";
      const wo = occ("e_strength");
      facts.workout = this.s.where("workouts", (w) => w.date === date && w.status === "complete").length ? "done" : fromOcc(wo) || "open";
      const morning = occs.filter((o) => o.kind === "block" && o.section === "morning");
      const mRel = morning.filter((o) => !["excused", "na", "deferred"].includes(o.status));
      facts.morning = morning.length && !mRel.length ? "excused" : mRel.length && mRel.every((o) => o.status === "complete") ? "done" : "open";
      facts.evening = fromOcc(occ("e_mission") || occ("e_date")) || "open";
      const bed = occs.find((o) => o.kind === "block" && o.xpRule === "bedtime");
      facts.bedtime = bed ? fromOcc(bed) : "excused";
      const c = coreStats(this.settings.coreGoals || [], facts);
      const all = this.stats(date);
      c.bonus = Math.max(0, all.complete - c.complete);
      c.all = all;
      return c;
    }
    /** Idempotently materialise today's occurrences. Never generates days before first use. */
    async ensureDay(date) {
      var _a, _b;
      if (this.settings.firstUseDate && date < this.settings.firstUseDate) return [];
      const plan = this.plan(date);
      const S = this.settings;
      const firstMin = date === S.firstUseDate && S.firstUseTs ? localMinutes(S.firstUseTs, S.tz) : null;
      for (const b of plan.blocks) {
        if (b.checkable === false) continue;
        if (firstMin != null && b.endMin <= firstMin && !b.autoStatus) b.autoStatus = { status: "na", reason: "Before first use" };
        const ex = this.s.get("occurrences", b.occId);
        const base = { id: b.occId, date, kind: "block", sourceId: b.id, title: b.title, cat: b.cat, start: b.start, end: b.end, durMin: b.durMin, section: b.section, xpRule: b.xp || null, mission: b.mission || null, workout: b.workout || null, protected: !!b.protected };
        if (!ex) await this.s.put("occurrences", { ...base, status: ((_a = b.autoStatus) == null ? void 0 : _a.status) || "scheduled", reason: ((_b = b.autoStatus) == null ? void 0 : _b.reason) || "" }, { silent: true });
        else {
          const upd = ex.status === "complete" ? {} : { title: base.title, start: base.start, end: base.end, durMin: base.durMin, cat: base.cat, mission: base.mission, workout: base.workout };
          if (b.autoStatus && ex.status === "scheduled") Object.assign(upd, { status: b.autoStatus.status, reason: b.autoStatus.reason });
          if (!b.autoStatus && ex.status === "excused" && ex.autoExcused) Object.assign(upd, { status: "scheduled", reason: "" });
          if (Object.keys(upd).length) await this.s.put("occurrences", { ...ex, ...upd, autoExcused: b.autoStatus ? true : ex.autoExcused }, { silent: true });
        }
      }
      const planIds = new Set(plan.blocks.map((b) => b.occId));
      for (const o of this.s.where("occurrences", (o2) => o2.date === date && o2.kind === "block" && !planIds.has(o2.id) && o2.status === "scheduled" && !o2.elapsedMs)) await this.s.remove("occurrences", o.id);
      const tasks = tasksForDate(this.s.all("taskTemplates"), date, this.settings, (id) => this.s.get("occurrences", id));
      for (const t of tasks) {
        if (t.isCarry) continue;
        const ex = this.s.get("occurrences", t.occId);
        if (ex) {
          if (ex.date < date && ["scheduled", "active", "overdue"].includes(ex.status)) await this.s.put("occurrences", { ...ex, date, due: t.period.due }, { silent: true });
          continue;
        }
        await this.s.ensure("occurrences", { id: t.occId, date, kind: "task", sourceId: t.template.id, title: t.template.title, cat: t.template.cat || "household", durMin: t.template.effortMin || 0, periodKey: t.period.key, due: t.period.due, status: "scheduled", xpRule: t.template.xp || t.template.xpRule || "chore", start: t.template.time || null });
      }
      return this.dayOccurrences(date);
    }
    dayOccurrences(date) {
      return this.s.where("occurrences", (o) => o.date === date).sort((a, b) => (a.start || "99") < (b.start || "99") ? -1 : 1);
    }
    /** Open recurring tasks visible today (includes carried items from earlier periods). */
    todaysTasks(date) {
      return tasksForDate(this.s.all("taskTemplates"), date, this.settings, (id) => this.s.get("occurrences", id)).map((t) => ({ ...t, occ: this.s.get("occurrences", t.occId) }));
    }
    /** Daily execution: periodic tasks only count once due (or if completed that day). */
    static countable(o) {
      return !(o.kind === "task" && o.due && o.due > o.date && o.status !== "complete");
    }
    stats(date) {
      return dayStats(this.dayOccurrences(date).filter(_Actions.countable));
    }
    xpKeyFor(o) {
      if (o.workout) return { key: "strength:".concat(o.date), rule: "strength" };
      if (o.mission) {
        const m = MISSION_TYPES[o.mission];
        return (m == null ? void 0 : m.xp) ? { key: "mission:".concat(o.date), rule: m.xp } : null;
      }
      if (!o.xpRule) return null;
      if (o.kind === "task") return { key: "task:".concat(o.id), rule: o.xpRule };
      return { key: "".concat(o.xpRule, ":").concat(o.date), rule: o.xpRule };
    }
    async setStatus(occId, status, reason = "") {
      const o = this.s.get("occurrences", occId);
      if (!o) throw new Error("No occurrence " + occId);
      const ts = this.s.now();
      const upd = { ...o, status, reason, autoExcused: false };
      if (status === "complete") upd.completedAt = ts;
      else upd.completedAt = null;
      if (o.timerStartTs && status !== "active") {
        upd.elapsedMs = (o.elapsedMs || 0) + (ts - o.timerStartTs);
        upd.timerStartTs = null;
      }
      await this.s.put("occurrences", upd);
      const k = this.xpKeyFor(upd);
      if (k) {
        if (status === "complete") await award(this.s, k.key, k.rule, { date: o.date, label: o.title, source: occId });
        else await reverse(this.s, k.key);
      }
      if (o.section === "morning") await this.checkMorning(o.date);
      await this.checkAchievements();
      return upd;
    }
    async toggle(occId) {
      const o = this.s.get("occurrences", occId);
      return this.setStatus(occId, o.status === "complete" ? "scheduled" : "complete");
    }
    /** One tap for the whole morning routine: ticks every open morning block (or un-ticks them all). */
    async setMorning(date, done) {
      await this.ensureDay(date);
      for (const o of this.dayOccurrences(date).filter((x) => x.kind === "block" && x.section === "morning")) {
        if (done && !["complete", "excused", "na", "deferred"].includes(o.status)) await this.setStatus(o.id, "complete");
        if (!done && o.status === "complete") await this.setStatus(o.id, "scheduled");
      }
    }
    async checkMorning(date) {
      const m = this.dayOccurrences(date).filter((o) => o.section === "morning" && o.kind === "block");
      const relevant = m.filter((o) => !["excused", "na", "deferred"].includes(o.status));
      const done = relevant.length > 0 && relevant.every((o) => o.status === "complete");
      if (done) await award(this.s, "morning:".concat(date), "morning", { date });
      else await reverse(this.s, "morning:".concat(date));
    }
    async startTimer(occId) {
      const o = this.s.get("occurrences", occId);
      if (o.timerStartTs) return o;
      return this.s.put("occurrences", { ...o, timerStartTs: this.s.now(), status: o.status === "complete" ? o.status : "active", startedAt: o.startedAt || this.s.now() });
    }
    async stopTimer(occId) {
      const o = this.s.get("occurrences", occId);
      if (!o.timerStartTs) return o;
      return this.s.put("occurrences", { ...o, elapsedMs: (o.elapsedMs || 0) + (this.s.now() - o.timerStartTs), timerStartTs: null, status: o.status === "active" ? "scheduled" : o.status });
    }
    /** Reschedule: original marked 'deferred' (compliant change), a one-off task is created on the target date. */
    async reschedule(occId, toDate, toTime, reason) {
      const o = this.s.get("occurrences", occId);
      const tpl = { id: "once_" + uid(), title: o.title, cat: o.cat, area: "personal", freq: { type: "once", date: toDate }, time: toTime || null, priority: 2, effortMin: o.durMin || 15, owner: "mine", active: true, xpRule: o.xpRule || "block", carry: "rollForward", notes: "Rescheduled from ".concat(o.date).concat(reason ? ": " + reason : ""), fromOcc: occId };
      await this.s.batch([{ coll: "taskTemplates", put: tpl }, { coll: "occurrences", put: { ...o, status: "deferred", reason: reason || "Rescheduled", deferredTo: toDate } }]);
      const k = this.xpKeyFor(o);
      if (k) await reverse(this.s, k.key, "rescheduled");
      if (toDate === this.s.today()) await this.ensureDay(toDate);
      return tpl;
    }
    // ---------- Hydration ----------
    fluidTarget(date) {
      var _a, _b;
      return (_b = (_a = this.settings.fluidOverrides) == null ? void 0 : _a[date]) != null ? _b : this.settings.targets.fluidMl;
    }
    fluidsOn(date) {
      return this.s.where("fluids", (f) => f.date === date).sort((a, b) => a.ts - b.ts);
    }
    async addFluid(ml, type = "water", ts = this.s.now()) {
      const date = localDate(ts, this.settings.tz);
      const seq = this.s.all("fluids").reduce((m, f) => Math.max(m, f.seq || 0), 0) + 1;
      const r = await this.s.put("fluids", { date, ts, ml: Math.round(ml), type, seq });
      await this.checkHydration(date);
      return r;
    }
    async undoFluid(date = this.s.today()) {
      const list = this.fluidsOn(date);
      const last = list.sort((a, b) => (b.seq || 0) - (a.seq || 0) || b.createdAt - a.createdAt)[0];
      if (!last) return null;
      await this.s.remove("fluids", last.id);
      await this.checkHydration(date);
      return last;
    }
    async editFluid(id, changes) {
      const r = await this.s.patch("fluids", id, changes);
      await this.checkHydration(r.date);
      return r;
    }
    async deleteFluid(id) {
      const r = this.s.get("fluids", id);
      await this.s.remove("fluids", id);
      await this.checkHydration(r.date);
    }
    async checkHydration(date) {
      const t = fluidTotals(this.fluidsOn(date)).total;
      if (t >= this.fluidTarget(date)) await award(this.s, "hydration:".concat(date), "hydration", { date });
      else await reverse(this.s, "hydration:".concat(date), "below target after edit");
      await this.checkAchievements();
    }
    // ---------- Nutrition ----------
    foodOn(date) {
      return this.s.where("foodEntries", (f) => f.date === date);
    }
    async addFood(entry) {
      const r = await this.s.put("foodEntries", entry);
      await this.checkNutrition(entry.date);
      return r;
    }
    async deleteFood(id) {
      const r = this.s.get("foodEntries", id);
      await this.s.remove("foodEntries", id);
      await this.checkNutrition(r.date);
    }
    async checkNutrition(date) {
      const t = foodDayTotals(this.foodOn(date));
      if (this.settings.targets.protein && t.protein >= this.settings.targets.protein) await award(this.s, "nutrition:".concat(date), "nutrition", { date });
      else await reverse(this.s, "nutrition:".concat(date));
    }
    // ---------- Fasting ----------
    activeFast() {
      return this.s.where("fasts", (f) => !f.endTs).sort((a, b) => b.startTs - a.startTs)[0] || null;
    }
    async startFast(startTs = this.s.now(), plannedHours = this.settings.targets.fastHours) {
      const a = this.activeFast();
      if (a) return a;
      return this.s.put("fasts", { startTs, plannedHours, date: localDate(startTs, this.settings.tz) });
    }
    async endFast(endTs = this.s.now()) {
      const a = this.activeFast();
      if (!a) return null;
      return this.s.put("fasts", { ...a, endTs });
    }
    /** Planned fast starting at local time on date (e.g. 19:45) — real elapsed time, DST-safe. */
    plannedFastWindow(date) {
      const f = this.settings.fasting;
      const start = zonedTs(date, f.plannedStart, this.settings.tz);
      const nextDay = addDays(date, 1);
      const fri = new Date(Date.parse(nextDay + "T00:00:00Z")).getUTCDay() === 5;
      const endLocal = fri && f.fridayFirstMeal ? f.fridayFirstMeal : f.plannedEnd;
      const end = zonedTs(nextDay, endLocal, this.settings.tz);
      return { start, end, hours: (end - start) / 36e5, endLocal };
    }
    // ---------- Training ----------
    async completeWorkout(id) {
      const w = this.s.get("workouts", id);
      const done = await this.s.put("workouts", { ...w, status: "complete", endTs: w.endTs || this.s.now() });
      await award(this.s, "strength:".concat(w.date), "strength", { date: w.date, label: "Strength: ".concat(w.name), source: id });
      const occ = this.s.get("occurrences", "blk:".concat(w.date, ":e_strength"));
      if (occ && (occ.status !== "complete" || occ.workout !== w.templateKey)) await this.s.put("occurrences", { ...occ, status: "complete", completedAt: occ.completedAt || this.s.now(), workout: w.templateKey, title: "Workout: ".concat(w.name) });
      await this.checkAchievements();
      return done;
    }
    // ---------- Cars ----------
    async markVehicleSold(id, saleCents, saleDate) {
      const v = await this.s.patch("vehicles", id, { status: "sold", saleCents, saleDate });
      const f = vehicleFinancials(v, this.s.all("vehicleExpenses"), this.s.all("sessions"));
      if (f.profit > 0) await award(this.s, "carSale:".concat(id), "carSale", { date: saleDate, label: "Sold ".concat(v.label || v.make || "vehicle") });
      else await reverse(this.s, "carSale:".concat(id), "not profitable");
      await this.checkAchievements();
      return { v, f };
    }
    // ---------- Sessions (evening missions, study, work) ----------
    async logSession(s2) {
      const rec = await this.s.put("sessions", { minutes: 0, ...s2 });
      return rec;
    }
    // ---------- Achievements ----------
    metric(m) {
      const ev = this.s.all("xpEvents");
      if (m.startsWith("xp:")) return countRule(ev, m.slice(3));
      switch (m) {
        case "debtsPaid":
          return this.s.where("debts", (d) => d.paidOff).length;
        case "profitableCars":
          return this.s.all("vehicles").filter((v) => {
            const f = vehicleFinancials(v, this.s.all("vehicleExpenses"), this.s.all("sessions"));
            return f.sold && f.profit > 0;
          }).length;
        case "bizGoal": {
          const g = this.settings.finance.spe3dyProfitGoalCents;
          if (g == null) return 0;
          const b = bizSummary({ orders: this.s.all("orders"), printJobs: this.s.all("printJobs"), bizExpenses: this.s.all("bizExpenses"), sessions: this.s.all("sessions") }, this.settings.finance.tariffCentsPerKwh);
          return b.net >= g ? 1 : 0;
        }
        case "adventures":
          return this.s.where("familyActivities", (a) => a.adventure).length;
        case "degree":
          return this.settings.degreeComplete ? 1 : 0;
        case "annualReview":
          return this.s.where("reviews", (r) => r.type === "annual").length;
        case "perfectDays": {
          const days = new Set(this.s.all("occurrences").map((o) => o.date));
          let n = 0;
          for (const d of days) {
            const st = this.core(d);
            if (st.pct === 100 && st.eligible >= 3) n++;
          }
          return n;
        }
        case "sessionsLogged":
          return this.s.all("sessions").length;
        case "workoutsLogged":
          return this.s.where("workouts", (w) => w.status === "complete").length;
        default:
          return 0;
      }
    }
    async checkAchievements() {
      const newly = evaluateAchievements(this.s.all("achievementDefs"), this.s.all("achievementAwards"), (m) => this.metric(m));
      for (const d of newly) await this.s.put("achievementAwards", { id: "ach_" + d.id, defId: d.id, ts: this.s.now(), date: this.s.today() });
      return newly;
    }
  };

  // js/ui/ctx.js
  var app = {
    store: null,
    actions: null,
    route: { path: "today", parts: [] },
    ui: {},
    // transient UI state per view (selected tabs etc.)
    render: () => {
    },
    go: (path) => {
      location.hash = "#/" + path;
    },
    get settings() {
      return this.store.settings;
    },
    get today() {
      return this.store.today();
    }
  };

  // js/ui/dom.js
  function h(tag, props, ...kids) {
    const el2 = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") el2.className = v;
      else if (k === "style" && typeof v === "object") Object.assign(el2.style, v);
      else if (k.startsWith("on") && typeof v === "function") el2.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "html") el2.innerHTML = v;
      else if (k in el2 && !k.startsWith("aria") && !k.startsWith("data") && k !== "list" && k !== "role") {
        try {
          el2[k] = v;
        } catch {
          el2.setAttribute(k, v);
        }
      } else el2.setAttribute(k, v === true ? "" : v);
    }
    append(el2, kids);
    return el2;
  }
  function append(el2, kids) {
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el2.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
  }
  var svgNS = "http://www.w3.org/2000/svg";
  function s(tag, attrs = {}, ...kids) {
    const el2 = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) el2.setAttribute(k, v);
    append(el2, kids);
    return el2;
  }
  var audioCtx;
  function beep(kind = "ok", enabled = true) {
    if (!enabled) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const f = { ok: [660, 990], xp: [880, 1320], warn: [330, 220], timer: [990, 660, 990] }[kind] || [600];
      o.type = "square";
      g.gain.value = 0.04;
      o.connect(g);
      g.connect(audioCtx.destination);
      const t = audioCtx.currentTime;
      f.forEach((hz, i) => o.frequency.setValueAtTime(hz, t + i * 0.09));
      g.gain.exponentialRampToValueAtTime(1e-4, t + f.length * 0.09 + 0.1);
      o.start(t);
      o.stop(t + f.length * 0.09 + 0.12);
    } catch {
    }
  }
  function toast(msg, { action, onAction, ms = 3500 } = {}) {
    const box = document.getElementById("toasts");
    const t = h("div", { class: "toast", role: "status" }, h("div", { class: "grow" }, msg), action && h("button", { class: "btn sm", onclick: () => {
      onAction == null ? void 0 : onAction();
      t.remove();
    } }, action));
    box.append(t);
    setTimeout(() => t.remove(), ms);
  }
  function xpFloat(amount, x, y) {
    if (!amount) return;
    const el2 = h("div", { class: "xpfloat", style: { left: (x || innerWidth / 2) + "px", top: (y || innerHeight / 2) + "px" } }, "+".concat(amount, " XP"));
    document.body.append(el2);
    setTimeout(() => el2.remove(), 1e3);
  }
  function sheet(title, body2, { actions = [], onClose, wide } = {}) {
    const prev = document.activeElement;
    const close = () => {
      var _a;
      scrim.remove();
      document.removeEventListener("keydown", onKey);
      onClose == null ? void 0 : onClose();
      (_a = prev == null ? void 0 : prev.focus) == null ? void 0 : _a.call(prev);
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    const panel = h(
      "div",
      { class: "sheet", role: "dialog", "aria-modal": "true", "aria-label": title, style: wide ? { maxWidth: "860px" } : null },
      h("div", { class: "grab" }),
      h("header", null, h("h3", null, title), h("button", { class: "iconbtn", "aria-label": "Close", onclick: close }, "\u2715")),
      body2,
      actions.length ? h("div", { class: "actions" }, actions.map((a) => h("button", { class: "btn ".concat(a.kind || ""), onclick: async () => {
        var _a;
        const r = await ((_a = a.onClick) == null ? void 0 : _a.call(a));
        if (r !== false) close();
      } }, a.label))) : null
    );
    const scrim = h("div", { class: "scrim", onclick: (e) => {
      if (e.target === scrim) close();
    } }, panel);
    document.body.append(scrim);
    document.addEventListener("keydown", onKey);
    setTimeout(() => {
      var _a, _b;
      return (_b = (_a = panel.querySelector("input,select,textarea,button:not(.iconbtn)")) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a, { preventScroll: true });
    }, 50);
    return { close, panel };
  }
  function confirmDialog(title, text, { ok = "Confirm", danger = false } = {}) {
    return new Promise((resolve) => {
      let done = false;
      sheet(title, h("p", { class: "muted" }, text), {
        actions: [{ label: "Cancel", onClick: () => {
          done = true;
          resolve(false);
        } }, { label: ok, kind: danger ? "danger" : "primary", onClick: () => {
          done = true;
          resolve(true);
        } }],
        onClose: () => {
          if (!done) resolve(false);
        }
      });
    });
  }
  function formEl(fields, rec = {}, ctx = {}) {
    const form = h("form", { class: "form", onsubmit: (e) => e.preventDefault() });
    for (const f of fields) {
      if (f.type === "heading") {
        form.append(h("h2", { class: "h" }, f.label));
        continue;
      }
      const v = rec[f.key] !== void 0 ? rec[f.key] : typeof f.default === "function" ? f.default() : f.default;
      let input;
      const id = "f_" + f.key + "_" + Math.random().toString(36).slice(2, 6);
      switch (f.type) {
        case "textarea":
          input = h("textarea", { id, name: f.key, placeholder: f.placeholder || "" }, v != null ? v : "");
          break;
        case "select":
        case "ref": {
          const opts = typeof f.options === "function" ? f.options(ctx) : f.options;
          input = h(
            "select",
            { id, name: f.key },
            f.required ? null : h("option", { value: "" }, f.emptyLabel || "\u2014"),
            opts.map((o) => {
              const [val, lab] = Array.isArray(o) ? o : [o, o];
              return h("option", { value: val, selected: String(v) === String(val) }, lab);
            })
          );
          break;
        }
        case "toggle":
          input = h("input", { id, name: f.key, type: "checkbox", class: "tog", checked: !!v });
          break;
        case "money":
          input = h("input", { id, name: f.key, type: "text", inputmode: "decimal", placeholder: f.placeholder || "Unknown", value: isNum(v) ? (v / 100).toFixed(2) : "" });
          break;
        case "number":
          input = h("input", { id, name: f.key, type: "number", inputmode: "decimal", step: f.step || "any", placeholder: f.placeholder || (f.nullable === false ? "" : "Unset"), value: v != null ? v : "" });
          break;
        case "multi": {
          const opts = typeof f.options === "function" ? f.options(ctx) : f.options;
          const cur = new Set((v || []).map(String));
          input = h("div", { class: "chips", "data-multi": f.key }, opts.map((o) => {
            const [val, lab] = Array.isArray(o) ? o : [o, o];
            const b = h("button", { type: "button", class: "chip", "data-val": val, "aria-pressed": cur.has(String(val)) ? "true" : "false", onclick: () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true") }, lab);
            return b;
          }));
          break;
        }
        default:
          input = h("input", { id, name: f.key, type: f.type || "text", value: v != null ? v : "", placeholder: f.placeholder || "", step: f.step });
      }
      input.dataset.type = f.type || "text";
      input.dataset.key = f.key;
      if (f.type === "toggle") form.append(h("label", { class: "togrow", for: id }, h("div", null, f.label, f.hint && h("div", { class: "hint tiny dim" }, f.hint)), input));
      else form.append(h("label", { class: "field", for: id }, h("span", null, f.label, f.required ? " *" : ""), input, f.hint && h("span", { class: "hint" }, f.hint)));
    }
    return form;
  }
  function readForm(form, fields) {
    const out = {};
    const errors = [];
    for (const f of fields) {
      if (f.type === "heading") continue;
      if (f.type === "multi") {
        out[f.key] = [...form.querySelectorAll('[data-multi="'.concat(f.key, '"] .chip[aria-pressed="true"]'))].map((b) => f.numeric ? Number(b.dataset.val) : b.dataset.val);
        continue;
      }
      const el2 = form.querySelector('[data-key="'.concat(f.key, '"]'));
      if (!el2) continue;
      let v;
      if (f.type === "toggle") v = el2.checked;
      else if (f.type === "number") v = el2.value === "" ? null : Number(el2.value);
      else if (f.type === "money") {
        v = toCents(el2.value);
        if (el2.value.trim() && v == null) errors.push("".concat(f.label, ": invalid amount"));
      } else v = el2.value === "" ? f.type === "text" || f.type === "textarea" || !f.type ? "" : null : el2.value;
      if (f.numericSelect && v != null) v = Number(v);
      if (f.required && (v == null || v === "")) errors.push("".concat(f.label, " is required"));
      if (f.type === "number" && v != null && Number.isNaN(v)) errors.push("".concat(f.label, ": not a number"));
      if (f.type === "number" && v != null && f.min != null && v < f.min) errors.push("".concat(f.label, ": minimum ").concat(f.min));
      out[f.key] = v;
    }
    return { values: out, errors };
  }
  function formSheet(title, fields, rec, onSave, { onDelete, extra, ctx } = {}) {
    const form = formEl(fields, rec || {}, ctx);
    const err = h("div", { class: "badc small", role: "alert" });
    const actions = [];
    if (onDelete) actions.push({ label: "Delete", kind: "danger", onClick: async () => {
      if (await confirmDialog("Delete record?", "This removes it permanently from this device. Export a backup first if unsure.", { ok: "Delete", danger: true })) {
        await onDelete();
        return true;
      }
      return false;
    } });
    actions.push({ label: "Save", kind: "primary", onClick: async () => {
      const { values, errors } = readForm(form, fields);
      if (errors.length) {
        err.textContent = errors.join(" \xB7 ");
        return false;
      }
      await onSave(values);
      toast("Saved");
    } });
    return sheet(title, h("div", null, extra, form, err), { actions });
  }
  function ring(pct, label, sub, color = "var(--accent)", size = 112) {
    const r = size / 2 - 8, c = 2 * Math.PI * r, p = pct == null ? 0 : Math.max(0, Math.min(1, pct / 100));
    return h(
      "div",
      { class: "ring", style: { width: size + "px", height: size + "px" } },
      s(
        "svg",
        { width: size, height: size, viewBox: "0 0 ".concat(size, " ").concat(size), "aria-hidden": "true" },
        s("circle", { cx: size / 2, cy: size / 2, r, fill: "none", stroke: "var(--line)", "stroke-width": 9 }),
        s("circle", { cx: size / 2, cy: size / 2, r, fill: "none", stroke: color, "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "".concat(c * p, " ").concat(c) })
      ),
      h("div", { class: "c" }, h("div", null, h("div", { class: "big", style: { fontSize: size > 100 ? "28px" : "20px" } }, label), sub && h("div", { class: "tiny muted" }, sub)))
    );
  }
  function bar(pct, cls = "") {
    return h("div", { class: "bar " + cls, role: "progressbar", "aria-valuenow": Math.round(pct || 0), "aria-valuemin": 0, "aria-valuemax": 100 }, h("i", { style: { width: Math.max(0, Math.min(100, pct || 0)) + "%" } }));
  }
  function chart(series, { type = "line", height = 160, yFmt = (v) => v, title = "Chart", target } = {}) {
    const pts = series.flatMap((sr) => sr.points);
    if (!pts.length) return h("div", { class: "empty small" }, h("span", { class: "ic" }, "\u{1F4C9}"), "Insufficient data yet.");
    const W = 320, H = height, P2 = { l: 34, r: 8, t: 10, b: 22 };
    const labels = [...new Set(pts.map((p) => p.x))];
    const ys = pts.map((p) => p.y).filter(isNum).concat(target != null ? [target] : []);
    let min = Math.min(0, ...ys), max = Math.max(...ys, 1);
    if (type === "line" && ys.length) {
      min = Math.min(...ys);
      max = Math.max(...ys);
      const pad2 = (max - min) * 0.15 || 1;
      min -= pad2;
      max += pad2;
    }
    const X = (i) => P2.l + (labels.length === 1 ? (W - P2.l - P2.r) / 2 : i * (W - P2.l - P2.r) / (labels.length - 1));
    const Y = (v) => P2.t + (1 - (v - min) / (max - min || 1)) * (H - P2.t - P2.b);
    const g = s("svg", { class: "chart", viewBox: "0 0 ".concat(W, " ").concat(H), role: "img", "aria-label": title });
    const grid = s("g", { class: "grid" });
    for (let i = 0; i <= 3; i++) {
      const v = min + (max - min) * i / 3;
      grid.append(s("line", { x1: P2.l, x2: W - P2.r, y1: Y(v), y2: Y(v) }), s("text", { x: 2, y: Y(v) + 3 }, String(yFmt(Math.round(v * 10) / 10))));
    }
    g.append(grid);
    if (target != null) g.append(s("line", { x1: P2.l, x2: W - P2.r, y1: Y(target), y2: Y(target), stroke: "var(--ok)", "stroke-dasharray": "4 3" }));
    const step = Math.ceil(labels.length / 6);
    labels.forEach((l, i) => {
      if (i % step === 0 || i === labels.length - 1) g.append(s("text", { x: X(i), y: H - 6, "text-anchor": "middle" }, String(l).slice(5) || l));
    });
    series.forEach((sr, si) => {
      const color = sr.color || "var(--accent)";
      if (type === "bar") {
        const bw = Math.max(3, (W - P2.l - P2.r) / labels.length * 0.7 / series.length);
        sr.points.forEach((p) => {
          const i = labels.indexOf(p.x);
          if (!isNum(p.y)) return;
          const x = X(i) - bw * series.length / 2 + si * bw;
          g.append(s("rect", { x, y: Math.min(Y(p.y), Y(0)), width: bw, height: Math.abs(Y(0) - Y(p.y)), fill: color, rx: 2 }));
        });
      } else {
        const d = sr.points.filter((p) => isNum(p.y)).map((p, i) => "".concat(i ? "L" : "M").concat(X(labels.indexOf(p.x)), ",").concat(Y(p.y))).join("");
        g.append(s("path", { d, fill: "none", stroke: color, "stroke-width": 2, "stroke-linejoin": "round" }));
        sr.points.forEach((p) => isNum(p.y) && g.append(s("circle", { cx: X(labels.indexOf(p.x)), cy: Y(p.y), r: 2.5, fill: color })));
      }
    });
    const table = h("details", { class: "tiny muted" }, h("summary", null, "Data table"), h("div", { class: "tablewrap" }, h(
      "table",
      { class: "t" },
      h("tr", null, h("th", null, "Label"), series.map((sr) => h("th", { class: "n" }, sr.name || "Value"))),
      labels.map((l) => h("tr", null, h("td", null, l), series.map((sr) => {
        const p = sr.points.find((q) => q.x === l);
        return h("td", { class: "n" }, p && isNum(p.y) ? yFmt(p.y) : "\u2014");
      })))
    )));
    const legend = series.length > 1 ? h("div", { class: "row wrap tiny muted" }, series.map((sr) => h("span", { class: "row" }, h("i", { style: { width: "10px", height: "10px", borderRadius: "3px", background: sr.color || "var(--accent)", display: "inline-block" } }), sr.name))) : null;
    return h("div", null, legend, g, table);
  }
  function empty(icon, text, btn) {
    return h("div", { class: "empty" }, h("span", { class: "ic" }, icon), h("div", null, text), btn);
  }
  function money(c, opts) {
    return fmtMoney(c, opts);
  }
  function seg(options, value, onChange, { label } = {}) {
    return h("div", { class: "seg", role: "group", "aria-label": label || "Options" }, options.map(([v, l]) => h("button", { type: "button", "aria-pressed": String(v === value), onclick: () => onChange(v) }, l)));
  }
  async function readPhoto(file, max = 1280) {
    const url = await new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = rej;
      r.readAsDataURL(file);
    });
    const img = await new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k);
    c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.82);
  }

  // js/core/backup.js
  function makeSnapshot(store, { includePhotos = true } = {}) {
    const collections = {};
    for (const c of COLLECTIONS) {
      let rows = store.all(c);
      if (c === "attachments" && !includePhotos) rows = [];
      collections[c] = rows;
    }
    return { app: APP_ID, kind: "backup", schemaVersion: SCHEMA_VERSION, exportedAt: new Date(store.now()).toISOString(), includesPhotos: includePhotos, settings: store.settings, collections };
  }
  function validateSnapshot(obj) {
    const errors = [];
    if (!obj || typeof obj !== "object") return { ok: false, errors: ["File is not a JSON object."] };
    if (obj.app !== APP_ID) errors.push("Not a PROJECT 2027 file (missing app id).");
    if (obj.kind === "preset") return { ok: errors.length === 0, errors, preset: true };
    if (typeof obj.schemaVersion !== "number") errors.push("Missing schemaVersion.");
    else if (obj.schemaVersion > SCHEMA_VERSION) errors.push("Backup is from a newer app version (schema ".concat(obj.schemaVersion, "); update the app first."));
    if (!obj.collections || typeof obj.collections !== "object") errors.push("Missing collections.");
    else {
      for (const [c, rows] of Object.entries(obj.collections)) {
        if (!COLLECTIONS.includes(c)) {
          errors.push('Unknown collection "'.concat(c, '" (will be ignored).'));
          continue;
        }
        if (!Array.isArray(rows)) {
          errors.push("Collection ".concat(c, " is not an array."));
          continue;
        }
        const bad = rows.filter((r) => !r || typeof r !== "object" || typeof r.id !== "string");
        if (bad.length) errors.push("".concat(c, ": ").concat(bad.length, " record(s) without a valid id."));
        const ids = /* @__PURE__ */ new Set();
        let dup = 0;
        rows.forEach((r) => {
          if (ids.has(r == null ? void 0 : r.id)) dup++;
          ids.add(r == null ? void 0 : r.id);
        });
        if (dup) errors.push("".concat(c, ": ").concat(dup, " duplicate id(s)."));
      }
    }
    const fatal = errors.filter((e) => !e.includes("will be ignored"));
    return { ok: fatal.length === 0, errors };
  }
  function previewImport(store, snap) {
    var _a;
    const rows = [];
    for (const c of COLLECTIONS) {
      const inc = ((_a = snap.collections) == null ? void 0 : _a[c]) || [];
      const cur = store.all(c);
      const curIds = new Set(cur.map((r) => r.id));
      const newCount = inc.filter((r) => !curIds.has(r.id)).length;
      rows.push({ coll: c, current: cur.length, incoming: inc.length, new: newCount, overlapping: inc.length - newCount });
    }
    return rows.filter((r) => r.current || r.incoming);
  }
  function migrateSnapshot(snap) {
    const s2 = structuredClone(snap);
    for (const c of COLLECTIONS) s2.collections[c] = s2.collections[c] || [];
    return s2;
  }
  var esc = (v) => {
    if (v == null) return "";
    if (typeof v === "object") v = JSON.stringify(v);
    const s2 = String(v);
    return /[",\n\r]/.test(s2) ? '"'.concat(s2.replace(/"/g, '""'), '"') : s2;
  };
  function toCSV(rows, columns) {
    if (!rows.length) return (columns || []).join(",") + "\n";
    const cols = columns || [...new Set(rows.flatMap((r) => Object.keys(r)))];
    return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n") + "\n";
  }
  function download(filename, text, mime = "application/json") {
    const blob = new Blob([text], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1e3);
  }

  // js/ui/crud.js
  function editRecord(coll, fields, rec, { title, defaults = {}, onSaved, transform, canDelete = true } = {}) {
    const isNew = !(rec == null ? void 0 : rec.id);
    formSheet(title || (isNew ? "Add" : "Edit"), fields, rec || defaults, async (vals) => {
      let next = { ...rec || defaults, ...vals };
      if (transform) next = await transform(next, rec) || next;
      const saved = await app.store.put(coll, next);
      await (onSaved == null ? void 0 : onSaved(saved, rec));
    }, { onDelete: !isNew && canDelete ? async () => {
      await app.store.remove(coll, rec.id);
      toast("Deleted");
    } : null });
  }
  function collectionView({ coll, title, fields, row, filter = () => true, sort, addLabel = "Add", defaults = {}, onSaved, transform, csvName, emptyText = "Nothing here yet.", emptyIcon = "\u{1F5C2}\uFE0F", search = true, header, limit = 200, editTitle }) {
    const wrap = h("div", { class: "card" });
    const listEl = h("div", { class: "list" });
    let q = "";
    const draw = () => {
      let rows = app.store.all(coll).filter(filter);
      if (q) rows = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
      if (sort) rows.sort(sort);
      listEl.replaceChildren();
      if (!rows.length) {
        listEl.append(empty(emptyIcon, q ? "No matches." : emptyText));
        return;
      }
      for (const r of rows.slice(0, limit)) {
        const v = row(r);
        const el2 = v instanceof Node ? v : h(
          "div",
          { class: "item" },
          v.left || null,
          h("div", { class: "grow" }, h("div", { class: "t" }, v.title), v.sub && h("div", { class: "small muted" }, v.sub)),
          v.right != null ? h("div", { class: "mono small", style: { textAlign: "right" } }, v.right) : null
        );
        el2.tabIndex = 0;
        el2.style.cursor = "pointer";
        el2.setAttribute("role", "button");
        const open = (e) => {
          if (e.target.closest("button,input,a,select")) return;
          editRecord(coll, fields, r, { onSaved, transform, title: editTitle || "Edit" });
        };
        el2.addEventListener("click", open);
        el2.addEventListener("keydown", (e) => {
          if (e.key === "Enter") open(e);
        });
        listEl.append(el2);
      }
      if (rows.length > limit) listEl.append(h("div", { class: "small muted", style: { padding: "8px" } }, "Showing ".concat(limit, " of ").concat(rows.length, ". Use search to narrow.")));
    };
    wrap.append(...[
      h(
        "div",
        { class: "row between", style: { marginBottom: "8px" } },
        h("h3", { style: { margin: 0 } }, title),
        h(
          "div",
          { class: "row" },
          csvName && h("button", { class: "btn sm ghost", title: "Export CSV", onclick: () => {
            download("".concat(csvName, "-").concat(app.store.today(), ".csv"), toCSV(app.store.all(coll).filter(filter)), "text/csv");
            toast("CSV exported");
          } }, "CSV"),
          h("button", { class: "btn sm primary", onclick: () => editRecord(coll, fields, null, { defaults: typeof defaults === "function" ? defaults() : defaults, onSaved, transform, title: addLabel }) }, "+ " + addLabel)
        )
      ),
      header || null,
      search ? h("input", { type: "search", placeholder: "Search\u2026", "aria-label": "Search ".concat(title), style: { marginBottom: "6px", minHeight: "40px" }, oninput: (e) => {
        q = e.target.value.toLowerCase();
        draw();
      } }) : null,
      listEl
    ].filter(Boolean));
    draw();
    return wrap;
  }
  var opt = (coll, labelKey = "name", pred = () => true) => () => app.store.all(coll).filter(pred).map((r) => [r.id, typeof labelKey === "function" ? labelKey(r) : r[labelKey] || r.title || r.id]);

  // js/ui/views/work.js
  var TABS = [["finance", "Finance"], ["cars", "Cars"], ["business", "Business"], ["study", "Study"], ["projects", "Projects"]];
  function workView(root) {
    var _a, _b;
    const tab = app.route.parts[0] || "finance";
    const lab = TABS.map(([k, l]) => [k, k === "business" ? app.settings.labels.business : l]);
    root.append(h("div", { class: "subnav" }, seg(lab, tab, (t) => app.go("work/" + t), { label: "Work sections" })));
    (_b = (_a = { finance, cars, business, study, projects })[tab]) == null ? void 0 : _b.call(_a, root);
  }
  var TX_TYPES = [["expense", "Expense"], ["income", "Income"], ["transfer", "Transfer"], ["refund", "Refund"]];
  var CATS = ["Groceries", "Housing", "Utilities", "Transport", "Fuel", "Insurance", "Health", "Kids", "Childcare", "Education", "Phone/Internet", "Subscriptions", "Entertainment", "Eating out", "Gifts", "Cars (business)", "Print business", "Debt repayment", "Savings", "Wages", "Other"];
  var txFields = () => [
    { key: "date", label: "Date", type: "date", required: true, default: () => app.today },
    { key: "type", label: "Type", type: "select", options: TX_TYPES, required: true, default: "expense" },
    { key: "cents", label: "Amount (AUD)", type: "money", required: true },
    { key: "category", label: "Category", type: "select", options: CATS },
    { key: "accountId", label: "Account (from)", type: "select", options: opt("accounts") },
    { key: "toAccountId", label: "To account (transfers)", type: "select", options: opt("accounts") },
    { key: "payee", label: "Payee / source", type: "text" },
    { key: "notes", label: "Notes", type: "text" }
  ];
  function period(kind, today) {
    if (kind === "month") {
      const s3 = monthKey(today) + "-01";
      const [y, m] = s3.split("-").map(Number);
      const e = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
      return [s3, e];
    }
    const anchor = app.settings.fortnightAnchor;
    const i = fortnightIndex(today, anchor);
    const s2 = addDays(anchor, i * 14);
    return [s2, addDays(s2, 13)];
  }
  function finance(root) {
    const sub = app.ui.finTab || "overview";
    root.append(seg([["overview", "Overview"], ["tx", "Transactions"], ["bills", "Bills"], ["budgets", "Budgets"], ["debts", "Debts"], ["savings", "Savings"], ["accounts", "Accounts"], ["consider", "24h list"]], sub, (v) => {
      app.ui.finTab = v;
      app.render();
    }), h("div", { style: { height: "10px" } }));
    const st = app.store;
    const txs = st.all("transactions");
    if (sub === "overview") {
      const pk = app.ui.finPeriod || "fortnight";
      const [s2, e] = period(pk, app.today);
      const cf = cashflow(txs, [s2, e]);
      const nw = netWorth(st.all("accounts"), txs, st.all("debts"));
      const budgets = st.where("budgets", (b) => b.period === pk);
      const hasData = cf.count > 0;
      root.append(h(
        "div",
        { class: "card hero" },
        h("div", { class: "row between" }, h("div", { class: "label" }, "".concat(pk === "month" ? "This month" : "This fortnight", " \xB7 ").concat(s2, " \u2192 ").concat(e)), seg([["fortnight", "Fortnight"], ["month", "Month"]], pk, (v) => {
          app.ui.finPeriod = v;
          app.render();
        })),
        h(
          "div",
          { class: "grid g3 r2", style: { marginTop: "10px" } },
          h("div", { class: "stat" }, h("div", { class: "label" }, "Income"), h("div", { class: "v ok" }, hasData ? money(cf.income) : "No data")),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Spending (net refunds)"), h("div", { class: "v" }, hasData ? money(cf.netSpend) : "No data")),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Surplus / shortfall"), h("div", { class: "v ".concat(cf.net < 0 ? "badc" : "") }, hasData && cf.income ? money(cf.net, { sign: true }) : "Insufficient data"))
        ),
        h("div", { class: "small muted", style: { marginTop: "8px" } }, "Net worth: ".concat(nw.net == null ? "Unknown (enter opening balances)" : money(nw.net)).concat(nw.unknownAccounts ? " \xB7 ".concat(nw.unknownAccounts, " account(s) with unknown balance") : "", " \xB7 Debts ").concat(money(nw.liabilities))),
        h("div", { class: "row wrap", style: { marginTop: "10px" } }, h("button", { class: "btn sm primary", onclick: () => editRecord("transactions", txFields(), null, { title: "Add transaction", defaults: { date: app.today, type: "expense" } }) }, "+ Transaction"), h("button", { class: "btn sm", onclick: () => {
          app.ui.finTab = "consider";
          app.render();
        } }, "\u{1F6D1} Want to buy something?"))
      ));
      root.append(h("div", { class: "card" }, h("h3", null, "Budget vs actual"), budgets.length ? budgets.map((b) => {
        const sp = cf.byCat[b.category] || 0;
        return h("div", { style: { marginBottom: "8px" } }, h("div", { class: "row between small" }, h("span", null, b.category), h("span", { class: "mono" }, "".concat(money(sp), " / ").concat(money(b.cents)))), bar(isNum(b.cents) && b.cents ? sp / b.cents * 100 : 0, sp <= b.cents ? "ok" : ""));
      }) : empty("\u{1F4CA}", "No budgets for this period.", h("button", { class: "btn sm", onclick: () => {
        app.ui.finTab = "budgets";
        app.render();
      } }, "Set budgets"))));
      const cats = Object.entries(cf.byCat).sort((a, b) => b[1] - a[1]);
      root.append(h("div", { class: "card" }, h("h3", null, "Spending by category"), chart([{ name: "Spend $", points: cats.map(([c, v]) => ({ x: c, y: v / 100 })) }], { type: "bar", title: "Spending by category", yFmt: (v) => "$" + v })));
      const bills = st.all("bills").map((b) => ({ b, due: nextBillDate(b, app.today) })).filter((x) => x.due && x.due <= addDays(app.today, 30)).sort((a, b) => a.due < b.due ? -1 : 1);
      root.append(h("div", { class: "card" }, h("h3", null, "Upcoming 30 days"), bills.length ? h("div", { class: "list" }, bills.map(({ b, due }) => h("div", { class: "item" }, h("div", { class: "grow" }, b.name, h("div", { class: "tiny muted" }, "".concat(due, " \xB7 ").concat(b.freq))), h("span", { class: "mono" }, money(b.cents)), h("button", { class: "btn sm", onclick: () => payBill(b, due) }, "Paid")))) : empty("\u{1F5D3}\uFE0F", "No bills entered.")));
      const months = [...Array(6)].map((_, i) => {
        const d = new Date(Date.parse(app.today + "T00:00:00Z"));
        d.setUTCMonth(d.getUTCMonth() - (5 - i));
        return d.toISOString().slice(0, 7);
      });
      root.append(h("div", { class: "card" }, h("h3", null, "6-month cashflow"), chart([{ name: "Income", color: "var(--ok)", points: months.map((m) => ({ x: m, y: cashflow(txs, [m + "-01", m + "-31"]).income / 100 })) }, { name: "Spend", color: "var(--bad)", points: months.map((m) => ({ x: m, y: cashflow(txs, [m + "-01", m + "-31"]).netSpend / 100 })) }], { type: "bar", title: "Cashflow 6 months", yFmt: (v) => "$" + v })));
      root.append(h("p", { class: "tiny dim" }, "Estimates only \u2014 not financial, tax or investment advice. No bank connection; nothing is transmitted."));
    }
    if (sub === "tx") root.append(collectionView({
      coll: "transactions",
      title: "Transactions",
      fields: txFields(),
      csvName: "transactions",
      defaults: () => ({ date: app.today, type: "expense" }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      row: (t) => {
        var _a;
        return { title: "".concat(t.payee || t.category || t.type), sub: "".concat(t.date, " \xB7 ").concat(t.type).concat(t.category ? " \xB7 " + t.category : "").concat(t.type === "transfer" ? " \xB7 \u2192 ".concat(((_a = st.get("accounts", t.toAccountId)) == null ? void 0 : _a.name) || "?") : ""), right: h("span", { class: t.type === "income" || t.type === "refund" ? "ok" : t.type === "transfer" ? "muted" : "" }, (t.type === "expense" ? "\u2212" : t.type === "transfer" ? "\u21C4" : "+") + fmtMoney(t.cents)) };
      }
    }));
    if (sub === "bills") root.append(collectionView({
      coll: "bills",
      title: "Recurring bills",
      csvName: "bills",
      fields: [{ key: "name", label: "Bill", type: "text", required: true }, { key: "cents", label: "Amount", type: "money" }, { key: "freq", label: "Frequency", type: "select", options: ["weekly", "fortnightly", "monthly", "quarterly", "yearly", "once"], default: "monthly" }, { key: "nextDue", label: "Next due", type: "date" }, { key: "category", label: "Category", type: "select", options: CATS }, { key: "accountId", label: "Paid from", type: "select", options: opt("accounts") }, { key: "reminder", label: "Show reminder", type: "toggle", default: true }, { key: "notes", label: "Notes", type: "text" }],
      row: (b) => ({ title: b.name, sub: "".concat(b.freq, " \xB7 next ").concat(nextBillDate(b, app.today) || "unset"), right: money(b.cents) })
    }));
    if (sub === "budgets") root.append(collectionView({ coll: "budgets", title: "Budgets", fields: [{ key: "category", label: "Category", type: "select", options: CATS, required: true }, { key: "period", label: "Period", type: "select", options: ["fortnight", "month"], default: "fortnight" }, { key: "cents", label: "Amount", type: "money", required: true }], row: (b) => ({ title: b.category, sub: b.period, right: money(b.cents) }), search: false, emptyText: "No budgets set. Targets stay unset until you choose them." }));
    if (sub === "debts") root.append(collectionView({
      coll: "debts",
      title: "Debts",
      csvName: "debts",
      fields: [{ key: "name", label: "Debt", type: "text", required: true }, { key: "balanceCents", label: "Current balance", type: "money" }, { key: "minCents", label: "Minimum payment", type: "money" }, { key: "ratePct", label: "Interest rate %", type: "number" }, { key: "dueDay", label: "Due day of month", type: "number" }, { key: "paidOff", label: "Paid off", type: "toggle" }],
      onSaved: async () => app.actions.checkAchievements(),
      row: (d) => h("div", { class: "item" }, h("div", { class: "grow" }, d.name, d.paidOff ? " \u2705" : "", h("div", { class: "tiny muted" }, "".concat(money(d.balanceCents), " \xB7 min ").concat(money(d.minCents)).concat(isNum(d.ratePct) ? " \xB7 ".concat(d.ratePct, "%") : ""))), !d.paidOff ? h("button", { class: "btn sm", onclick: () => debtPayment(d) }, "Payment") : null)
    }));
    if (sub === "savings") {
      const S = app.settings;
      root.append(h("div", { class: "card flat small" }, h("div", { class: "row between" }, h("span", null, "Emergency reserve target: ".concat(money(S.finance.emergencyTargetCents, { unknown: "unset" }))), h("button", { class: "btn sm", onclick: () => formSheet("Emergency reserve", [{ key: "emergencyTargetCents", label: "Target (or 3\u20136 months of essentials)", type: "money" }], S.finance, (v) => app.store.saveSettings({ finance: v })) }, "Set")), h("div", { class: "tiny dim" }, "Planning option only. Leave unset if unsure.")));
      root.append(collectionView({
        coll: "savingsGoals",
        title: "Savings goals",
        fields: [{ key: "name", label: "Goal", type: "text", required: true }, { key: "targetCents", label: "Target", type: "money" }, { key: "currentCents", label: "Current", type: "money" }, { key: "deadline", label: "Deadline", type: "date" }, { key: "accountId", label: "Account", type: "select", options: opt("accounts") }],
        row: (g) => h("div", { class: "item" }, h("div", { class: "grow" }, g.name, bar(isNum(g.targetCents) && g.targetCents ? (g.currentCents || 0) / g.targetCents * 100 : 0, "ok"), h("div", { class: "tiny muted" }, "".concat(money(g.currentCents), " / ").concat(money(g.targetCents, { unknown: "unset" })).concat(g.deadline ? " by " + g.deadline : ""))))
      }));
    }
    if (sub === "accounts") {
      const bal = accountBalances(st.all("accounts"), txs);
      root.append(collectionView({
        coll: "accounts",
        title: "Accounts",
        fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "bucket", label: "Bucket", type: "select", options: [["household", "Household essentials"], ["reserve", "Emergency reserve"], ["cars", "Car flipping"], ["spe3dy", "Business"], ["personal", "Personal"], ["other", "Other"]] }, { key: "openingCents", label: "Opening balance (blank = unknown, 0 = zero)", type: "money" }, { key: "openingDate", label: "Opening date", type: "date" }],
        row: (a) => ({ title: a.name, sub: a.bucket, right: bal[a.id] == null ? "Unknown" : money(bal[a.id]) }),
        search: false
      }));
    }
    if (sub === "consider") considerList(root);
  }
  async function payBill(b, due) {
    formSheet("Pay ".concat(b.name), [{ key: "cents", label: "Amount paid", type: "money", required: true }, { key: "date", label: "Date", type: "date", required: true }], { cents: b.cents, date: app.today }, async (v) => {
      const tx = { date: v.date, type: "expense", cents: v.cents, category: b.category || "Utilities", accountId: b.accountId, payee: b.name, notes: "Bill due ".concat(due), linkType: "bill", linkId: b.id };
      const steps = { weekly: 7, fortnightly: 14 };
      let next = null;
      if (b.freq !== "once") next = nextBillDate({ ...b, nextDue: due }, addDays(due, 1));
      await app.store.batch([{ coll: "transactions", put: tx }, { coll: "bills", put: { ...b, nextDue: next, lastPaid: v.date } }]);
    });
  }
  function debtPayment(d) {
    formSheet("Payment: ".concat(d.name), [{ key: "cents", label: "Amount", type: "money", required: true }, { key: "date", label: "Date", type: "date", required: true }, { key: "accountId", label: "From account", type: "select", options: opt("accounts") }], { cents: d.minCents, date: app.today }, async (v) => {
      const bal = isNum(d.balanceCents) ? Math.max(0, d.balanceCents - v.cents) : null;
      await app.store.batch([{ coll: "transactions", put: { date: v.date, type: "expense", cents: v.cents, category: "Debt repayment", accountId: v.accountId, payee: d.name, linkType: "debt", linkId: d.id } }, { coll: "debts", put: { ...d, balanceCents: bal, paidOff: bal === 0 ? true : d.paidOff } }]);
      if (bal === 0) toast("Debt destroyed. \u{1F396}\uFE0F");
      await app.actions.checkAchievements();
    });
  }
  function considerList(root) {
    const st = app.store, S = app.settings;
    const items = st.where("inbox", (i) => i.kind === "purchase" && i.status === "open");
    root.append(h("div", { class: "commander", style: { marginBottom: "10px" } }, h("div", { class: "badge" }, "CO"), h("div", { class: "msg" }, "Is this worth the hours you worked to pay for it?")));
    root.append(h("button", { class: "btn primary block", onclick: () => formSheet("Consider a purchase", [{ key: "title", label: "Item", type: "text", required: true }, { key: "costCents", label: "Cost", type: "money" }, { key: "note", label: "Why do I want it?", type: "text" }], {}, (v) => st.put("inbox", { ...v, kind: "purchase", status: "open", considerUntil: st.now() + S.finance.impulseHours * 36e5 })) }, "+ Add (".concat(S.finance.impulseHours, "-hour rule)")));
    root.append(h("div", { class: "card", style: { marginTop: "10px" } }, items.length ? h("div", { class: "list" }, items.map((i) => {
      const left = i.considerUntil - st.now();
      return h(
        "div",
        { class: "item" },
        h("div", { class: "grow" }, i.title, h("div", { class: "tiny muted" }, "".concat(money(i.costCents), " \xB7 ").concat(left > 0 ? "decide in ".concat(fmtDuration(left)) : "cooling-off done"))),
        h("button", { class: "btn sm", disabled: left > 0, onclick: async () => {
          await st.batch([{ coll: "inbox", put: { ...i, status: "done" } }, { coll: "transactions", put: { date: app.today, type: "expense", cents: i.costCents, category: "Other", payee: i.title, notes: "Considered purchase" } }]);
        } }, "Buy"),
        h("button", { class: "btn sm ghost", onclick: () => st.put("inbox", { ...i, status: "dropped" }) }, "Drop")
      );
    })) : empty("\u{1F6D1}", "Nothing waiting. Impulses go here first.")));
  }
  var V_STATUS = ["sourcing", "acquired", "diagnosis", "awaiting parts", "repair", "ready", "inspection/registration", "listed", "sold", "archived"];
  var vFields = [
    { key: "label", label: "Identifier / nickname", type: "text", required: true },
    { key: "make", label: "Make", type: "text" },
    { key: "model", label: "Model", type: "text" },
    { key: "year", label: "Year", type: "number" },
    { key: "status", label: "Status", type: "select", options: V_STATUS, default: "acquired", required: true },
    { key: "purchaseDate", label: "Purchase date", type: "date" },
    { key: "purchaseCents", label: "Purchase price", type: "money" },
    { key: "plannedSaleCents", label: "Planned sale price (estimate)", type: "money" },
    { key: "expectedSaleDate", label: "Expected sale date", type: "date" },
    { key: "manualHours", label: "Labour hours not captured by timer", type: "number" },
    { key: "vin", label: "VIN (private)", type: "text" },
    { key: "rego", label: "Rego (private)", type: "text" },
    { key: "safetyNotes", label: "Safety / roadworthiness / compliance notes", type: "textarea", hint: "Disclose known faults honestly to buyers." }
  ];
  function cars(root) {
    const st = app.store;
    const id = app.route.parts[1] === "v" ? app.route.parts[2] : null;
    if (id) return vehicleDetail(root, st.get("vehicles", id));
    const P2 = carPortfolio(st.all("vehicles"), st.all("vehicleExpenses"), st.all("sessions"));
    root.append(h(
      "div",
      { class: "card hero" },
      h(
        "div",
        { class: "grid g2" },
        h("div", { class: "stat" }, h("div", { class: "label" }, "Capital tied up"), h("div", { class: "v" }, money(P2.capitalTied))),
        h("div", { class: "stat" }, h("div", { class: "label" }, "Realised profit (pre-tax)"), h("div", { class: "v ok" }, P2.realisedProfit == null ? "None yet" : money(P2.realisedProfit))),
        h("div", { class: "stat" }, h("div", { class: "label" }, "Expected (estimate, not cash)"), h("div", { class: "v muted" }, money(P2.expectedProfit))),
        h("div", { class: "stat" }, h("div", { class: "label" }, "Sold \xB7 profitable"), h("div", { class: "v" }, "".concat(P2.soldCount, " \xB7 ").concat(P2.profitableCount)))
      ),
      h("button", { class: "btn primary block", style: { marginTop: "10px" }, onclick: () => editRecord("vehicles", vFields, null, { title: "Add vehicle", defaults: { status: "acquired", purchaseDate: app.today }, onSaved: (v) => app.go("work/cars/v/" + v.id) }) }, "+ Vehicle project")
    ));
    const active = P2.rows.filter((r) => !["sold", "archived"].includes(r.v.status));
    const done = P2.rows.filter((r) => ["sold", "archived"].includes(r.v.status));
    const card = ({ v, f }) => {
      const jobs = st.where("vehicleJobs", (j) => j.vehicleId === v.id);
      const nextJob = jobs.filter((j) => j.status === "todo").sort((a, b) => {
        var _a, _b;
        return ((_a = a.order) != null ? _a : 99) - ((_b = b.order) != null ? _b : 99);
      })[0];
      return h(
        "div",
        { class: "card", style: { cursor: "pointer" }, tabIndex: 0, role: "button", onclick: () => app.go("work/cars/v/" + v.id), onkeydown: (e) => e.key === "Enter" && app.go("work/cars/v/" + v.id) },
        h("div", { class: "row between" }, h("h3", { style: { margin: 0 } }, v.label || "".concat(v.year || "", " ").concat(v.make || "", " ").concat(v.model || "")), h("span", { class: "pill ".concat(v.status === "sold" ? "ok" : v.status === "awaiting parts" ? "warn" : "acc") }, v.status)),
        h("div", { class: "small muted" }, "Cost ".concat(money(f.cost), " \xB7 ").concat(round(f.hours, 1), " h"), f.sold ? " \xB7 profit ".concat(money(f.profit), " \xB7 ROI ").concat(f.roi == null ? "\u2014" : round(f.roi * 100, 2) + "%", " \xB7 ").concat(f.perHour == null ? "\u2014" : money(Math.round(f.perHour)) + "/h") : f.expectedProfit != null ? " \xB7 expected ".concat(money(f.expectedProfit), " (estimate)") : ""),
        nextJob ? h("div", { class: "small", style: { marginTop: "4px" } }, nextJob.blocked || nextJob.partsReady === false ? "\u26D4 " : "\u279C ", nextJob.title, nextJob.blocked ? " (blocked: ".concat(nextJob.blockedReason || "unspecified", ")") : "") : null
      );
    };
    root.append(h("h2", { class: "h" }, "Active"), active.length ? active.map(card) : empty("\u{1F697}", "No active vehicle projects."));
    if (done.length) root.append(h("details", { class: "sect" }, h("summary", null, "Sold / archived (".concat(done.length, ")")), h("div", { class: "body" }, done.map(card))));
    const months = Object.keys(P2.byMonth).sort();
    if (months.length) root.append(h("div", { class: "card" }, h("h3", null, "Monthly realised profit"), chart([{ name: "Profit $", points: months.map((m) => ({ x: m, y: P2.byMonth[m].profit / 100 })) }], { type: "bar", yFmt: (v) => "$" + v, title: "Monthly car profit" })));
    root.append(h("p", { class: "tiny dim" }, "Formula: cost = purchase + attributable expenses; profit = net sale proceeds \u2212 cost; ROI = profit / cost; profit/hour = profit / actual hours. Before tax. Verify local licensing, dealer thresholds, tax and consumer obligations yourself \u2014 not hardcoded here. Never conceal faults."));
  }
  function vehicleDetail(root, v) {
    const st = app.store;
    if (!v) {
      root.append(empty("\u2753", "Vehicle not found.", h("button", { class: "btn", onclick: () => app.go("work/cars") }, "Back")));
      return;
    }
    const f = vehicleFinancials(v, st.all("vehicleExpenses"), st.all("sessions"));
    root.append(
      h("button", { class: "btn sm ghost", onclick: () => app.go("work/cars") }, "\u2190 All vehicles"),
      h(
        "div",
        { class: "card hero" },
        h("div", { class: "row between" }, h("h3", { style: { margin: 0 } }, v.label), h("button", { class: "btn sm", onclick: () => editRecord("vehicles", vFields, v, { title: "Edit vehicle", onSaved: async (nv) => {
          if (nv.status === "sold" && v.status !== "sold") await app.actions.markVehicleSold(nv.id, nv.saleCents, nv.saleDate || app.today);
        } }) }, "Edit")),
        h("div", { class: "small muted" }, [v.year, v.make, v.model].filter(Boolean).join(" "), " \xB7 ", h("span", { class: "pill acc" }, v.status)),
        h(
          "div",
          { class: "grid g2", style: { marginTop: "10px" } },
          h("div", { class: "stat" }, h("div", { class: "label" }, "Total cost"), h("div", { class: "v" }, money(f.cost)), h("div", { class: "tiny muted" }, "purchase ".concat(money(v.purchaseCents), " + expenses ").concat(money(f.expenses)))),
          h("div", { class: "stat" }, h("div", { class: "label" }, f.sold ? "Realised profit" : "Expected profit"), h("div", { class: "v ".concat(f.sold ? "ok" : "muted") }, money(f.sold ? f.profit : f.expectedProfit)), h("div", { class: "tiny muted" }, f.sold ? "ROI ".concat(f.roi == null ? "\u2014" : round(f.roi * 100, 2) + "%") : "Estimate \u2014 not realised")),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Labour"), h("div", { class: "v" }, "".concat(round(f.hours, 1), " h"))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Profit / hour"), h("div", { class: "v" }, f.perHour == null ? "\u2014" : money(Math.round(f.perHour))))
        ),
        v.status !== "sold" ? h("button", { class: "btn primary block", style: { marginTop: "10px" }, onclick: () => formSheet("Mark sold", [{ key: "saleCents", label: "Net sale proceeds", type: "money", required: true }, { key: "saleDate", label: "Sale date", type: "date", required: true }], { saleCents: v.plannedSaleCents, saleDate: app.today }, async (x) => {
          const { f: f2 } = await app.actions.markVehicleSold(v.id, x.saleCents, x.saleDate);
          await st.put("transactions", { date: x.saleDate, type: "income", cents: x.saleCents, category: "Cars (business)", accountId: "ac_cars", payee: "Sale: ".concat(v.label), linkType: "vehicle", linkId: v.id });
          toast(f2.profit > 0 ? "Profit ".concat(money(f2.profit), " realised. +XP") : "Sold. Result ".concat(money(f2.profit), "."));
        }) }, "\u{1F4B0} Mark sold") : null
      )
    );
    const jobs = st.where("vehicleJobs", (j) => j.vehicleId === v.id).sort((a, b) => {
      var _a, _b;
      return (a.status === "done") - (b.status === "done") || ((_a = a.order) != null ? _a : 99) - ((_b = b.order) != null ? _b : 99);
    });
    const jobFields = [{ key: "title", label: "Job", type: "text", required: true }, { key: "status", label: "Status", type: "select", options: [["todo", "To do"], ["done", "Done"]], default: "todo" }, { key: "order", label: "Order", type: "number" }, { key: "estMin", label: "Estimate (min)", type: "number" }, { key: "partsReady", label: "Parts ready", type: "toggle", default: true }, { key: "toolsReady", label: "Tools ready", type: "toggle", default: true }, { key: "blocked", label: "Blocked", type: "toggle" }, { key: "blockedReason", label: "Blocked by", type: "text" }, { key: "noisy", label: "Noisy / hazardous (daytime only)", type: "toggle" }];
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("h3", null, "Repair checklist / jobs"), h("button", { class: "btn sm primary", onclick: () => editRecord("vehicleJobs", jobFields, null, { defaults: { vehicleId: v.id, status: "todo", partsReady: true, toolsReady: true } }) }, "+ Job")),
      jobs.length ? h("div", { class: "list" }, jobs.map((j) => h(
        "div",
        { class: "item ".concat(j.status === "done" ? "done" : "") },
        h("button", { class: "check", role: "checkbox", "aria-checked": String(j.status === "done"), "aria-label": "Done ".concat(j.title), onclick: () => st.put("vehicleJobs", { ...j, status: j.status === "done" ? "todo" : "done" }) }, j.status === "done" ? "\u2713" : ""),
        h("div", { class: "grow", style: { cursor: "pointer" }, onclick: () => editRecord("vehicleJobs", jobFields, j) }, h("div", { class: "t" }, j.title), h("div", { class: "tiny muted" }, [j.estMin && "".concat(j.estMin, " min"), j.blocked && "\u26D4 ".concat(j.blockedReason || "blocked"), j.partsReady === false && "awaiting parts", j.toolsReady === false && "tools needed", j.noisy && "noisy \u2014 daytime"].filter(Boolean).join(" \xB7 "))),
        h("button", { class: "chip", "aria-pressed": String(!!j.blocked), onclick: () => st.put("vehicleJobs", { ...j, blocked: !j.blocked }) }, j.blocked ? "Unblock" : "Block")
      ))) : empty("\u{1F527}", "No jobs yet. The next ready job feeds the evening engine.")
    ));
    const exps = st.where("vehicleExpenses", (e) => e.vehicleId === v.id).sort((a, b) => a.date < b.date ? 1 : -1);
    const expFields = [{ key: "date", label: "Date", type: "date", required: true }, { key: "category", label: "Category", type: "select", options: ["parts", "fees", "transport", "registration", "inspection", "tools (allocated)", "consumables", "advertising", "other"], default: "parts" }, { key: "cents", label: "Amount", type: "money", required: true }, { key: "note", label: "Note", type: "text" }, { key: "recordTx", label: "Also record in Finance (car account)", type: "toggle", default: true }];
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("h3", null, "Expenses \xB7 ".concat(money(f.expenses))), h("button", { class: "btn sm primary", onclick: () => editRecord("vehicleExpenses", expFields, null, { defaults: { vehicleId: v.id, date: app.today, recordTx: true }, onSaved: async (e, prev) => {
        if (e.recordTx && !prev) await st.put("transactions", { id: "vtx_" + e.id, date: e.date, type: "expense", cents: e.cents, category: "Cars (business)", accountId: "ac_cars", payee: "".concat(v.label, ": ").concat(e.category), notes: e.note, linkType: "vehicleExpense", linkId: e.id });
      } }) }, "+ Expense")),
      exps.length ? h("div", { class: "list" }, exps.map((e) => h("div", { class: "item", style: { cursor: "pointer" }, onclick: () => editRecord("vehicleExpenses", expFields, e, { onSaved: async (ne) => {
        const tx = st.get("transactions", "vtx_" + ne.id);
        if (tx) await st.put("transactions", { ...tx, cents: ne.cents, date: ne.date });
      } }) }, h("div", { class: "grow" }, e.category, h("div", { class: "tiny muted" }, "".concat(e.date).concat(e.note ? " \xB7 " + e.note : ""))), h("span", { class: "mono" }, money(e.cents))))) : empty("\u{1F9FE}", "No expenses yet."),
      h("p", { class: "tiny dim" }, "Linked finance entries share one source record \u2014 no double counting.")
    ));
    const checklist = v.checklist || [];
    const newItem = h("input", { type: "text", placeholder: "e.g. Verify roadworthy requirements for SA", "aria-label": "New checklist item" });
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Compliance & obligations checklist"),
      h("p", { class: "tiny dim" }, "Record local licensing / tax / consumer obligations for you to verify. Thresholds are not hardcoded."),
      checklist.map((c, i) => h("div", { class: "row", style: { marginBottom: "6px" } }, h("button", { class: "check", role: "checkbox", "aria-checked": String(!!c.done), onclick: () => {
        const cl = [...checklist];
        cl[i] = { ...c, done: !c.done };
        st.put("vehicles", { ...v, checklist: cl });
      } }, c.done ? "\u2713" : ""), h("span", { class: "grow" }, c.text), h("button", { class: "btn sm ghost", onclick: () => st.put("vehicles", { ...v, checklist: checklist.filter((_, k) => k !== i) }) }, "\u2715"))),
      h("div", { class: "row" }, newItem, h("button", { class: "btn sm", onclick: () => newItem.value.trim() && st.put("vehicles", { ...v, checklist: [...checklist, { text: newItem.value.trim(), done: false }] }) }, "Add"))
    ));
    const ses = st.where("sessions", (s2) => s2.refType === "vehicle" && s2.refId === v.id);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Work sessions \xB7 ".concat(round(ses.reduce((s2, x) => s2 + (x.minutes || 0), 0) / 60, 1), " h")),
      ses.length ? ses.map((s2) => h("div", { class: "small" }, "".concat(s2.date, " \xB7 ").concat(s2.minutes, " min \xB7 ").concat(s2.outcome || "").concat(s2.nextStep ? " \u2192 " + s2.nextStep : ""))) : h("div", { class: "small muted" }, "Sessions are logged from evening missions (define outcome \u2192 timer)."),
      h("button", { class: "btn sm", style: { marginTop: "8px" }, onclick: () => formSheet("Log hours manually", [{ key: "date", label: "Date", type: "date", required: true }, { key: "minutes", label: "Minutes", type: "number", required: true }, { key: "outcome", label: "What was done", type: "text" }], { date: app.today }, (x) => st.put("sessions", { ...x, category: "cars", refType: "vehicle", refId: v.id })) }, "+ Log time")
    ));
    if (app.settings.modules.photos) root.append(photoBlock("vehicle", v.id));
  }
  function photoBlock(type, id) {
    const st = app.store;
    const photos = st.where("attachments", (a) => a.linkedType === type && a.linkedId === id);
    return h(
      "div",
      { class: "card" },
      h("h3", null, "Photos (private, on-device)"),
      h("div", { class: "row wrap" }, photos.map((p) => h("img", { class: "photo", src: p.dataUrl, alt: "Photo", onclick: async () => {
        if (await confirmDialog("Delete photo?", "Removes it from this device.", { ok: "Delete", danger: true })) await st.remove("attachments", p.id);
      } }))),
      h("input", { type: "file", accept: "image/*", "aria-label": "Add photo", onchange: async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        await st.put("attachments", { dataUrl: await readPhoto(f), linkedType: type, linkedId: id, kind: type, date: app.today });
      } })
    );
  }
  function business(root) {
    const st = app.store, S = app.settings;
    const sub = app.ui.bizTab || "overview";
    root.append(seg([["overview", "Overview"], ["orders", "Orders"], ["jobs", "Print jobs"], ["products", "Products"], ["printers", "Printers"], ["expenses", "Expenses"], ["ideas", "Ideas"]], sub, (v) => {
      app.ui.bizTab = v;
      app.render();
    }), h("div", { style: { height: "10px" } }));
    const data2 = { orders: st.all("orders"), printJobs: st.all("printJobs"), bizExpenses: st.all("bizExpenses"), sessions: st.all("sessions") };
    const tariff = S.finance.tariffCentsPerKwh;
    const prodOpts = opt("products");
    const printerOpts = opt("printers");
    const orderOpts = opt("orders", (o) => o.title || o.customer || o.id);
    if (sub === "overview") {
      const [s2, e] = [monthKey(app.today) + "-01", monthKey(app.today) + "-31"];
      const m = bizSummary(data2, tariff, [s2, e]);
      const all = bizSummary(data2, tariff);
      const open = st.where("orders", (o) => !["shipped", "done", "cancelled"].includes(o.status));
      const due = open.filter((o) => o.dueDate && o.dueDate <= app.today);
      root.append(h(
        "div",
        { class: "card hero" },
        h("div", { class: "label" }, "".concat(S.labels.business, " \xB7 this month")),
        h(
          "div",
          { class: "grid g2", style: { marginTop: "8px" } },
          h("div", { class: "stat" }, h("div", { class: "label" }, "Revenue"), h("div", { class: "v" }, money(m.revenue))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Direct costs"), h("div", { class: "v" }, money(m.directCosts)), h("div", { class: "tiny muted" }, "material ".concat(money(m.material), " \xB7 power ").concat(tariff == null ? "tariff unset" : money(m.electricity), " \xB7 fees/ship ").concat(money(m.fees)))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Gross contribution"), h("div", { class: "v" }, money(m.gross))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Net (after overhead)"), h("div", { class: "v ".concat(m.net < 0 ? "badc" : "ok") }, money(m.net))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Per printer-hour"), h("div", { class: "v" }, m.perPrinterHour == null ? "\u2014" : money(Math.round(m.perPrinterHour)))),
          h("div", { class: "stat" }, h("div", { class: "label" }, "Per labour-hour"), h("div", { class: "v" }, m.perLabourHour == null ? "\u2014" : money(Math.round(m.perLabourHour))))
        ),
        h("div", { class: "small muted", style: { marginTop: "6px" } }, "All-time net ".concat(money(all.net), " \xB7 ").concat(all.orderCount, " orders \xB7 ").concat(m.failed, " failed prints this month \xB7 refunds ").concat(money(m.refunds))),
        S.finance.spe3dyProfitGoalCents != null ? h("div", { style: { marginTop: "8px" } }, h("div", { class: "small" }, "Profit goal ".concat(money(S.finance.spe3dyProfitGoalCents))), bar(all.net / S.finance.spe3dyProfitGoalCents * 100, "ok")) : null,
        h(
          "div",
          { class: "row wrap", style: { marginTop: "10px" } },
          h("button", { class: "btn sm", onclick: () => formSheet("Business settings", [{ key: "tariffCentsPerKwh", label: "Electricity tariff (cents per kWh)", type: "number" }, { key: "spe3dyProfitGoalCents", label: "Profit goal (Industrialist)", type: "money" }], S.finance, (v) => st.saveSettings({ finance: v })) }, "Tariff & goal")
        )
      ));
      root.append(h(
        "div",
        { class: "card" },
        h("h3", null, "Due today / overdue (".concat(due.length, ")")),
        due.length ? due.map((o) => h("div", { class: "small" }, "\u{1F5A8}\uFE0F ".concat(o.title || "Order", " \xB7 ").concat(o.status, " \xB7 due ").concat(o.dueDate))) : h("div", { class: "small muted" }, "Nothing due."),
        h("div", { class: "small muted", style: { marginTop: "6px" } }, "".concat(open.length, " open orders \xB7 ").concat(st.where("printJobs", (j) => j.status === "queued").length, " queued \xB7 ").concat(st.where("printJobs", (j) => j.status === "failed").length, " failed"))
      ));
      root.append(h("p", { class: "tiny dim" }, "Projections are never guaranteed. No live Shopify/Square/printer integration; no remote printer control. Material = grams/1000 \xD7 $/kg; electricity = kWh \xD7 tariff when known."));
    }
    const ORDER_ST = ["new", "printing", "packing", "shipped", "done", "cancelled"];
    if (sub === "orders") root.append(collectionView({
      coll: "orders",
      title: "Orders",
      csvName: "orders",
      defaults: () => ({ status: "new", qty: 1, dueDate: app.today }),
      sort: (a, b) => (a.dueDate || "9") < (b.dueDate || "9") ? -1 : 1,
      fields: [{ key: "title", label: "Order", type: "text", required: true }, { key: "customer", label: "Customer (optional, minimal)", type: "text" }, { key: "channel", label: "Channel", type: "select", options: ["Direct", "Etsy", "Shopify", "Marketplace", "Square", "Other"] }, { key: "productId", label: "Product", type: "select", options: prodOpts }, { key: "qty", label: "Qty", type: "number" }, { key: "priceCents", label: "Price each", type: "money" }, { key: "dueDate", label: "Due", type: "date" }, { key: "status", label: "Status", type: "select", options: ORDER_ST }, { key: "feesCents", label: "Platform/payment fees", type: "money" }, { key: "shippingCents", label: "Shipping cost", type: "money" }, { key: "packagingCents", label: "Packaging", type: "money" }, { key: "refundCents", label: "Refund", type: "money" }, { key: "completedDate", label: "Completed date", type: "date" }, { key: "notes", label: "Notes", type: "text" }],
      transform: (o) => ({ ...o, completedDate: ["shipped", "done"].includes(o.status) && !o.completedDate ? app.today : o.completedDate }),
      row: (o) => {
        var _a;
        return { title: o.title, sub: "".concat(o.status).concat(o.dueDate ? " \xB7 due " + o.dueDate : "").concat(o.channel ? " \xB7 " + o.channel : ""), right: money(((_a = o.priceCents) != null ? _a : null) == null ? null : o.priceCents * (o.qty || 1)) };
      }
    }));
    if (sub === "jobs") root.append(collectionView({
      coll: "printJobs",
      title: "Print jobs / production queue",
      csvName: "print-jobs",
      defaults: () => ({ status: "queued", date: app.today }),
      sort: (a, b) => ["printing", "queued", "failed", "done"].indexOf(a.status) - ["printing", "queued", "failed", "done"].indexOf(b.status),
      fields: [{ key: "title", label: "Job", type: "text", required: true }, { key: "date", label: "Date", type: "date" }, { key: "status", label: "Status", type: "select", options: ["queued", "printing", "done", "failed"] }, { key: "orderId", label: "Order", type: "select", options: orderOpts }, { key: "productId", label: "Product", type: "select", options: prodOpts }, { key: "printerId", label: "Printer", type: "select", options: printerOpts }, { key: "grams", label: "Material grams", type: "number" }, { key: "costPerKgCents", label: "Filament cost per kg", type: "money" }, { key: "printMin", label: "Print time (min)", type: "number" }, { key: "kwh", label: "Energy kWh (if known)", type: "number" }, { key: "watts", label: "Avg watts (estimate if kWh unknown)", type: "number" }, { key: "notes", label: "Notes / failure reason", type: "text" }],
      row: (j) => {
        var _a, _b;
        const c = printJobCost(j, tariff);
        return { title: j.title, sub: "".concat(j.status, " \xB7 ").concat((_a = j.grams) != null ? _a : "?", " g \xB7 ").concat((_b = j.printMin) != null ? _b : "?", " min").concat(st.get("printers", j.printerId) ? " \xB7 " + st.get("printers", j.printerId).name : ""), right: "".concat(money(c.material, { unknown: "?" })).concat(c.electricity != null ? " + " + money(c.electricity) : "") };
      }
    }));
    if (sub === "products") root.append(collectionView({ coll: "products", title: "Products", csvName: "products", fields: [{ key: "name", label: "Product", type: "text", required: true }, { key: "priceCents", label: "Sale price", type: "money" }, { key: "grams", label: "Material grams", type: "number" }, { key: "printMin", label: "Print minutes", type: "number" }, { key: "stock", label: "Stock on hand", type: "number" }, { key: "notes", label: "Notes", type: "text" }], row: (p) => {
      var _a, _b, _c;
      return { title: p.name, sub: "".concat((_a = p.grams) != null ? _a : "?", " g \xB7 ").concat((_b = p.printMin) != null ? _b : "?", " min \xB7 stock ").concat((_c = p.stock) != null ? _c : "?"), right: money(p.priceCents) };
    } }));
    if (sub === "printers") {
      const names = S.labels.printers || [];
      const missing = names.filter((n) => !st.all("printers").some((p) => p.name === n));
      if (missing.length) root.append(h("div", { class: "banner" }, "\u{1F5A8}\uFE0F", h("div", { class: "grow" }, "Add preset printers: ".concat(missing.join(", "), '? Status will be "unconfirmed" until you set it.')), h("button", { class: "btn sm", onclick: async () => {
        for (const n of missing) await st.put("printers", { name: n, status: "unconfirmed" });
      } }, "Confirm")));
      root.append(collectionView({ coll: "printers", title: "Printers", fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "status", label: "Status", type: "select", options: ["unconfirmed", "active", "maintenance", "offline"] }, { key: "watts", label: "Typical watts", type: "number" }, { key: "lastMaintenance", label: "Last maintenance", type: "date" }, { key: "notes", label: "Maintenance notes (per manufacturer)", type: "textarea" }], row: (p) => ({ title: p.name, sub: "".concat(p.status).concat(p.lastMaintenance ? " \xB7 serviced " + p.lastMaintenance : ""), right: "".concat(round(st.where("printJobs", (j) => j.printerId === p.id).reduce((s2, j) => s2 + (j.printMin || 0), 0) / 60, 1), " h") }), search: false }));
    }
    if (sub === "expenses") root.append(collectionView({
      coll: "bizExpenses",
      title: "Business expenses",
      csvName: "business-expenses",
      defaults: () => ({ date: app.today, kind: "direct" }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "cents", label: "Amount", type: "money", required: true }, { key: "category", label: "Category", type: "select", options: ["filament", "consumables", "packaging", "shipping supplies", "fees", "equipment", "software", "marketing", "other"] }, { key: "kind", label: "Type", type: "select", options: [["direct", "Direct cost"], ["overhead", "Overhead"]] }, { key: "note", label: "Note", type: "text" }, { key: "recordTx", label: "Also record in Finance (business account)", type: "toggle", default: true }],
      onSaved: async (e, prev) => {
        if (e.recordTx && !prev) await st.put("transactions", { id: "btx_" + e.id, date: e.date, type: "expense", cents: e.cents, category: "Print business", accountId: "ac_biz", payee: e.category, notes: e.note, linkType: "bizExpense", linkId: e.id });
      },
      row: (e) => ({ title: e.category || "Expense", sub: "".concat(e.date, " \xB7 ").concat(e.kind), right: money(e.cents) })
    }));
    if (sub === "ideas") root.append(collectionView({ coll: "projects", title: "Ideas & reinvestment", filter: (p) => p.area === "business", defaults: { area: "business", status: "idea", steps: [] }, fields: projectFields, row: (p) => ({ title: p.name, sub: p.status, right: money(p.costCents, { unknown: "" }) }) }));
  }
  function study(root) {
    const st = app.store, S = app.settings;
    const avail = S.availability.study;
    const items = actionableStudy({ assessments: st.all("assessments") });
    const remainingMin = items.reduce((s2, a) => s2 + Math.max(0, (a.estMin || 0) - studyMin(a.id)), 0);
    const running = st.where("sessions", (s2) => s2.category === "study" && !s2.endTs && !s2.occId)[0];
    const timerEl = h("div", { class: "timerbig" });
    if (running) {
      timerEl.dataset.tickfn = "1";
      timerEl._tick = () => {
        timerEl.textContent = fmtClock(st.now() - running.startTs);
      };
      timerEl._tick();
    }
    root.append(h(
      "div",
      { class: "card hero" },
      h("div", { class: "row between" }, h("div", { class: "label" }, "Study availability"), seg([["available", "Available"], ["unavailable", "Unavailable"], ["unknown", "Unknown"]], avail, (v) => st.saveSettings({ availability: { study: v } }))),
      h("div", { class: "small muted", style: { marginTop: "6px" } }, "".concat(items.length, " actionable assessment(s) \xB7 est. ").concat(round(remainingMin / 60, 1), " h remaining (from your estimates)")),
      running ? h("div", { style: { marginTop: "10px" } }, timerEl, h("div", { class: "small" }, running.outcome), h("button", { class: "btn primary", style: { marginTop: "8px" }, onclick: () => formSheet("Finish study session", [{ key: "completed", label: "Outcome achieved", type: "toggle", default: true }, { key: "nextStep", label: "Next step", type: "text" }, { key: "pct", label: "Assessment % complete now", type: "number" }], {}, async (v) => {
        const end = st.now();
        const minutes = Math.round((end - running.startTs) / 6e4);
        await st.put("sessions", { ...running, ...v, endTs: end, minutes });
        if (running.refId && v.pct != null) {
          const a = st.get("assessments", running.refId);
          if (a) await st.put("assessments", { ...a, pct: v.pct, status: v.pct >= 100 ? "done" : "in progress" });
        }
        if (minutes >= 25) await award(st, "study:".concat(running.id), "studyMission", { date: running.date, label: "Study session" });
        toast("".concat(minutes, " min logged."));
      }) }, "\u25A0 Finish session")) : h("button", { class: "btn primary", style: { marginTop: "10px" }, onclick: () => formSheet("Start study session", [{ key: "outcome", label: "Session outcome", type: "text", required: true }, { key: "refId", label: "Assessment", type: "select", options: opt("assessments", "title", (a) => a.status !== "done") }], {}, (v) => st.put("sessions", { ...v, category: "study", refType: "assessments", date: app.today, startTs: st.now(), minutes: 0 })) }, "\u25B6 Start study timer"),
      h("div", { class: "tiny dim", style: { marginTop: "6px" } }, "Sessions \u226525 min award study XP once each. Evening study missions are logged from Today.")
    ));
    root.append(collectionView({ coll: "subjects", title: "Subjects", search: false, fields: [{ key: "name", label: "Subject", type: "text", required: true }, { key: "code", label: "Code", type: "text" }, { key: "term", label: "Term / study period", type: "text" }, { key: "notes", label: "Notes", type: "textarea" }], row: (s2) => ({ title: s2.name, sub: [s2.code, s2.term].filter(Boolean).join(" \xB7 "), right: "".concat(st.where("assessments", (a) => a.subjectId === s2.id && a.status !== "done").length, " open") }), emptyText: "No subjects yet. Workload stays unknown until entered \u2014 nothing is guessed." }));
    root.append(collectionView({
      coll: "assessments",
      title: "Assessments & deadlines",
      csvName: "assessments",
      defaults: { status: "todo", pct: 0 },
      sort: (a, b) => (a.status === "done") - (b.status === "done") || ((a.due || "9") < (b.due || "9") ? -1 : 1),
      fields: [{ key: "title", label: "Assessment / task", type: "text", required: true }, { key: "subjectId", label: "Subject", type: "select", options: opt("subjects") }, { key: "due", label: "Due date", type: "date" }, { key: "weight", label: "Weighting %", type: "number" }, { key: "priority", label: "Priority (1 high \u2013 5 low)", type: "number" }, { key: "estMin", label: "Estimated total minutes", type: "number" }, { key: "pct", label: "% complete", type: "number" }, { key: "status", label: "Status", type: "select", options: ["todo", "in progress", "blocked", "done"] }, { key: "dependsOn", label: "Depends on", type: "select", options: opt("assessments", "title") }, { key: "notes", label: "Notes", type: "textarea" }],
      row: (a) => {
        var _a;
        const days = a.due ? daysBetween(app.today, a.due) : null;
        return { title: a.title, sub: "".concat(((_a = st.get("subjects", a.subjectId)) == null ? void 0 : _a.name) || "", " \xB7 ").concat(a.status).concat(a.pct ? " \xB7 ".concat(a.pct, "%") : "", " \xB7 logged ").concat(round(studyMin(a.id) / 60, 1), " h").concat(a.estMin ? " / ".concat(round(a.estMin / 60, 1), " h") : ""), right: a.due ? h("span", { class: days < 0 ? "badc" : days <= 7 ? "warnc" : "" }, days < 0 ? "".concat(-days, "d late") : "".concat(days, "d")) : "" };
      }
    }));
  }
  function studyMin(id) {
    return app.store.where("sessions", (s2) => s2.refId === id || s2.ref === "assessments:".concat(id)).reduce((s2, x) => s2 + (x.minutes || 0), 0);
  }
  var projectFields = [{ key: "name", label: "Project", type: "text", required: true }, { key: "status", label: "Status", type: "select", options: ["idea", "active", "paused", "blocked", "done"] }, { key: "due", label: "Due", type: "date" }, { key: "estMin", label: "Estimate (min)", type: "number" }, { key: "costCents", label: "Cost / investment", type: "money" }, { key: "notes", label: "Notes", type: "textarea" }];
  function projects(root) {
    const st = app.store;
    const cols = ["active", "idea", "paused", "blocked", "done"];
    root.append(h("div", { class: "row between" }, h("h2", { class: "h" }, "Personal projects"), h("button", { class: "btn sm primary", onclick: () => editRecord("projects", projectFields, null, { defaults: { status: "active", area: "personal", steps: [] } }) }, "+ Project")));
    const all = st.where("projects", (p) => p.area !== "business");
    if (!all.length) root.append(empty("\u{1F6E0}\uFE0F", "No projects yet. Unfinished projects \u2192 review inbox/backlog."));
    for (const c of cols) {
      const ps = all.filter((p) => (p.status || "idea") === c);
      if (!ps.length) continue;
      root.append(h("h2", { class: "h" }, "".concat(c, " (").concat(ps.length, ")")));
      for (const p of ps) {
        const steps = p.steps || [];
        const done = steps.filter((s2) => s2.done).length;
        const inp = h("input", { type: "text", placeholder: "Next action step\u2026", "aria-label": "New step for ".concat(p.name) });
        const mins = st.where("sessions", (s2) => s2.ref === "projects:".concat(p.id)).reduce((s2, x) => s2 + (x.minutes || 0), 0);
        root.append(h(
          "details",
          { class: "sect", open: c === "active" },
          h("summary", null, p.name, h("span", { class: "pill", style: { marginLeft: "8px" } }, "".concat(done, "/").concat(steps.length))),
          h(
            "div",
            { class: "body" },
            h("div", { class: "small muted" }, [p.due && "due ".concat(p.due), p.estMin && "est ".concat(p.estMin, " min"), "logged ".concat(mins, " min")].filter(Boolean).join(" \xB7 ")),
            steps.length ? bar(done / steps.length * 100, "ok") : null,
            steps.map((s2, i) => h("div", { class: "row", style: { margin: "6px 0" } }, h("button", { class: "check", role: "checkbox", "aria-checked": String(!!s2.done), onclick: () => {
              const ns = [...steps];
              ns[i] = { ...s2, done: !s2.done };
              st.put("projects", { ...p, steps: ns });
            } }, s2.done ? "\u2713" : ""), h("span", { class: "grow" }, s2.text), h("button", { class: "btn sm ghost", "aria-label": "Remove step", onclick: () => st.put("projects", { ...p, steps: steps.filter((_, k) => k !== i) }) }, "\u2715"))),
            h("div", { class: "row" }, inp, h("button", { class: "btn sm", onclick: () => inp.value.trim() && st.put("projects", { ...p, steps: [...steps, { text: inp.value.trim(), done: false }] }) }, "Add")),
            h("div", { class: "row", style: { marginTop: "8px" } }, h("button", { class: "btn sm", onclick: () => editRecord("projects", projectFields, p) }, "Edit"))
          )
        ));
      }
    }
  }

  // js/ui/views/life.js
  var TABS2 = [["family", "Family"], ["relationship", "Relationship"], ["household", "Household"], ["pets", "Pets"], ["calendar", "Calendar"], ["inbox", "Inbox"], ["goals", "Goals"]];
  function lifeView(root) {
    var _a, _b;
    const tab = app.route.parts[0] || "family";
    root.append(h("div", { class: "subnav" }, seg(TABS2, tab, (t) => app.go("life/" + t), { label: "Life sections" })));
    (_b = (_a = { family, relationship, household, pets, calendar, inbox, goals })[tab]) == null ? void 0 : _b.call(_a, root);
  }
  var childOpts = () => [["both", "Both boys / together"], ...(app.settings.profile.children || []).map((c) => [c.id, c.name || "Child"])];
  var CHECK = [["breakfast", "Breakfast connection"], ["childled", "Undistracted child-led play (~60 min across day)"], ["learning", "Guided learning (~20\u201330 min)"], ["individual", "One-on-one moment with each boy (a few minutes, whenever it fits)"], ["indep", "Supervised independent/sibling play offered"], ["outdoor", "Outdoor / active play"], ["lifeskill", "Safe life skill"], ["dinner", "Family dinner"], ["stories", "Bedtime stories (~15 min)"]];
  var actFields = () => [{ key: "date", label: "Date", type: "date", required: true }, { key: "child", label: "With", type: "select", options: childOpts(), default: "both" }, { key: "type", label: "Type", type: "select", options: [["learning", "Learning"], ["play", "Play"], ["outing", "Outing / adventure"], ["lifeskill", "Life skill"], ["memory", "Memory"], ["other", "Other"]] }, { key: "title", label: "Activity", type: "text", required: true }, { key: "minutes", label: "Minutes", type: "number" }, { key: "adventure", label: "Count as adventure / outing (Memory Maker)", type: "toggle" }, { key: "note", label: "Memory note (minimal private detail)", type: "textarea" }];
  function family(root) {
    const st = app.store, S = app.settings, date = app.today;
    const wd = weekday(date);
    root.append(h("div", { class: "card flat small muted" }, "A planning aid, not a parenting score. These overlap \u2014 they are not separate required hours. Young children need responsive care and age-appropriate supervision; independent play is never isolation or permission to leave them alone."));
    const kindy = ["kindyFull", "kindyShort"].includes(app.actions.plan(date).tplKey);
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("h3", null, "Today's family checklist"), kindy ? h("span", { class: "pill" }, "Childcare day \u2014 adapt") : null),
      h("div", { class: "list" }, CHECK.map(([k, l]) => {
        const id = "fc:".concat(date, ":").concat(k);
        const on = !!st.get("familyActivities", id);
        return h("div", { class: "item ".concat(on ? "done" : "") }, h("button", { class: "check", role: "checkbox", "aria-checked": String(on), "aria-label": l, onclick: () => on ? st.remove("familyActivities", id) : st.put("familyActivities", { id, date, type: "checklist", key: k, title: l }) }, on ? "\u2713" : ""), h("div", { class: "grow t" }, l));
      }))
    ));
    const theme = S.themes[wd];
    const sugg = st.where("suggestions", (s2) => s2.theme === wd);
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "label" }, "".concat(WEEKDAY_NAMES[wd], " theme")),
      h("h3", null, theme),
      sugg.length ? h("div", { class: "list" }, sugg.map((s2) => h(
        "div",
        { class: "item" },
        h("div", { class: "grow" }, h("div", null, s2.title, h("span", { class: "pill", style: { marginLeft: "6px" } }, "".concat(s2.minutes, " min"))), h("div", { class: "tiny muted" }, "".concat(s2.materials, " \u2014 ").concat(s2.how).concat(s2.adapt ? " \xB7 " + s2.adapt : ""))),
        h("button", { class: "btn sm", onclick: () => editRecord("familyActivities", actFields(), null, { title: "Log activity", defaults: { date, child: "both", type: "learning", title: s2.title, minutes: s2.minutes }, onSaved: async (r) => {
          await award(st, "fa:".concat(r.id), "familyActivity", { date: r.date, label: r.title });
          await app.actions.checkAchievements();
        } }) }, "Did it")
      ))) : empty("\u{1F4A1}", "No suggestions for this theme yet."),
      h("details", { class: "tiny", style: { marginTop: "8px" } }, h("summary", null, "Edit suggestion library"), collectionView({ coll: "suggestions", title: "Suggestion library", fields: [{ key: "theme", label: "Weekday theme", type: "select", options: S.themes.map((t, i) => [i, "".concat(WEEKDAY_NAMES[i], ": ").concat(t)]), numericSelect: true }, { key: "title", label: "Activity", type: "text", required: true }, { key: "minutes", label: "Minutes", type: "number" }, { key: "materials", label: "Materials (avoid choking hazards)", type: "text" }, { key: "how", label: "How", type: "textarea" }, { key: "adapt", label: "Adaptation", type: "text" }], row: (s2) => ({ title: s2.title, sub: WEEKDAY_NAMES[s2.theme] }) }))
    ));
    const acts = st.where("familyActivities", (a) => a.type !== "checklist");
    const adv = acts.filter((a) => a.adventure).length;
    root.append(h("div", { class: "grid g2" }, h("div", { class: "stat" }, h("div", { class: "label" }, "Activities logged"), h("div", { class: "v" }, acts.length)), h("div", { class: "stat" }, h("div", { class: "label" }, "Adventures (Memory Maker 50)"), h("div", { class: "v" }, adv), bar(adv / 50 * 100, "ok"))));
    root.append(collectionView({
      coll: "familyActivities",
      title: "Activity & memory log",
      filter: (a) => a.type !== "checklist",
      csvName: "family-activities",
      fields: actFields(),
      defaults: () => ({ date, child: "both", type: "play" }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      onSaved: async (r, prev) => {
        if (!prev) {
          await award(st, "fa:".concat(r.id), "familyActivity", { date: r.date, label: r.title });
        }
        await app.actions.checkAchievements();
      },
      row: (a) => {
        var _a;
        return { title: "".concat(a.adventure ? "\u{1F5FA}\uFE0F " : "").concat(a.title), sub: "".concat(a.date, " \xB7 ").concat(((_a = childOpts().find(([v]) => v === a.child)) == null ? void 0 : _a[1]) || "").concat(a.minutes ? " \xB7 ".concat(a.minutes, " min") : ""), right: st.where("attachments", (p) => p.linkedId === a.id).length ? "\u{1F4F7}" : "" };
      }
    }));
    if (S.modules.photos) {
      const last = acts.sort((a, b) => b.createdAt - a.createdAt)[0];
      if (last) root.append(h("div", { class: "small muted" }, "Photos for latest memory: ".concat(last.title)), photoBlock("familyActivity", last.id));
    }
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("h3", null, "Children"), h("button", { class: "btn sm", onclick: () => editChildren() }, "Edit")),
      (S.profile.children || []).length ? S.profile.children.map((c) => {
        var _a;
        return h("div", { class: "small" }, "".concat(c.name || "Child", " \u2014 age ").concat((_a = c.ageAtStart) != null ? _a : "?", " at campaign start").concat(c.notes ? " \xB7 " + c.notes : ""));
      }) : h("div", { class: "small muted" }, "No children profiles. Import your preset or add here."),
      h("div", { class: "tiny dim", style: { marginTop: "6px" } }, "Wake ".concat(S.childrenWake, " \xB7 bed ").concat(S.childrenBed, ". Adapt to actual needs. Age-appropriate screen & sleep guidance \u2014 no grading of children."))
    ));
  }
  function editChildren() {
    const S = app.settings;
    const kids = structuredClone(S.profile.children || []);
    const body2 = h("div");
    const draw = () => body2.replaceChildren(...kids.map((k, i) => {
      var _a;
      return h("div", { class: "card flat" }, h("label", { class: "field" }, h("span", null, "Name / label"), h("input", { type: "text", value: k.name || "", oninput: (e) => {
        k.name = e.target.value;
      } })), h("label", { class: "field" }, h("span", null, "Age at campaign start"), h("input", { type: "number", value: (_a = k.ageAtStart) != null ? _a : "", oninput: (e) => {
        k.ageAtStart = e.target.value === "" ? null : Number(e.target.value);
      } })), h("label", { class: "field" }, h("span", null, "Notes (naps, quiet time)"), h("input", { type: "text", value: k.notes || "", oninput: (e) => {
        k.notes = e.target.value;
      } })), h("button", { class: "btn sm danger", onclick: () => {
        kids.splice(i, 1);
        draw();
      } }, "Remove"));
    }), h("button", { class: "btn sm", onclick: () => {
      kids.push({ id: "c" + Date.now().toString(36), name: "", ageAtStart: null });
      draw();
    } }, "+ Child"));
    draw();
    sheet("Children", body2, { actions: [{ label: "Save", kind: "primary", onClick: () => app.store.saveSettings((s2) => {
      s2.profile.children = kids;
      return s2;
    }) }] });
  }
  function relationship(root) {
    const st = app.store, S = app.settings, date = app.today;
    const connId = "conn:".concat(date);
    const conn = st.get("relationship", connId);
    const nextSun = addDays(date, (6 - weekday(date) + 7) % 7);
    const sunOcc = st.get("occurrences", "blk:".concat(nextSun, ":e_date"));
    root.append(h("div", { class: "card flat small muted" }, "Planned actions only. No scoring of your partner, no intimacy tracking, no chore competition, no implied obligation. Date night can move by agreement \u2014 never silently replaced by work."));
    root.append(h(
      "div",
      { class: "card hero" },
      h(
        "div",
        { class: "row between" },
        h("div", null, h("div", { class: "label" }, "Daily phone-free connection"), h("div", null, conn ? "Done today \u2713" : "Not yet today")),
        h("button", { class: "btn ".concat(conn ? "" : "primary"), onclick: async () => {
          if (conn) {
            await st.remove("relationship", connId);
            await reverse(st, connId);
          } else {
            await st.put("relationship", { id: connId, date, type: "connection", title: "Phone-free connection" });
            await award(st, connId, "connection", { date });
          }
        } }, conn ? "Undo" : "Mark done")
      ),
      h("hr"),
      h("div", { class: "label" }, "Next protected date night"),
      h("div", null, "".concat(WEEKDAY_NAMES[6], " ").concat(fmtDateShort(nextSun), " \xB7 ").concat(S.evening.sun.priorities[0] === "date" ? "protected" : "not configured").concat(sunOcc ? " \xB7 " + sunOcc.status : ""))
    ));
    root.append(collectionView({
      coll: "relationship",
      title: "Dates, check-ins & ideas",
      filter: (r) => r.type !== "connection",
      csvName: "relationship",
      defaults: () => ({ date, type: "idea" }),
      sort: (a, b) => (a.date || "") < (b.date || "") ? 1 : -1,
      fields: [{ key: "type", label: "Type", type: "select", options: [["date", "Date night"], ["checkin", "Check-in"], ["idea", "Idea / shared goal"], ["important", "Important date"]] }, { key: "title", label: "Title", type: "text", required: true }, { key: "date", label: "Date", type: "date" }, { key: "done", label: "Done", type: "toggle" }, { key: "recurYearly", label: "Repeats yearly (important dates)", type: "toggle" }, { key: "note", label: "Note", type: "textarea" }],
      onSaved: async (r) => {
        if (r.type === "date" && r.done) await award(st, "dateNight:".concat(r.date), "dateNight", { date: r.date });
      },
      row: (r) => ({ title: "".concat({ date: "\u2764\uFE0F", checkin: "\u{1F4AC}", idea: "\u{1F4A1}", important: "\u{1F4C5}" }[r.type] || "", " ").concat(r.title), sub: "".concat(r.date || "").concat(r.done ? " \xB7 done" : "") })
    }));
    root.append(h("div", { class: "card" }, h("h3", null, "Partner's availability"), h("p", { class: "small muted" }, 'Unknown by default. Add work/availability blocks as calendar events (type "Partner schedule") \u2014 they appear on your timeline as context and protect both adults\' agreed personal time.'), h("button", { class: "btn sm", onclick: () => editRecord("calendarEvents", eventFields(), null, { defaults: { date, type: "partner" } }) }, "+ Partner block")));
  }
  var FREQS = [["daily", "Daily"], ["days", "Specific weekdays"], ["weekly", "Weekly"], ["fortnightly", "Fortnightly"], ["monthly", "Monthly"], ["quarterly", "Quarterly"], ["sixMonthly", "Six-monthly"], ["yearly", "Yearly"], ["once", "Once"], ["asNeeded", "As needed"]];
  var taskFields = () => [
    { key: "title", label: "Task", type: "text", required: true },
    { key: "active", label: "Active", type: "toggle", default: true },
    { key: "owner", label: "Responsibility", type: "select", options: [["mine", "Mine"], ["notMine", "Not mine"], ["optional", "Optional"]], default: "mine" },
    { key: "cat", label: "Category", type: "select", options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]), default: "household" },
    { key: "freqType", label: "Frequency", type: "select", options: FREQS, required: true, default: "weekly" },
    { key: "freqDays", label: "Weekday(s)", type: "multi", options: WEEKDAY_NAMES.map((d, i) => [i, d.slice(0, 3)]), numeric: true },
    { key: "freqDom", label: "Day of month (monthly)", type: "number" },
    { key: "freqDate", label: "Date (once) or MM-DD (yearly)", type: "text", placeholder: "2027-03-01 or 07-01" },
    { key: "time", label: "Preferred time (optional)", type: "time" },
    { key: "priority", label: "Priority (1 high \u2013 5 low)", type: "number", default: 3 },
    { key: "effortMin", label: "Active effort (min)", type: "number", default: 15 },
    { key: "waitMin", label: "Waiting time (min, e.g. laundry cycle)", type: "number" },
    { key: "carry", label: "If missed", type: "select", options: [["inherit", "Use global policy"], ["rollForward", "Roll forward"], ["skip", "Skip"], ["keepOverdue", "Keep overdue"]], default: "inherit" },
    { key: "xpRule", label: "XP rule", type: "select", options: () => Object.entries(app.settings.xpRules).map(([k, v]) => [k, "".concat(v.label, " (").concat(v.xp, ")")]), default: "chore" },
    { key: "safety", label: "Safety dependency / note", type: "text" },
    { key: "notes", label: "Notes", type: "textarea" }
  ];
  var taskToForm = (t) => {
    var _a, _b, _c, _d, _e;
    return { ...t, freqType: (_a = t.freq) == null ? void 0 : _a.type, freqDays: ((_b = t.freq) == null ? void 0 : _b.days) || [], freqDom: (_d = (_c = t.freq) == null ? void 0 : _c.dayOfMonth) != null ? _d : null, freqDate: ((_e = t.freq) == null ? void 0 : _e.date) || "" };
  };
  var formToTask = (r) => {
    const { freqType, freqDays, freqDom, freqDate, ...rest } = r;
    return { ...rest, freq: { type: freqType, days: (freqDays == null ? void 0 : freqDays.length) ? freqDays : void 0, dayOfMonth: freqDom || void 0, date: freqDate || void 0 } };
  };
  function household(root) {
    var _a;
    const st = app.store, S = app.settings, date = app.today;
    const tpls = st.all("taskTemplates");
    const groups = ["daily", "days", "weekly", "fortnightly", "monthly", "quarterly", "sixMonthly", "yearly", "once", "asNeeded"];
    const plan = app.actions.plan(date);
    const tasks = app.actions.todaysTasks(date).filter((t) => {
      var _a2;
      return ((_a2 = t.occ) == null ? void 0 : _a2.status) !== "complete" && t.period.due <= date;
    });
    const fit = fitTasks(tasks, plan.blocks, S, plan.tplKey);
    root.append(h(
      "div",
      { class: "card hero" },
      h("div", { class: "label" }, "Today's household load"),
      h("div", { class: "big" }, "".concat(fit.used, " / ").concat(fit.capacity, " min")),
      h("div", { class: "small muted" }, "Active labour fitted into supervised/buffer windows. Waiting time ".concat(fit.waiting, " min. Buffer kept: ").concat(fit.bufferReserve, " min.").concat(fit.unplaced.length ? " ".concat(fit.unplaced.length, " task(s) overflow to backlog.") : "")),
      h("div", { class: "row wrap", style: { marginTop: "8px" } }, h("button", { class: "btn sm", onclick: () => presetPreview() }, "Preset: ".concat(S.householdPreset === "partnerWorking" ? "Partner working" : "Current workload")), h("button", { class: "btn sm primary", onclick: () => editRecord("taskTemplates", taskFields(), null, { defaults: taskToForm({ freq: { type: "weekly" }, active: true, owner: "mine", priority: 3, effortMin: 15, xpRule: "chore", cat: "household", area: "household" }), transform: formToTask }) }, "+ Task"))
    ));
    root.append(h("p", { class: "small muted" }, 'Activate only what applies. No assumption that every task is solely yours. "Done elsewhere" records the current period without duplicating records.'));
    for (const g of groups) {
      const ts = tpls.filter((t) => {
        var _a2;
        return ((_a2 = t.freq) == null ? void 0 : _a2.type) === g;
      });
      if (!ts.length) continue;
      const on = ts.filter((t) => t.active && t.owner !== "notMine").length;
      root.append(h(
        "details",
        { class: "sect", open: g === "daily" },
        h("summary", null, ((_a = FREQS.find(([k]) => k === g)) == null ? void 0 : _a[1]) || g, h("span", { class: "pill", style: { marginLeft: "8px" } }, "".concat(on, "/").concat(ts.length, " active"))),
        h("div", { class: "body" }, h("div", { class: "list" }, ts.map((t) => {
          const p = periodFor(t, date, S);
          const occ = p ? st.get("occurrences", occIdFor(t, p)) : null;
          return h(
            "div",
            { class: "item" },
            h("input", { type: "checkbox", class: "tog", checked: !!t.active, "aria-label": "Active: ".concat(t.title), onchange: (e) => st.put("taskTemplates", { ...t, active: e.target.checked }) }),
            h("div", { class: "grow", style: { cursor: "pointer" }, onclick: () => editRecord("taskTemplates", taskFields(), taskToForm(t), { transform: formToTask }) }, h("div", { class: "t" }, t.title, t.preset === "partnerWorking" ? h("span", { class: "pill", style: { marginLeft: "6px" } }, "partner-working preset") : null), h("div", { class: "tiny muted" }, "".concat(t.owner === "notMine" ? "not mine \xB7 " : t.owner === "optional" ? "optional \xB7 " : "").concat(t.effortMin || 0, " min").concat(t.freq.days ? " \xB7 " + t.freq.days.map((d) => WEEKDAY_NAMES[d].slice(0, 3)).join("/") : "").concat(t.lastDone ? " \xB7 last " + t.lastDone : "").concat(p ? " \xB7 due ".concat(p.due) : ""))),
            t.active && p && (occ == null ? void 0 : occ.status) !== "complete" ? h("button", { class: "btn sm ghost", onclick: async () => {
              await app.actions.ensureDay(date);
              const id = occIdFor(t, p);
              if (!st.get("occurrences", id)) await st.put("occurrences", { id, date, kind: "task", sourceId: t.id, title: t.title, cat: t.cat, periodKey: p.key, status: "scheduled" });
              await app.actions.setStatus(id, "complete", "Done elsewhere");
              await st.put("taskTemplates", { ...t, lastDone: date });
            } }, "Done elsewhere") : (occ == null ? void 0 : occ.status) === "complete" ? h("span", { class: "pill ok" }, "done") : null
          );
        })))
      ));
    }
  }
  function presetPreview() {
    const st = app.store, S = app.settings;
    const extra = st.where("taskTemplates", (t) => t.preset === "partnerWorking");
    const mins = extra.reduce((s2, t) => s2 + (t.freq.type === "daily" ? (t.effortMin || 0) * 7 : t.effortMin || 0), 0);
    const to = S.householdPreset === "partnerWorking" ? "current" : "partnerWorking";
    sheet("Household responsibility preset", h(
      "div",
      null,
      h("p", null, "Switch to: ".concat(to === "partnerWorking" ? "Increased home responsibility (partner working)" : "Current workload")),
      h("div", { class: "label" }, "Tasks affected"),
      extra.map((t) => h("div", { class: "small" }, "\u2022 ".concat(t.title, " (").concat(t.freq.type, ", ").concat(t.effortMin, " min)"))),
      h("p", { class: "small" }, "Capacity change: ".concat(to === "partnerWorking" ? "+" : "\u2212").concat(mins, " min/week of active labour.")),
      h("p", { class: "tiny dim" }, "No percentages or assignments are assumed before agreement. Activate individual tasks after enabling. Existing records are not duplicated.")
    ), {
      actions: [{ label: "Cancel" }, { label: "Apply", kind: "primary", onClick: async () => {
        await st.saveSettings({ householdPreset: to });
        if (to === "partnerWorking") for (const t of extra) await st.put("taskTemplates", { ...t, active: true });
        else for (const t of extra) await st.put("taskTemplates", { ...t, active: false });
        toast("Preset applied");
      } }]
    });
  }
  function pets(root) {
    const st = app.store;
    root.append(h("p", { class: "small muted" }, "Care reminders follow the needs you enter. Reptile and fish feeding frequencies are not prescribed without proper husbandry details. Supervise children around animals."));
    root.append(collectionView({
      coll: "pets",
      title: "Pet profiles",
      search: false,
      fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "species", label: "Species", type: "text" }, { key: "feeding", label: "Feeding schedule (as advised)", type: "text" }, { key: "care", label: "Care needs (enclosure, water, temperature\u2026)", type: "textarea" }, { key: "vet", label: "Vet / supplier", type: "text" }, { key: "notes", label: "Notes", type: "textarea" }],
      row: (p) => h(
        "div",
        { class: "item" },
        h("div", { class: "grow" }, h("div", null, p.name, " ", h("span", { class: "pill" }, p.species || "?")), h("div", { class: "tiny muted" }, p.feeding || "Feeding schedule not set")),
        h("button", { class: "btn sm", onclick: () => editRecord("taskTemplates", taskFields(), taskToForm({ title: "".concat(p.name, ": care task"), freq: { type: "weekly" }, active: true, owner: "mine", priority: 2, effortMin: 10, xpRule: "chore", cat: "household", area: "pets", petId: p.id }), { title: "Add care reminder", transform: formToTask }) }, "+ Reminder")
      )
    }));
  }
  var eventFields = () => [{ key: "title", label: "Title", type: "text", required: true }, { key: "date", label: "Date", type: "date", required: true }, { key: "type", label: "Type", type: "select", options: [["appointment", "Appointment"], ["birthday", "Birthday"], ["outing", "Family outing"], ["kindyClosure", "Childcare closure"], ["holiday", "School/kindy holiday"], ["partner", "Partner schedule"], ["illness", "Illness / recovery"], ["other", "Other"]], default: "appointment" }, { key: "start", label: "Start", type: "time" }, { key: "end", label: "End", type: "time" }, { key: "endDate", label: "Ends (multi-day holidays)", type: "date" }, { key: "recurYearly", label: "Repeats yearly", type: "toggle" }, { key: "notes", label: "Notes", type: "text" }];
  async function afterEvent(e) {
    if (["holiday", "kindyClosure"].includes(e.type) && e.endDate && e.endDate > e.date) {
      for (let d = addDays(e.date, 1); d <= e.endDate; d = addDays(d, 1)) await app.store.put("calendarEvents", { ...e, id: "".concat(e.id, "~").concat(d), date: d, parent: e.id, endDate: null });
    }
    if (e.type === "illness") await app.actions.setOverride(e.date, { flags: { illness: true } });
  }
  function calendar(root) {
    const st = app.store, date = app.today;
    const evs = st.all("calendarEvents");
    const upcoming = [];
    for (let i = 0; i < 60; i++) {
      const d = addDays(date, i);
      const list = evs.filter((e) => e.date === d || e.recurYearly && e.date.slice(5) === d.slice(5) && e.date <= d);
      if (list.length) upcoming.push([d, list]);
    }
    root.append(h("div", { class: "row between" }, h("h2", { class: "h" }, "Next 60 days"), h("button", { class: "btn sm primary", onclick: () => editRecord("calendarEvents", eventFields(), null, { defaults: { date, type: "appointment" }, onSaved: afterEvent }) }, "+ Event")));
    root.append(h("div", { class: "card" }, upcoming.length ? upcoming.map(([d, list]) => h("div", { style: { marginBottom: "10px" } }, h("div", { class: "label" }, "".concat(WEEKDAY_NAMES[weekday(d)], " ").concat(fmtDateShort(d)).concat(d === date ? " \xB7 today" : "")), list.map((e) => h("div", { class: "item", style: { cursor: "pointer", minHeight: "44px" }, onclick: () => editRecord("calendarEvents", eventFields(), e, { onSaved: afterEvent }) }, h("span", { class: "time" }, e.start || "all day"), h("div", { class: "grow" }, e.title, h("div", { class: "tiny muted" }, e.type, e.recurYearly ? " \xB7 yearly" : "")))))) : empty("\u{1F4C5}", "No upcoming events. Personal record only \u2014 not a shared calendar account.")));
    root.append(h("p", { class: "tiny dim" }, "Childcare closures and holidays switch that day to the home template automatically. Timed appointments appear on the timeline with conflicts shown. Birthdays and appointments are only stored when you enter them."));
  }
  function inbox(root) {
    const st = app.store;
    const input = h("input", { type: "text", placeholder: "Capture anything\u2026 (repair, idea, errand)", "aria-label": "Capture to inbox" });
    const add = async () => {
      if (!input.value.trim()) return;
      await st.put("inbox", { title: input.value.trim(), status: "open", kind: "item", created: app.today });
      input.value = "";
    };
    input.addEventListener("keydown", (e) => e.key === "Enter" && add());
    root.append(h("div", { class: "card" }, h("div", { class: "row" }, input, h("button", { class: "btn primary", onclick: add }, "Add"))));
    const items = st.where("inbox", (i) => i.status === "open" && i.kind !== "purchase").sort((a, b) => b.createdAt - a.createdAt);
    root.append(h("div", { class: "card" }, h("h3", null, "Inbox (".concat(items.length, ")")), items.length ? h("div", { class: "list" }, items.map((i) => h(
      "div",
      { class: "item" },
      h("div", { class: "grow", style: { cursor: "pointer" }, onclick: () => editRecord("inbox", [{ key: "title", label: "Item", type: "text", required: true }, { key: "category", label: "Category", type: "select", options: ["repair", "improvement", "equipment fault", "pest control", "disposal", "errand", "idea", "appointment", "other"] }, { key: "costCents", label: "Cost", type: "money" }, { key: "note", label: "Note", type: "textarea" }], i) }, h("div", null, i.title), h("div", { class: "tiny muted" }, "".concat(i.category || "").concat(i.costCents ? " \xB7 " + money(i.costCents) : "").concat(st.where("attachments", (a) => a.linkedId === i.id).length ? " \xB7 \u{1F4F7}" : ""))),
      h("button", { class: "btn sm", onclick: () => formSheet("Schedule", [{ key: "date", label: "Date", type: "date", required: true, default: addDays(app.today, 1) }, { key: "time", label: "Time", type: "time" }, { key: "effortMin", label: "Minutes", type: "number", default: 30 }], {}, async (v) => {
        await st.batch([{ coll: "taskTemplates", put: { id: "once_" + i.id, title: i.title, cat: "household", area: "inbox", freq: { type: "once", date: v.date }, time: v.time, effortMin: v.effortMin, priority: 2, owner: "mine", active: true, xpRule: "chore", carry: "rollForward", inboxId: i.id } }, { coll: "inbox", put: { ...i, status: "scheduled", scheduledDate: v.date } }]);
      }) }, "Schedule"),
      h("button", { class: "btn sm ghost", onclick: () => sheet(i.title, h(
        "div",
        { class: "grid g2" },
        h("button", { class: "btn", onclick: async () => {
          var _a;
          await st.put("projects", { name: i.title, status: "idea", area: "personal", steps: [] });
          await st.put("inbox", { ...i, status: "done" });
          (_a = document.querySelector(".scrim")) == null ? void 0 : _a.remove();
        } }, "\u2192 Project"),
        h("button", { class: "btn", onclick: async () => {
          var _a;
          await st.put("inbox", { ...i, status: "done" });
          (_a = document.querySelector(".scrim")) == null ? void 0 : _a.remove();
        } }, "\u2713 Done"),
        h("button", { class: "btn", onclick: async () => {
          var _a;
          await st.put("inbox", { ...i, status: "dropped" });
          (_a = document.querySelector(".scrim")) == null ? void 0 : _a.remove();
        } }, "\u2715 Drop"),
        h("label", { class: "btn" }, "\u{1F4F7} Photo", h("input", { type: "file", accept: "image/*", class: "sr", onchange: async (e) => {
          const f = e.target.files[0];
          if (f) {
            await st.put("attachments", { dataUrl: await readPhoto(f), linkedType: "inbox", linkedId: i.id, kind: "inbox" });
            toast("Photo attached");
          }
        } }))
      )) }, "\u22EF")
    ))) : empty("\u{1F4E5}", "Inbox zero.")));
    const backlog = st.where("taskTemplates", (t) => {
      var _a;
      return ((_a = t.freq) == null ? void 0 : _a.type) === "asNeeded" && t.active;
    });
    if (backlog.length) root.append(h("div", { class: "card" }, h("h3", null, "Backlog (as needed)"), backlog.map((t) => h("div", { class: "small" }, "\u2022 ", t.title))));
  }
  function goals(root) {
    const st = app.store;
    const fields = [{ key: "title", label: "Objective", type: "text", required: true }, { key: "category", label: "Category", type: "select", options: ["health", "family", "relationship", "business", "study", "finance", "home", "enjoyment", "personal", "faith"] }, { key: "horizon", label: "Horizon", type: "select", options: [["1y", "Annual"], ["5y", "5-year vision"], ["10y", "10-year vision"]], default: "1y" }, { key: "metric", label: "Target metric", type: "text" }, { key: "unit", label: "Unit", type: "text" }, { key: "baseline", label: "Baseline (blank = unknown)", type: "number" }, { key: "current", label: "Current", type: "number" }, { key: "target", label: "Target", type: "number" }, { key: "deadline", label: "Deadline", type: "date" }, { key: "milestonesText", label: "Milestones (one per line)", type: "textarea" }, { key: "actions", label: "Actions", type: "textarea" }, { key: "status", label: "Status", type: "select", options: ["active", "paused", "achieved", "dropped"] }, { key: "reviewFreq", label: "Review", type: "select", options: ["weekly", "monthly", "quarterly"] }];
    const transform = (r) => ({ ...r, milestones: (r.milestonesText || "").split("\n").map((x) => x.trim()).filter(Boolean).map((t) => {
      var _a;
      return { text: t, done: ((_a = (r.milestones || []).find((m) => m.text === t)) == null ? void 0 : _a.done) || false };
    }) });
    const toForm = (g) => ({ ...g, milestonesText: (g.milestones || []).map((m) => m.text).join("\n") });
    root.append(h("div", { class: "row between" }, h("h2", { class: "h" }, "Goals"), h("button", { class: "btn sm primary", onclick: () => editRecord("goals", fields, null, { defaults: { status: "active", horizon: "1y" }, transform }) }, "+ Goal")));
    for (const hz of [["1y", "Annual"], ["5y", "5-year vision"], ["10y", "10-year vision"]]) {
      const gs = st.where("goals", (g) => (g.horizon || "1y") === hz[0]);
      if (!gs.length) continue;
      root.append(h("h2", { class: "h" }, hz[1]));
      for (const g of gs) {
        const prog = isNum(g.target) && isNum(g.current) ? (isNum(g.baseline) && g.target !== g.baseline ? (g.current - g.baseline) / (g.target - g.baseline) : g.current / g.target) * 100 : null;
        root.append(h(
          "div",
          { class: "card", style: { cursor: "pointer" }, onclick: (e) => {
            if (e.target.closest("button")) return;
            editRecord("goals", fields, toForm(g), { transform });
          } },
          h("div", { class: "row between" }, h("h3", { style: { margin: 0 } }, g.title), h("span", { class: "pill ".concat(g.status === "achieved" ? "ok" : "") }, g.category || "")),
          prog != null ? h("div", { style: { margin: "6px 0" } }, bar(prog, "ok"), h("div", { class: "tiny muted" }, "".concat(g.current, " / ").concat(g.target, " ").concat(g.unit || ""))) : h("div", { class: "tiny muted" }, g.metric ? "".concat(g.metric, ": targets unset") : "Metric unset \u2014 fill in when ready."),
          (g.milestones || []).map((m, i) => h("div", { class: "row", style: { margin: "4px 0" } }, h("button", { class: "check", role: "checkbox", "aria-checked": String(!!m.done), style: { width: "26px", height: "26px" }, onclick: () => {
            const ms = [...g.milestones];
            ms[i] = { ...m, done: !m.done };
            st.put("goals", { ...g, milestones: ms });
          } }, m.done ? "\u2713" : ""), h("span", { class: "small" }, m.text))),
          h("div", { class: "tiny dim" }, "".concat(g.deadline ? "by " + g.deadline + " \xB7 " : "", "review ").concat(g.reviewFreq || "monthly"))
        ));
      }
    }
  }

  // js/core/coach.js
  var L = (p, c = null) => ({ p, c: c != null ? c : p });
  var LINES = {
    military: {
      morning: [L("05:00. Feet on the floor. The day doesn't care how you feel.", "05:00. Feet on the floor. Let's move."), L("Water, espresso, checks. Run the drill."), L("Nobody's coming to do it for you. Get fucking moving.", "Nobody's coming to do it for you. Get moving.")],
      procrastinating: [L("You've spent enough time thinking about doing it. Start the fucking job.", "You've spent enough time thinking about it. Start the job."), L("Five minutes. Start the timer. Momentum does the rest."), L("Stop planning the war and fight it.")],
      hydration: [L("Your water bottle isn't a decoration. Drink some water."), L("Hydration check. Drink to thirst, stay on the cue.")],
      family: [L("Put the fucking phone down. Your boys won't be this age forever.", "Put the phone down. Your boys won't be this age forever."), L("Eyes up. This block belongs to them."), L("Be present. That is the mission right now.")],
      budget: [L("Is this worth the hours you worked to pay for it?"), L("Sleep on it. Purchases survive 24 hours; impulses don\u2019t.")],
      gaming: [L("You've earned your scheduled downtime. Enjoy it."), L("Protected time. Switch off properly \u2014 no guilt.")],
      bedtime: [L("Shut it down. Tomorrow depends on tonight's recovery."), L("Screens off. Lights out is an order, not a suggestion.")],
      missed: [L("Identify what went wrong. Reschedule it. Move forward."), L("Missed it. No drama. Fix the plan and execute the next block.")],
      illness: [L("Recovery is the assignment. Do not train through an injury."), L("Rest properly. Pushing through sickness is not discipline.")],
      dayComplete: [L("100%. Mission accomplished. Anything else is a fucking bonus.", "100%. Mission accomplished. Anything else is a bonus."), L("Core goals done. Stand down and recover.")],
      workout: [L("Fifteen minutes. Every set to failure, clean form. Move.", "Fifteen minutes. Every set to failure, clean form."), L("Form first. The weight follows. Get to fucking work.", "Form first. The weight follows. Get to work.")],
      mission: [L("Define the outcome. Start the clock. Finish the job."), L("One clear objective tonight. Execute it and log it.")],
      date: [L("Date night is protected. Phone away. Be there."), L("This is non-negotiable time. Show up for her.")],
      review: [L("Debrief. One win, one adjustment. Then plan tomorrow."), L("Look at the numbers honestly. Adjust, don\u2019t judge.")],
      overdue: [L("You've got overdue items. Pick one and kill it.", "You've got overdue items. Pick one and finish it."), L("Overdue list is growing. Reschedule or execute \u2014 no limbo.")],
      earlyWake: [L("Kids are up early. Shortened morning \u2014 essentials only. Adapt and carry on.")],
      fasting: [L("Fast is a tool, not a test. Eat if you need to."), L("No extra credit for going longer. Eat on plan.")],
      idle: [L("Next block is set. Know it, prepare for it."), L("Stay ahead of the clock.")],
      planChange: [L("Plan changed for a legit reason. That is compliance, not failure.")]
    },
    standard: {
      morning: [L("Good morning. Start with water and your first check-in.")],
      procrastinating: [L("Try starting with just five minutes on the next task.")],
      hydration: [L("Time for some water.")],
      family: [L("Family time \u2014 a good moment to put the phone away.")],
      budget: [L("Worth a pause: is this purchase worth the hours behind it?")],
      gaming: [L("Enjoy your scheduled downtime.")],
      bedtime: [L("Time to wind down. Good sleep sets up tomorrow.")],
      missed: [L("Something slipped \u2014 that's okay. Reschedule and keep going.")],
      illness: [L("Rest and recover. Skip training while unwell.")],
      dayComplete: [L("Great work today. Time to rest.")],
      workout: [L("Warm up and focus on good form.")],
      mission: [L("Set a clear goal for this session.")],
      date: [L("Enjoy your evening together.")],
      review: [L("Take a moment to review how things went.")],
      overdue: [L("You have some overdue items to reschedule or complete.")],
      earlyWake: [L("Early start today \u2014 keep the morning to essentials.")],
      fasting: [L("Eat when you need to \u2014 no pressure to extend.")],
      idle: [L("Your next block is coming up.")],
      planChange: [L("Plan adjusted \u2014 that counts as staying on track.")]
    }
  };
  var NEUTRAL = {
    block: (t) => "Next: ".concat(t),
    hydration: () => "Hydration reminder",
    bedtime: () => "Wind-down time",
    fasting: () => "Fasting timer update",
    timer: () => "Timer finished",
    generic: () => "Reminder"
  };
  function neutralText(kind, arg) {
    return (NEUTRAL[kind] || NEUTRAL.generic)(arg);
  }
  function hash(s2) {
    let h2 = 2166136261;
    for (const ch of s2) {
      h2 ^= ch.charCodeAt(0);
      h2 = Math.imul(h2, 16777619);
    }
    return h2 >>> 0;
  }
  function contextFor(state) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (state.illness) return "illness";
    if (state.earlyWake && state.section === "morning") return "earlyWake";
    if (state.dayComplete) return "dayComplete";
    if (((_a = state.current) == null ? void 0 : _a.cat) === "sleep" || state.nowMin >= state.bedMin - 30) return "bedtime";
    if (((_b = state.current) == null ? void 0 : _b.mission) === "date") return "date";
    if (((_c = state.current) == null ? void 0 : _c.mission) === "gaming") return "gaming";
    if ((_d = state.current) == null ? void 0 : _d.workout) return "workout";
    if ((_e = state.current) == null ? void 0 : _e.mission) return "mission";
    if ((_f = state.current) == null ? void 0 : _f.review) return "review";
    if (state.hydrationBehind > 300) return "hydration";
    if (((_g = state.current) == null ? void 0 : _g.cat) === "family") return "family";
    if (state.overdue > 0) return "overdue";
    if (state.idleMin > 20) return "procrastinating";
    if (state.section === "morning") return "morning";
    return "idle";
  }
  function message(context, cfg = {}, seed = "") {
    if (cfg.mode === "off") return null;
    const set = LINES[cfg.mode === "standard" ? "standard" : "military"];
    const arr = set[context] || set.idle;
    const line = arr[hash(seed + context) % arr.length];
    return cfg.profanity && cfg.mode !== "standard" ? line.p : line.c;
  }
  function speak(text, cfg) {
    if (!(cfg == null ? void 0 : cfg.speech) || !text || !globalThis.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = speechSynthesis.getVoices().find((v2) => v2.voiceURI === cfg.voiceURI);
      if (v) u.voice = v;
      u.rate = cfg.rate || 1;
      speechSynthesis.speak(u);
    } catch {
    }
  }

  // js/ui/moves.js
  var L2 = { torso: 30, upper: 15, fore: 14, thigh: 21, shin: 20, head: 5.5, neck: 8.5 };
  var rad = (d) => d * Math.PI / 180;
  function ik(root, target, a, b, pole) {
    const dx = target[0] - root[0], dy = target[1] - root[1];
    const d = Math.max(Math.abs(a - b) + 0.01, Math.min(a + b - 0.01, Math.hypot(dx, dy)));
    const base = Math.atan2(dy, dx);
    const off = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
    const j1 = [root[0] + a * Math.cos(base + off), root[1] + a * Math.sin(base + off)];
    const j2 = [root[0] + a * Math.cos(base - off), root[1] + a * Math.sin(base - off)];
    const dist = (p) => (p[0] - pole[0]) ** 2 + (p[1] - pole[1]) ** 2;
    const joint = dist(j1) <= dist(j2) ? j1 : j2;
    const end = [root[0] + d * Math.cos(base), root[1] + d * Math.sin(base)];
    return [joint, end];
  }
  var STAND = { hip: [50, 42], torso: 90, hands: [[51, 44], [51, 44]], feet: [[50, 1.5], [50, 1.5]], elbow: [[35, 55], [35, 55]], knee: [[95, 30], [95, 30]], toe: [[6, -1.5], [6, -1.5]] };
  var P = (o) => {
    const two = (v) => v && typeof v[0] === "number" ? [v, v] : v;
    const q = { ...STAND, ...o };
    for (const k of ["hands", "feet", "elbow", "knee", "toe"]) q[k] = two(q[k]);
    return q;
  };
  var LIE = { hip: [40, 5.5], torso: 0, feet: [22, 1.5], knee: [30, 45], toe: [-6, -1.5] };
  var MOVES = {
    pushup: {
      cue: "Hands under shoulders, body in one straight line from head to heels. Lower your chest to just above the floor, then push back up.",
      frames: [
        P({ hip: [52, 19], torso: 24, hands: [80, 1.5], elbow: [60, 45], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
        P({ hip: [54, 10], torso: 8, hands: [80, 1.5], elbow: [60, 45], feet: [15, 4], knee: [40, -20], toe: [2, -4] })
      ]
    },
    floorPress: {
      db: "end",
      cue: "Lie on your back, knees bent, feet flat. Elbows start on the floor; press both dumbbells straight up over your chest, then lower slowly.",
      frames: [
        P({ ...LIE, hands: [68, 17], elbow: [55, -5] }),
        P({ ...LIE, hands: [70, 34], elbow: [55, -5] })
      ]
    },
    fly: {
      db: "end",
      cue: "Lie on your back, dumbbells together over your chest, slight bend in the elbows. Open your arms out wide to the sides like a big hug until your elbows touch the floor, then squeeze them back up.",
      frames: [
        P({ ...LIE, hands: [70, 34], elbow: [60, 30] }),
        P({ ...LIE, hands: [71, 11], elbow: [60, 30] })
      ]
    },
    overheadExt: {
      db: "bar",
      shared: true,
      cue: "Hold one dumbbell with both hands straight above your head. Elbows point up and stay still; lower it behind your head, then straighten your arms.",
      frames: [
        P({ hands: [51, 101], elbow: [65, 90] }),
        P({ hands: [41, 77], elbow: [65, 105] })
      ]
    },
    kickback: {
      db: "end",
      cue: "Lean forward with a flat back, upper arm tucked against your side. Keep the upper arm still and straighten your arm back, then bend it again.",
      frames: [
        P({ hip: [45, 38], torso: 20, hands: [59, 33], elbow: [55, 60], feet: [[40, 1.5], [56, 1.5]] }),
        P({ hip: [45, 38], torso: 20, hands: [45, 44], elbow: [55, 60], feet: [[40, 1.5], [56, 1.5]] })
      ]
    },
    oneArmRow: {
      db: "end",
      oneSide: true,
      cue: "Staggered stance, free hand on your front knee, flat back. Pull the dumbbell up to your hip with your elbow going back, then lower. Switch sides.",
      frames: [
        P({ hip: [42, 37], torso: 22, hands: [[69, 20], [65, 23]], elbow: [[85, 35], [85, 40]], feet: [[30, 1.5], [60, 1.5]] }),
        P({ hip: [42, 37], torso: 22, hands: [[57, 40], [65, 23]], elbow: [[55, 70], [85, 40]], feet: [[30, 1.5], [60, 1.5]] })
      ]
    },
    bentRow: {
      db: "end",
      cue: "Hinge forward with a flat back, knees soft. Pull both dumbbells to your stomach, squeezing your shoulder blades together, then lower.",
      frames: [
        P({ hip: [42, 38], torso: 28, hands: [67, 24], elbow: [85, 40], feet: [46, 1.5] }),
        P({ hip: [42, 38], torso: 28, hands: [56, 42], elbow: [50, 75], feet: [46, 1.5] })
      ]
    },
    reverseFly: {
      db: "end",
      cue: "Hinge forward, arms hanging with a slight bend. Raise your arms out to the sides up to shoulder height (like wings), squeezing your upper back, then lower.",
      frames: [
        P({ hip: [42, 38], torso: 20, hands: [69, 21], elbow: [85, 35], feet: [46, 1.5] }),
        P({ hip: [42, 38], torso: 20, hands: [64, 47], elbow: [62, 72], feet: [46, 1.5] })
      ]
    },
    curl: {
      db: "end",
      cue: "Stand tall, palms facing forward, elbows pinned to your sides. Curl the dumbbells up to your shoulders, then lower slowly all the way.",
      frames: [
        P({ hands: [51, 44], elbow: [35, 55] }),
        P({ hands: [57, 68], elbow: [48, 35] })
      ]
    },
    hammer: {
      db: "bar",
      cue: "Like a curl, but palms face each other the whole time (as if holding a hammer). Elbows stay at your sides.",
      frames: [
        P({ hands: [51, 44], elbow: [35, 55] }),
        P({ hands: [57, 68], elbow: [48, 35] })
      ]
    },
    gobletSquat: {
      db: "bar",
      shared: true,
      cue: "Hold one dumbbell upright against your chest. Sit back and down until your thighs are about level with the floor, chest up, heels down, then stand.",
      frames: [
        P({ hip: [48, 42], torso: 88, hands: [56, 64], elbow: [52, 45] }),
        P({ hip: [37, 22], torso: 70, hands: [54, 43], elbow: [50, 25] })
      ]
    },
    rdl: {
      db: "end",
      cue: "Soft knees. Push your hips back and slide the dumbbells down the front of your legs with a flat back until you feel your hamstrings stretch, then drive your hips forward to stand.",
      frames: [
        P({ hip: [48, 42], hands: [50, 44] }),
        P({ hip: [38, 39], torso: 15, hands: [66, 18], elbow: [85, 30] })
      ]
    },
    reverseLunge: {
      db: "end",
      oneSide: true,
      cue: "Step one foot back and lower until your back knee nearly touches the floor; front knee stays over your foot. Push through the front heel to stand. Switch legs.",
      frames: [
        P({ hip: [50, 42], hands: [51, 44], feet: [[50, 1.5], [52, 1.5]] }),
        P({ hip: [42, 23], torso: 88, hands: [44, 25], elbow: [30, 40], feet: [[19, 4], [58, 1.5]], knee: [[35, -15], [95, 30]], toe: [[3, -4], [6, -1.5]] })
      ]
    },
    glutebridge: {
      cue: "Lie on your back, knees bent, feet flat near your bum. Squeeze your glutes and lift your hips until you are straight from knees to shoulders. Pause, then lower slowly.",
      frames: [
        P({ ...LIE, hip: [45, 5.5], feet: [27, 1.5], hands: [46, 2], elbow: [60, 10] }),
        P({ ...LIE, hip: [45, 20], torso: -28, feet: [27, 1.5], hands: [46, 2], elbow: [60, 10] })
      ]
    },
    calfRaise: {
      db: "end",
      cue: "Stand tall, dumbbells by your sides. Rise up onto your toes as high as you can, pause, then lower your heels slowly.",
      frames: [
        P({}),
        P({ hip: [50, 48], hands: [51, 50], feet: [50, 7.5], toe: [4, -7.5] })
      ]
    },
    plank: {
      hold: true,
      cue: "Forearms on the floor, elbows under your shoulders, body in one straight line. Squeeze your glutes and stomach and hold \u2014 no sagging hips.",
      frames: [
        P({ hip: [55, 11], torso: 13, hands: [98, 1.5], elbow: [84, -20], feet: [15, 4], knee: [40, -20], toe: [2, -4] }),
        P({ hip: [55, 11.6], torso: 12, hands: [98, 1.5], elbow: [84, -20], feet: [15, 4], knee: [40, -20], toe: [2, -4] })
      ]
    },
    deadBug: {
      oneSide: true,
      cue: "Lie on your back, arms straight up, knees bent over your hips. Slowly lower one arm overhead and the opposite leg out straight, keeping your lower back pressed down. Return and switch.",
      frames: [
        P({ ...LIE, hands: [70, 34], elbow: [60, 40], feet: [21, 25], knee: [40, 60], toe: [0, 5] }),
        P({ ...LIE, hands: [[98, 8], [70, 34]], elbow: [[85, 40], [60, 40]], feet: [[21, 25], [0, 9]], knee: [[40, 60], [20, 30]], toe: [[0, 5], [-1, 5]] })
      ]
    },
    legRaise: {
      cue: "Lie on your back, legs straight, lower back pressed into the floor. Lift your legs up to vertical, then lower them slowly without touching the floor.",
      frames: [
        P({ ...LIE, hands: [42, 2], elbow: [60, 10], feet: [0, 8], knee: [20, 30], toe: [-1, 5] }),
        P({ ...LIE, hands: [42, 2], elbow: [60, 10], feet: [39, 46], knee: [60, 25], toe: [5, 1] })
      ]
    },
    bicycle: {
      oneSide: true,
      cue: "Lie back with shoulders lifted, hands lightly behind your head. Bring one knee in while twisting the opposite elbow towards it, other leg straight. Switch sides in a pedalling motion.",
      frames: [
        P({ ...LIE, torso: 28, hands: [76, 27], elbow: [72, 45], feet: [[27, 22], [3, 12]], knee: [[50, 50], [20, 40]], toe: [[5, 2], [-1, 5]] }),
        P({ ...LIE, torso: 28, hands: [76, 27], elbow: [72, 45], feet: [[3, 12], [27, 22]], knee: [[20, 40], [50, 50]], toe: [[-1, 5], [5, 2]] })
      ]
    },
    russianTwist: {
      db: "bar",
      shared: true,
      cue: "Sit leaning back with knees bent and feet lifted. Hold one dumbbell with both hands and twist your shoulders to bring it beside one hip, then the other.",
      frames: [
        P({ hip: [40, 5.5], torso: 118, hands: [40, 13], elbow: [25, 15], feet: [64, 10], knee: [50, 45], toe: [5, 2] }),
        P({ hip: [40, 5.5], torso: 118, hands: [45, 25], elbow: [30, 10], feet: [64, 10], knee: [50, 45], toe: [5, 2] })
      ]
    }
  };
  var BY_ID = { ct1: "pushup", ct2: "floorPress", ct3: "fly", ct4: "overheadExt", ct5: "kickback", bb1: "oneArmRow", bb2: "bentRow", bb3: "reverseFly", bb4: "curl", bb5: "hammer", lg1: "gobletSquat", lg2: "rdl", lg3: "reverseLunge", lg4: "glutebridge", lg5: "calfRaise", co1: "plank", co2: "deadBug", co3: "legRaise", co4: "bicycle", co5: "russianTwist" };
  var BY_NAME = [[/push.?up/, "pushup"], [/floor press|bench press|chest press/, "floorPress"], [/fly|flye/, (n) => /reverse|rear/.test(n) ? "reverseFly" : "fly"], [/overhead.*(tricep|extension)|skull|french press/, "overheadExt"], [/kick.?back/, "kickback"], [/one.?arm.*row|single.?arm.*row/, "oneArmRow"], [/row/, "bentRow"], [/hammer/, "hammer"], [/curl/, "curl"], [/goblet|squat/, "gobletSquat"], [/romanian|rdl|deadlift/, "rdl"], [/lunge|split squat/, "reverseLunge"], [/bridge|hip thrust/, "glutebridge"], [/calf/, "calfRaise"], [/plank/, "plank"], [/dead.?bug/, "deadBug"], [/leg raise/, "legRaise"], [/bicycle/, "bicycle"], [/russian|twist/, "russianTwist"]];
  function moveFor(ex) {
    if (!ex) return null;
    const name = String(ex.name || ex.exName || "").toLowerCase();
    for (const [re, k] of BY_NAME) if (re.test(name)) return typeof k === "function" ? k(name) : k;
    const id = ex.id || ex.exId;
    return BY_ID[id] || null;
  }
  var NS = "http://www.w3.org/2000/svg";
  var el = (tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };
  var lerp = (a, b, t) => a + (b - a) * t;
  var lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  function solve(p) {
    const hip = p.hip, tr = rad(p.torso);
    const sh = [hip[0] + L2.torso * Math.cos(tr), hip[1] + L2.torso * Math.sin(tr)];
    const head = [sh[0] + L2.neck * Math.cos(tr), sh[1] + L2.neck * Math.sin(tr)];
    const arms = [0, 1].map((i) => {
      const [e, h2] = ik(sh, p.hands[i], L2.upper, L2.fore, p.elbow[i]);
      return { a: sh, j: e, b: h2 };
    });
    const legs = [0, 1].map((i) => {
      const [k, f] = ik(hip, p.feet[i], L2.thigh, L2.shin, p.knee[i]);
      return { a: hip, j: k, b: f };
    });
    return { hip, sh, head, arms, legs, toe: p.toe };
  }
  function interp(A, B2, t) {
    const two = (k) => [0, 1].map((i) => lerp2(A[k][i], B2[k][i], t));
    return { hip: lerp2(A.hip, B2.hip, t), torso: lerp(A.torso, B2.torso, t), hands: two("hands"), feet: two("feet"), elbow: two("elbow"), knee: two("knee"), toe: two("toe") };
  }
  var live = /* @__PURE__ */ new Set();
  var raf = 0;
  function loop(now) {
    for (const f of live) {
      if (!f.svg.isConnected) {
        live.delete(f);
        continue;
      }
      f.draw(now);
    }
    raf = live.size ? requestAnimationFrame(loop) : 0;
  }
  function moveFigure(key, { size = "sm", period: period2 = 2600, frame = null } = {}) {
    const m = MOVES[key];
    if (!m) return null;
    let x0 = Infinity, x1 = -Infinity, y1 = 0;
    for (const fr of m.frames) {
      const q = solve(fr);
      for (const pt of [q.hip, q.sh, ...q.arms.flatMap((l) => [l.j, l.b]), ...q.legs.flatMap((l) => [l.j, l.b])]) {
        x0 = Math.min(x0, pt[0]);
        x1 = Math.max(x1, pt[0]);
        y1 = Math.max(y1, pt[1]);
      }
      x0 = Math.min(x0, q.head[0] - L2.head);
      x1 = Math.max(x1, q.head[0] + L2.head);
      y1 = Math.max(y1, q.head[1] + L2.head, ...q.arms.map((l) => l.b[1] + 5));
    }
    const pad2 = 7, w0 = x1 - x0 + pad2 * 2, h0 = Math.max(y1 + pad2 + 3, 34);
    const ratio = size === "lg" ? 1.25 : 1.4;
    const W = Math.max(w0, h0 * ratio), Hh = W / ratio;
    const vx = x0 - pad2 - (W - w0) / 2, vy = -Hh + 3;
    const svg = el("svg", { viewBox: "".concat(vx.toFixed(1), " ").concat(vy.toFixed(1), " ").concat(W.toFixed(1), " ").concat(Hh.toFixed(1)), class: "movefig ".concat(size), role: "img", "aria-label": "Exercise demonstration" });
    svg.appendChild(el("line", { x1: vx, y1: 0, x2: vx + W, y2: 0, class: "mf-ground" }));
    const g = el("g", {});
    svg.appendChild(g);
    const Y = (p) => [p[0], -p[1]];
    const seg2 = (a, b, cls) => {
      const A2 = Y(a), B3 = Y(b);
      return el("line", { x1: A2[0], y1: A2[1], x2: B3[0], y2: B3[1], class: cls });
    };
    const limb = (l, cls) => [seg2(l.a, l.j, cls), seg2(l.j, l.b, cls)];
    const dumbbell = (hand, elbow, cls) => {
      if (!m.db) return [];
      const H = Y(hand);
      if (m.db === "end") return [el("rect", { x: H[0] - 3, y: H[1] - 3, width: 6, height: 6, rx: 1.2, class: cls })];
      const dx = hand[0] - elbow[0], dy = hand[1] - elbow[1], n = Math.hypot(dx, dy) || 1;
      const px = -dy / n * 5, py = dx / n * 5;
      const a = Y([hand[0] - px, hand[1] - py]), b = Y([hand[0] + px, hand[1] + py]);
      return [el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: "".concat(cls, " bar") }), el("rect", { x: a[0] - 2, y: a[1] - 2, width: 4, height: 4, class: cls }), el("rect", { x: b[0] - 2, y: b[1] - 2, width: 4, height: 4, class: cls })];
    };
    const foot = (leg, cls, toe) => seg2(leg.b, [leg.b[0] + toe[0], leg.b[1] + toe[1]], cls);
    const render2 = (p) => {
      const s2 = solve(p);
      const parts = [];
      parts.push(...limb(s2.legs[1], "mf-far"), foot(s2.legs[1], "mf-far", s2.toe[1]), ...limb(s2.arms[1], "mf-far"));
      if (!m.shared) parts.push(...dumbbell(s2.arms[1].b, s2.arms[1].j, "mf-db far"));
      parts.push(seg2(s2.hip, s2.sh, "mf-body"));
      const H = Y(s2.head);
      parts.push(el("circle", { cx: H[0], cy: H[1], r: L2.head, class: "mf-head" }));
      parts.push(...limb(s2.legs[0], "mf-near"), foot(s2.legs[0], "mf-near", s2.toe[0]), ...limb(s2.arms[0], "mf-near"));
      parts.push(...dumbbell(s2.arms[0].b, s2.arms[0].j, "mf-db"));
      while (g.firstChild) g.removeChild(g.firstChild);
      for (const x of parts) g.appendChild(x);
    };
    const [A, B2] = m.frames;
    const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (frame != null) {
      render2(frame ? B2 : A);
      return svg;
    }
    if (reduce) {
      render2(B2);
      return svg;
    }
    const f = { svg, draw: (now) => {
      const ph = now % period2 / period2;
      let t;
      if (ph < 0.15) t = 0;
      else if (ph < 0.45) t = (ph - 0.15) / 0.3;
      else if (ph < 0.6) t = 1;
      else if (ph < 0.9) t = 1 - (ph - 0.6) / 0.3;
      else t = 0;
      t = t * t * (3 - 2 * t);
      render2(interp(A, B2, t));
    } };
    render2(A);
    live.add(f);
    if (!raf) raf = requestAnimationFrame(loop);
    return svg;
  }
  var videoUrl = (name) => "https://www.youtube.com/results?search_query=".concat(encodeURIComponent("how to do ".concat(name, " dumbbell proper form")));

  // js/ui/views/health.js
  var TABS3 = [["hydration", "Water"], ["fasting", "Fasting"], ["nutrition", "Food"], ["training", "Training"], ["body", "Body"], ["sleep", "Sleep"], ["activity", "Activity"], ["habits", "Habits"]];
  function healthView(root) {
    var _a, _b;
    const tab = app.route.parts[0] || "hydration";
    root.append(h("div", { class: "subnav" }, seg(TABS3, tab, (t) => app.go("health/" + t), { label: "Health sections" })));
    (_b = (_a = { hydration, fasting, nutrition, training, body, sleep: sleepView, activity, habits })[tab]) == null ? void 0 : _b.call(_a, root);
  }
  function hydrationCard(date, { compact } = {}) {
    const A = app.actions, S = app.settings;
    const list = A.fluidsOn(date);
    const t = fluidTotals(list);
    const target = A.fluidTarget(date);
    const pct = Math.min(100, t.total / target * 100);
    const nowMin = localMinutes(app.store.now(), S.tz);
    const next = S.hydrationMilestones.find(([tm]) => toMin(tm) >= nowMin);
    const add = (ml, type2 = "water") => async (e) => {
      const before = allXp(app.store.all("xpEvents"));
      await A.addFluid(ml, type2);
      const gain = allXp(app.store.all("xpEvents")) - before;
      if (gain) {
        xpFloat(gain, e == null ? void 0 : e.clientX, e == null ? void 0 : e.clientY);
        beep("xp", S.commander.sound);
        toast("Fluid target reached. No extra credit beyond this \u2014 drink to thirst.");
      } else beep("ok", S.commander.sound);
    };
    const bottle = h(
      "div",
      { class: "bottle", "aria-hidden": "true" },
      h("div", { class: "fill", style: { height: pct + "%" } }),
      ...S.hydrationMilestones.filter(([, ml]) => ml < target).map(([tm, ml]) => h("div", { class: "mark", style: { bottom: ml / target * 100 + "%" } }, tm))
    );
    const custom = h("input", { type: "number", inputmode: "numeric", placeholder: "mL", "aria-label": "Custom mL", style: { width: "90px", minHeight: "40px" } });
    const type = h("select", { "aria-label": "Beverage type", style: { width: "110px", minHeight: "40px" } }, ["water", "coffee", "tea", "shake", "milk", "other"].map((x) => h("option", { value: x }, x)));
    return h(
      "div",
      { class: "card" },
      h(
        "div",
        { class: "row", style: { alignItems: "stretch", gap: "14px" } },
        compact ? null : bottle,
        h(
          "div",
          { class: "grow col" },
          h("div", { class: "label" }, "Hydration"),
          h("div", null, h("span", { class: "big" }, t.total), h("span", { class: "muted" }, " / ".concat(target, " mL"))),
          bar(pct, pct >= 100 ? "ok" : ""),
          h("div", { class: "tiny muted" }, "Water ".concat(t.water, " mL \xB7 other ").concat(t.other, " mL \xB7 ").concat(Math.max(0, target - t.total), " mL remaining")),
          next ? h("div", { class: "tiny muted" }, "Cue: ".concat(next[1], " mL by ").concat(next[0], " (flexible \u2014 no catch-up chugging)")) : null,
          h(
            "div",
            { class: "row wrap", style: { gap: "6px", marginTop: "4px" } },
            [250, 400, 500, 1e3].map((ml) => h("button", { class: "btn sm", onclick: add(ml) }, "+".concat(ml))),
            h("button", { class: "btn sm ghost", onclick: async () => {
              const r = await A.undoFluid(date);
              toast(r ? "Undid ".concat(r.ml, " mL") : "Nothing to undo");
            } }, "\u21B6 Undo")
          ),
          compact ? null : h("div", { class: "row", style: { gap: "6px" } }, custom, type, h("button", { class: "btn sm primary", onclick: (e) => {
            const v = Number(custom.value);
            if (v > 0 && v < 5e3) add(v, type.value)(e);
            else toast("Enter 1\u20135000 mL");
          } }, "Add"))
        )
      )
    );
  }
  function hydration(root) {
    const A = app.actions, S = app.settings, date = app.today;
    root.append(hydrationCard(date));
    const list = A.fluidsOn(date);
    const tgt = h("input", { type: "number", value: A.fluidTarget(date), "aria-label": "Today target mL" });
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Today's log"),
      list.length ? h("div", { class: "list" }, list.map((f) => h(
        "div",
        { class: "item" },
        h("span", { class: "time" }, localTime(f.ts, S.tz)),
        h("div", { class: "grow" }, "".concat(f.ml, " mL "), h("span", { class: "pill" }, f.type)),
        h("button", { class: "btn sm ghost", onclick: () => formSheet("Edit entry", [{ key: "ml", label: "mL", type: "number", required: true }, { key: "type", label: "Type", type: "select", options: ["water", "coffee", "tea", "shake", "milk", "other"] }], f, (v) => A.editFluid(f.id, v), { onDelete: () => A.deleteFluid(f.id) }) }, "Edit")
      ))) : empty("\u{1F4A7}", "No fluids logged today."),
      h("hr"),
      h("div", { class: "row" }, h("label", { class: "grow small muted" }, "Today's target (hot day / training) \u2014 mL"), h("div", { style: { width: "110px" } }, tgt), h("button", { class: "btn sm", onclick: async () => {
        const v = Number(tgt.value);
        if (!(v > 0)) return;
        await app.store.saveSettings((s2) => {
          s2.fluidOverrides = { ...s2.fluidOverrides, [date]: v };
          return s2;
        });
        await A.checkHydration(date);
      } }, "Set")),
      h("p", { class: "tiny dim" }, "Milestones are cues, not quotas. Adjust for heat, activity and medical advice. Plain water shown separately from total fluids.")
    ));
    const days = [...Array(14)].map((_, i) => addDays(date, i - 13));
    root.append(h("div", { class: "card" }, h("h3", null, "Last 14 days"), chart([{ name: "Total mL", points: days.map((d) => ({ x: d, y: A.fluidsOn(d).length ? fluidTotals(A.fluidsOn(d)).total : null })) }], { type: "bar", target: S.targets.fluidMl, title: "Fluid intake 14 days" })));
  }
  function fastingCard({ compact } = {}) {
    const A = app.actions, S = app.settings, st = app.store;
    const f = A.activeFast();
    const today = app.today;
    const plannedTonight = A.plannedFastWindow(today);
    const el2 = h("div", { class: "card" });
    const draw = () => {
      const now = st.now();
      const s2 = fastState(f, now);
      el2.replaceChildren(...[
        h("div", { class: "label" }, "Fasting"),
        f ? h(
          "div",
          null,
          h("div", { class: "timerbig" }, fmtClock(s2.elapsed)),
          h("div", { class: "small muted" }, "Started ".concat(localTime(f.startTs, S.tz)).concat(localDate(f.startTs, S.tz) !== today ? " (yesterday)" : "", " \xB7 planned ").concat(f.plannedHours, " h \u2192 ").concat(localTime(s2.plannedEndTs, S.tz))),
          bar(s2.pct * 100),
          h("div", { class: "small" }, s2.remaining > 0 ? "Next meal in ".concat(fmtDuration(s2.remaining)) : "Planned window reached \u2014 eat on plan. No credit for going longer."),
          h(
            "div",
            { class: "row wrap", style: { marginTop: "8px" } },
            h("button", { class: "btn sm primary", onclick: async () => {
              await A.endFast();
              toast("Fast ended. Eat well.");
            } }, "End fast / first meal"),
            compact ? null : h("button", { class: "btn sm ghost", onclick: () => editFast(f) }, "Correct times")
          )
        ) : h(
          "div",
          null,
          h("div", { class: "small muted" }, "Planned window ".concat(S.fasting.plannedStart, " \u2192 ").concat(plannedTonight.endLocal, " (").concat(round(plannedTonight.hours, 1), " h). Starts at your last caloric intake.")),
          h(
            "div",
            { class: "row wrap", style: { marginTop: "8px" } },
            h("button", { class: "btn sm primary", onclick: async () => {
              await A.startFast();
              toast("Fast started from now (last calories).");
            } }, "Start now (last calories)"),
            h("button", { class: "btn sm", onclick: () => formSheet("Start fast at\u2026", [{ key: "time", label: "Last calories at", type: "time", required: true, default: localTime(st.now(), S.tz) }, { key: "hours", label: "Planned hours", type: "number", default: S.targets.fastHours }], {}, async (v) => {
              let ts = zonedTs(today, v.time, S.tz);
              if (ts > st.now()) ts = zonedTs(addDays(today, -1), v.time, S.tz);
              await A.startFast(ts, v.hours);
            }) }, "Started earlier\u2026")
          )
        ),
        compact ? null : h("p", { class: "tiny dim" }, "Black coffee, tea and water are conventional calorie-free options. Fasting is not a cancer-prevention or autophagy guarantee. Ending early is fine; dizziness, symptoms or poor recovery are reasons to eat.")
      ].filter(Boolean));
    };
    draw();
    el2.dataset.tickfn = "1";
    el2._tick = () => {
      if (f) draw();
    };
    return el2;
  }
  function editFast(f) {
    const S = app.settings;
    const toLocal = (ts) => ts ? "".concat(localDate(ts, S.tz), "T").concat(localTime(ts, S.tz)) : "";
    const fromLocal = (v) => v ? zonedTs(v.slice(0, 10), v.slice(11, 16), S.tz) : null;
    formSheet(
      "Correct fast",
      [{ key: "start", label: "Start (last calories)", type: "datetime-local", required: true }, { key: "end", label: "End (first meal)", type: "datetime-local" }, { key: "plannedHours", label: "Planned hours", type: "number" }, { key: "note", label: "Note", type: "text" }],
      { start: toLocal(f.startTs), end: toLocal(f.endTs), plannedHours: f.plannedHours, note: f.note },
      async (v) => {
        await app.store.put("fasts", { ...f, startTs: fromLocal(v.start), endTs: fromLocal(v.end), plannedHours: v.plannedHours, note: v.note });
      },
      { onDelete: () => app.store.remove("fasts", f.id) }
    );
  }
  function fasting(root) {
    const S = app.settings;
    if (!S.modules.fasting) {
      root.append(h("div", { class: "card" }, "Fasting module disabled. Enable in Settings \u2192 Health."));
      return;
    }
    root.append(fastingCard());
    const list = app.store.all("fasts").filter((f) => f.endTs).sort((a, b) => b.startTs - a.startTs).slice(0, 30);
    root.append(h("div", { class: "card" }, h("h3", null, "History"), list.length ? h("div", { class: "list" }, list.map((f) => h(
      "div",
      { class: "item", onclick: () => editFast(f), style: { cursor: "pointer" } },
      h("div", { class: "grow" }, "".concat(fmtDateShort(localDate(f.startTs, S.tz)), " ").concat(localTime(f.startTs, S.tz), " \u2192 ").concat(localTime(f.endTs, S.tz)), h("div", { class: "tiny muted" }, "Planned ".concat(f.plannedHours, " h"))),
      h("span", { class: "mono" }, fmtDuration(f.endTs - f.startTs))
    ))) : empty("\u23F1\uFE0F", "No completed fasts yet.")));
    root.append(h("div", { class: "card flat small muted" }, "Default plan: ".concat(S.fasting.plannedStart, " \u2192 ").concat(S.fasting.plannedEnd, " (Friday first meal ").concat(S.fasting.fridayFirstMeal, "). Non-training nights may finish eating with family dinner. Reflux from late shakes? Train/eat earlier or shorten the fast \u2014 no penalty. Edit in Settings \u2192 Health.")));
  }
  var MAC2 = [["kcal", "kcal", "kcal"], ["protein", "Protein", "g"], ["carbs", "Carbs", "g"], ["fat", "Fat", "g"], ["fibre", "Fibre", "g"], ["fruit", "Fruit", "serves"], ["veg", "Veg", "serves"]];
  var foodFields = [{ key: "name", label: "Food", type: "text", required: true }, { type: "heading", label: "Per 100 g (from label)" }, { key: "kcal", label: "kcal / 100 g", type: "number" }, { key: "protein", label: "Protein g / 100 g", type: "number" }, { key: "carbs", label: "Carbs g / 100 g", type: "number" }, { key: "fat", label: "Fat g / 100 g", type: "number" }, { key: "fibre", label: "Fibre g / 100 g", type: "number" }, { type: "heading", label: "Inventory" }, { key: "serveGrams", label: "Typical serve (g)", type: "number" }, { key: "stockGrams", label: "In stock (g)", type: "number" }, { key: "notes", label: "Notes", type: "text" }];
  var foodTransform = (r) => ({ ...r, per100: { kcal: r.kcal, protein: r.protein, carbs: r.carbs, fat: r.fat, fibre: r.fibre } });
  function nutrition(root) {
    var _a;
    const S = app.settings, A = app.actions, st = app.store, date = app.today;
    if (!S.modules.nutrition) {
      root.append(h("div", { class: "card" }, "Nutrition module disabled in Settings."));
      return;
    }
    const sub = app.ui.nutTab || "today";
    root.append(seg([["today", "Today"], ["recipes", "Recipes"], ["foods", "Foods"], ["shopping", "Shopping"], ...S.modules.alcohol ? [["alcohol", "Alcohol"]] : []], sub, (v) => {
      app.ui.nutTab = v;
      app.render();
    }), h("div", { style: { height: "10px" } }));
    if (sub === "today") {
      const entries = A.foodOn(date);
      const t = foodDayTotals(entries);
      root.append(h(
        "div",
        { class: "card" },
        h("div", { class: "row between" }, h("h3", null, "Today's intake"), h("button", { class: "btn sm primary", onclick: () => addFoodSheet(date) }, "+ Log food")),
        h("div", { class: "grid g2" }, MAC2.map(([k, l, u]) => {
          const tg = S.targets[k];
          return h("div", null, h("div", { class: "row between small" }, h("span", null, l), h("span", { class: "mono" }, "".concat(round(t[k])).concat(tg ? " / " + tg : "", " ").concat(u))), bar(tg ? t[k] / tg * 100 : 0, t[k] >= tg ? "ok" : ""));
        })),
        t.alcoholKcal ? h("div", { class: "small muted", style: { marginTop: "6px" } }, "Includes ".concat(round(t.alcoholKcal), " kcal from alcohol.")) : null,
        h("p", { class: "tiny dim" }, "Targets are a trial estimate (not a prescription). No reward for eating below target. Missed a meal? No shame \u2014 adjust and carry on.")
      ));
      const strength = !!(app.actions.workoutKeyFor(date) || ((_a = S.evening[dayKey(date)]) == null ? void 0 : _a.strength));
      const meals = S.meals.filter((m) => strength || !m.trainingOnly);
      const shake = S.meals.find((m) => m.trainingOnly);
      const extra = !strength && shake ? Math.round(shake.protein / meals.length) : 0;
      root.append(h(
        "div",
        { class: "card" },
        h("h3", null, "Meal plan \xB7 ".concat(strength ? "training day" : "rest day (shake redistributed)")),
        h("div", { class: "list" }, meals.map((m) => {
          const logged = entries.filter((e) => e.meal === m.label);
          const p = logged.reduce((s2, e) => s2 + (e.protein || 0), 0);
          return h("div", { class: "item" }, h("span", { class: "time" }, dayKey(date) === "fri" && m.time === "11:45" ? S.fasting.fridayFirstMeal : m.time), h("div", { class: "grow" }, m.label, h("div", { class: "tiny muted" }, "Protein ".concat(round(p), " / ").concat(m.protein + extra, " g"))), h("button", { class: "btn sm", onclick: () => addFoodSheet(date, m.label) }, "+"));
        }))
      ));
      root.append(h("div", { class: "card" }, h("h3", null, "Logged"), entries.length ? h("div", { class: "list" }, entries.sort((a, b) => a.ts - b.ts).map((e) => h("div", { class: "item" }, h("span", { class: "time" }, localTime(e.ts, S.tz)), h("div", { class: "grow", style: { cursor: "pointer" }, onclick: () => formSheet("Edit food entry", [{ key: "name", label: "Name", type: "text", required: true }, { key: "meal", label: "Meal", type: "select", options: S.meals.map((m) => m.label).concat(["Snack", "Alcohol"]) }, ...MAC2.map(([k, l, u]) => ({ key: k, label: "".concat(l, " (").concat(u, ")"), type: "number" }))], e, async (v) => {
        await st.put("foodEntries", { ...e, ...v });
        await A.checkNutrition(e.date);
      }, { onDelete: () => A.deleteFood(e.id) }) }, e.name, h("div", { class: "tiny muted" }, "".concat(e.meal || "", " \xB7 ").concat(round(e.kcal), " kcal \xB7 P ").concat(round(e.protein), " C ").concat(round(e.carbs), " F ").concat(round(e.fat), " \xB7 tap to edit"))), h("button", { class: "btn sm ghost", "aria-label": "Delete entry", onclick: async () => {
        if (await confirmDialog("Delete entry?", e.name, { ok: "Delete", danger: true })) await A.deleteFood(e.id);
      } }, "\u2715")))) : empty("\u{1F37D}\uFE0F", "Nothing logged today.")));
    }
    if (sub === "foods") root.append(collectionView({ coll: "foods", title: "Foods (label values)", fields: foodFields, transform: foodTransform, csvName: "foods", row: (f) => {
      var _a2, _b, _c;
      return { title: f.name, sub: isNum(f.kcal) ? "".concat(f.kcal, " kcal \xB7 P").concat((_a2 = f.protein) != null ? _a2 : "?", " C").concat((_b = f.carbs) != null ? _b : "?", " F").concat((_c = f.fat) != null ? _c : "?", " /100 g") : "Macros unknown", right: isNum(f.stockGrams) ? "".concat(f.stockGrams, " g") : "" };
    }, emptyText: "No foods yet. Enter values from product labels \u2014 no built-in database values are invented." }));
    if (sub === "recipes") recipes(root);
    if (sub === "shopping") shopping(root);
    if (sub === "alcohol") alcohol(root);
  }
  function addFoodSheet(date, meal) {
    const st = app.store, S = app.settings;
    const recs = st.all("recipes"), foods = st.all("foods");
    const fields = [
      { key: "source", label: "From", type: "select", required: true, options: [["manual", "Quick add (manual)"], ...recs.map((r) => ["r:" + r.id, "\u{1F372} " + r.name]), ...foods.map((f) => ["f:" + f.id, "\u{1F96B} " + f.name])], default: "manual" },
      { key: "amount", label: "Servings (recipe) or grams (food)", type: "number", default: 1 },
      { key: "meal", label: "Meal", type: "select", options: S.meals.map((m) => m.label).concat(["Snack"]), default: meal },
      { type: "heading", label: "Manual values (quick add)" },
      { key: "name", label: "Name", type: "text" },
      { key: "kcal", label: "kcal", type: "number" },
      { key: "protein", label: "Protein g", type: "number" },
      { key: "carbs", label: "Carbs g", type: "number" },
      { key: "fat", label: "Fat g", type: "number" },
      { key: "fibre", label: "Fibre g", type: "number" },
      { key: "fruit", label: "Fruit serves", type: "number" },
      { key: "veg", label: "Veg serves", type: "number" }
    ];
    formSheet("Log food", fields, {}, async (v) => {
      var _a, _b;
      let e = { date, ts: st.now(), meal: v.meal, name: v.name || "Quick add", kcal: v.kcal || 0, protein: v.protein || 0, carbs: v.carbs || 0, fat: v.fat || 0, fibre: v.fibre || 0, fruit: v.fruit || 0, veg: v.veg || 0 };
      if ((_a = v.source) == null ? void 0 : _a.startsWith("r:")) {
        const r = st.get("recipes", v.source.slice(2));
        const t = recipeTotals(r, foods);
        if (!t.perServe) {
          toast("Recipe needs ingredients and yield before macros can be calculated. Logged as unknown.");
          e = { ...e, name: r.name, unknownMacros: true };
        } else {
          const n = v.amount || 1;
          e = { ...e, name: "".concat(r.name, " \xD7").concat(n), kcal: t.perServe.kcal * n, protein: t.perServe.protein * n, carbs: t.perServe.carbs * n, fat: t.perServe.fat * n, fibre: t.perServe.fibre * n };
        }
        if (r.frozenStock > 0) await st.put("recipes", { ...r, frozenStock: Math.max(0, r.frozenStock - (v.amount || 1)) });
      } else if ((_b = v.source) == null ? void 0 : _b.startsWith("f:")) {
        const f = st.get("foods", v.source.slice(2));
        const g = v.amount || f.serveGrams || 100;
        e = { ...e, name: "".concat(f.name, " ").concat(g, " g"), kcal: (f.kcal || 0) * g / 100, protein: (f.protein || 0) * g / 100, carbs: (f.carbs || 0) * g / 100, fat: (f.fat || 0) * g / 100, fibre: (f.fibre || 0) * g / 100, unknownMacros: !isNum(f.kcal) };
        if (isNum(f.stockGrams)) await st.put("foods", { ...f, stockGrams: Math.max(0, f.stockGrams - g) });
      }
      await app.actions.addFood(e);
    });
  }
  function recipes(root) {
    const st = app.store, foods = st.all("foods");
    root.append(h("div", { class: "row between" }, h("h2", { class: "h" }, "Recipes & batch meals"), h("button", { class: "btn sm primary", onclick: () => recipeEditor({ name: "", ingredients: [], yieldServings: null, frozenStock: 0 }) }, "+ Recipe")));
    const list = st.all("recipes");
    if (!list.length) root.append(empty("\u{1F372}", "No recipes."));
    for (const r of list) {
      const t = recipeTotals(r, foods);
      root.append(h(
        "div",
        { class: "card" },
        h("div", { class: "row between" }, h("h3", null, r.name), h("span", { class: "pill" }, "".concat(r.frozenStock || 0, " in freezer"))),
        t.unknown ? h("div", { class: "small warnc" }, "Macros unknown until all ingredients have label values and a yield.") : null,
        t.perServe ? h("div", { class: "small mono" }, "Per serve: ".concat(round(t.perServe.kcal), " kcal \xB7 P ").concat(round(t.perServe.protein), " \xB7 C ").concat(round(t.perServe.carbs), " \xB7 F ").concat(round(t.perServe.fat), " \xB7 yield ").concat(t.servings, " (").concat(round(t.totalGrams / t.servings), " g/serve)")) : null,
        h(
          "div",
          { class: "row wrap", style: { marginTop: "8px" } },
          h("button", { class: "btn sm", onclick: () => recipeEditor(r) }, "Edit"),
          h("button", { class: "btn sm", onclick: async () => {
            if (!r.yieldServings) return toast("Set a yield first");
            await st.put("recipes", { ...r, frozenStock: (r.frozenStock || 0) + r.yieldServings });
            toast("Batch cooked: +".concat(r.yieldServings, " serves"));
          } }, "\u{1F525} Cooked batch"),
          h("button", { class: "btn sm", onclick: () => addFoodSheet(app.today) }, "Log a serve")
        )
      ));
    }
  }
  function recipeEditor(r) {
    var _a;
    const st = app.store;
    const foods = st.all("foods");
    let ings = [...r.ingredients || []];
    const name = h("input", { type: "text", value: r.name, placeholder: "Recipe name" });
    const yieldI = h("input", { type: "number", value: (_a = r.yieldServings) != null ? _a : "", placeholder: "Unset" });
    const notes = h("textarea", null, r.notes || "");
    const rowsEl = h("div");
    const out = h("div", { class: "small mono muted" });
    const calc = () => {
      const t = recipeTotals({ ingredients: ings, yieldServings: Number(yieldI.value) || null }, foods);
      out.textContent = t.unknown ? "Totals incomplete (unknown ingredient values)." : "Total ".concat(round(t.total.kcal), " kcal \xB7 P ").concat(round(t.total.protein), " g").concat(t.perServe ? " \xB7 per serve ".concat(round(t.perServe.kcal), " kcal / P ").concat(round(t.perServe.protein), " g") : "");
    };
    const draw = () => {
      rowsEl.replaceChildren(...ings.map((ing, i) => {
        var _a2;
        return h(
          "div",
          { class: "row", style: { marginBottom: "6px" } },
          h("select", { class: "grow", onchange: (e) => {
            ings[i] = { ...ing, foodId: e.target.value };
            calc();
          } }, h("option", { value: "" }, "Choose food\u2026"), foods.map((f) => h("option", { value: f.id, selected: f.id === ing.foodId }, f.name))),
          h("input", { type: "number", value: (_a2 = ing.grams) != null ? _a2 : "", placeholder: "g", style: { width: "90px" }, oninput: (e) => {
            ings[i] = { ...ing, grams: e.target.value === "" ? null : Number(e.target.value) };
            calc();
          } }),
          h("button", { class: "btn sm ghost", "aria-label": "Remove", onclick: () => {
            ings.splice(i, 1);
            draw();
          } }, "\u2715")
        );
      }));
      calc();
    };
    draw();
    sheet(r.id ? "Edit recipe" : "New recipe", h(
      "div",
      null,
      h("label", { class: "field" }, h("span", null, "Name"), name),
      h("div", { class: "label" }, "Ingredients (grams)"),
      rowsEl,
      h("button", { class: "btn sm", onclick: () => {
        ings.push({ foodId: "", grams: null });
        draw();
      } }, "+ Ingredient"),
      foods.length ? null : h("p", { class: "small warnc" }, "Add foods with label values first (Food \u2192 Foods)."),
      h("label", { class: "field", style: { marginTop: "10px" } }, h("span", null, "Yield (servings)"), yieldI),
      out,
      h("label", { class: "field" }, h("span", null, "Notes"), notes)
    ), {
      actions: [
        ...r.id ? [{ label: "Delete", kind: "danger", onClick: async () => {
          if (!await confirmDialog("Delete recipe?", r.name, { ok: "Delete", danger: true })) return false;
          await st.remove("recipes", r.id);
        } }] : [],
        { label: "Save", kind: "primary", onClick: async () => {
          if (!name.value.trim()) {
            toast("Name required");
            return false;
          }
          await st.put("recipes", { ...r, name: name.value.trim(), ingredients: ings.filter((i) => i.foodId), yieldServings: yieldI.value === "" ? null : Number(yieldI.value), notes: notes.value });
          toast("Saved");
        } }
      ]
    });
  }
  function shopping(root) {
    const st = app.store;
    const recs = st.all("recipes");
    const foods = st.all("foods");
    const plan = app.ui.shopPlan = app.ui.shopPlan || {};
    root.append(h("div", { class: "card" }, h("h3", null, "Plan batches"), recs.length ? recs.map((r) => h("div", { class: "row between", style: { marginBottom: "6px" } }, h("span", null, r.name), h("input", { type: "number", min: 0, value: plan[r.id] || 0, style: { width: "80px" }, "aria-label": "Batches of ".concat(r.name), onchange: (e) => {
      plan[r.id] = Number(e.target.value) || 0;
      app.render();
    } }))) : empty("\u{1F6D2}", "No recipes.")));
    const need = {};
    for (const r of recs) for (const ing of r.ingredients || []) if (plan[r.id]) need[ing.foodId] = (need[ing.foodId] || 0) + (ing.grams || 0) * plan[r.id];
    const rows = Object.entries(need).map(([id, g]) => {
      var _a;
      const f = foods.find((x) => x.id === id);
      const stock = (_a = f == null ? void 0 : f.stockGrams) != null ? _a : null;
      return { f, g, stock, buy: stock == null ? g : Math.max(0, g - stock) };
    });
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Shopping list"),
      rows.length ? h("table", { class: "t" }, h("tr", null, h("th", null, "Item"), h("th", { class: "n" }, "Need g"), h("th", { class: "n" }, "Stock g"), h("th", { class: "n" }, "Buy g")), rows.map((r) => {
        var _a, _b;
        return h("tr", null, h("td", null, ((_a = r.f) == null ? void 0 : _a.name) || "?"), h("td", { class: "n" }, round(r.g)), h("td", { class: "n" }, (_b = r.stock) != null ? _b : "?"), h("td", { class: "n" }, round(r.buy)));
      })) : h("p", { class: "muted small" }, "Set batch counts above."),
      h("p", { class: "tiny dim" }, "Unknown stock is treated as zero on hand. Update stock in Foods.")
    ));
  }
  function alcohol(root) {
    var _a, _b;
    const S = app.settings;
    root.append(
      h("div", { class: "card flat small" }, "Tracking only if you choose. No abstinence countdown. If you drink regularly or heavily, talk to a GP before stopping abruptly \u2014 withdrawal can be dangerous. Severe symptoms (shaking, confusion, seizures, hallucinations) need urgent medical help."),
      h(
        "div",
        { class: "card" },
        h("div", { class: "row between" }, h("span", null, "Baseline / goal standard drinks per week"), h("button", { class: "btn sm", onclick: () => formSheet("Alcohol goals", [{ key: "baselinePerWeek", label: "Baseline per week (confirm honestly)", type: "number" }, { key: "goalPerWeek", label: "Reduction goal per week", type: "number" }], S.alcohol, (v) => app.store.saveSettings({ alcohol: v })) }, "Edit")),
        h("div", { class: "mono" }, "".concat((_a = S.alcohol.baselinePerWeek) != null ? _a : "unset", " \u2192 ").concat((_b = S.alcohol.goalPerWeek) != null ? _b : "unset")),
        h("div", { class: "small muted" }, "This week: ".concat(app.store.where("alcohol", (a) => a.date >= weekStart(app.today)).reduce((s2, a) => s2 + (a.std || 0), 0), " standard drinks"))
      ),
      collectionView({
        coll: "alcohol",
        title: "Log",
        csvName: "alcohol",
        defaults: () => ({ date: app.today }),
        fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "drink", label: "Drink", type: "text" }, { key: "std", label: "Standard drinks", type: "number" }, { key: "kcal", label: "kcal", type: "number" }, { key: "note", label: "Note", type: "text" }],
        onSaved: async (r) => {
          if (r.kcal) {
            const ex = app.store.get("foodEntries", "alc_" + r.id);
            await app.store.put("foodEntries", { ...ex || {}, id: "alc_" + r.id, date: r.date, ts: app.store.now(), name: "Alcohol: ".concat(r.drink || ""), kcal: r.kcal, alcoholKcal: r.kcal, meal: "Alcohol" });
          }
        },
        sort: (a, b) => a.date < b.date ? 1 : -1,
        row: (a) => {
          var _a2;
          return { title: "".concat(a.drink || "Drink", " \xB7 ").concat((_a2 = a.std) != null ? _a2 : "?", " std"), sub: a.date, right: a.kcal ? "".concat(a.kcal, " kcal") : "" };
        }
      })
    );
  }
  var restTimer = null;
  function startRest(sec) {
    var _a, _b;
    restTimer = { end: app.store.now() + sec * 1e3, sec };
    (_b = (_a = app.ui).restTick) == null ? void 0 : _b.call(_a);
  }
  function restBanner() {
    const el2 = h("div", { class: "card hero", style: { position: "sticky", top: "118px", zIndex: 5, display: "none" } });
    const draw = () => {
      if (!restTimer) {
        el2.style.display = "none";
        return;
      }
      const left = restTimer.end - app.store.now();
      el2.style.display = "";
      if (left <= 0) {
        beep("timer", app.settings.commander.sound);
        restTimer = null;
        el2.replaceChildren(h("div", { class: "acc" }, "Rest complete. Next set \u2014 good form."));
        setTimeout(() => {
          el2.style.display = "none";
        }, 3e3);
        return;
      }
      el2.replaceChildren(h("div", { class: "row between" }, h("div", null, h("div", { class: "label" }, "Rest"), h("div", { class: "timerbig" }, fmtClock(left))), h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => {
        restTimer.end += 3e4;
        draw();
      } }, "+30s"), h("button", { class: "btn sm ghost", onclick: () => {
        restTimer = null;
        draw();
      } }, "Skip"))));
    };
    el2.dataset.tickfn = "1";
    el2._tick = draw;
    app.ui.restTick = draw;
    draw();
    return el2;
  }
  function training(root) {
    var _a, _b, _c, _d;
    const S = app.settings, st = app.store, date = app.today;
    const active = st.where("workouts", (w) => w.status === "active").sort((a, b) => b.startTs - a.startTs)[0];
    const sub = app.ui.trTab || "session";
    root.append(seg([["session", "Session"], ["history", "History"], ["records", "Records"], ["equipment", "Equipment"], ["cardio", "Cardio"]], sub, (v) => {
      app.ui.trTab = v;
      app.render();
    }), h("div", { style: { height: "10px" } }));
    if (sub === "session") {
      if (active) {
        if ((_a = S.workoutTemplates[active.templateKey]) == null ? void 0 : _a.simple) simpleLogger(root, active);
        else {
          root.append(restBanner());
          workoutLogger(root, active);
        }
        return;
      }
      const rotKey = app.actions.workoutKeyFor(date);
      const todayKey = rotKey || ((_b = S.evening[dayKey(date)]) == null ? void 0 : _b.strength);
      const doneToday = st.where("workouts", (w) => w.date === date && w.status === "complete");
      const ov = app.actions.override(date);
      const rot = (((_c = S.training) == null ? void 0 : _c.rotation) || []).filter((k) => S.workoutTemplates[k]);
      const tw = todayKey ? S.workoutTemplates[todayKey] : null;
      root.append(h(
        "div",
        { class: "card hero" },
        h("div", { class: "label" }, doneToday.length ? "Today \xB7 done \u2713" : "Today"),
        h("h3", null, tw ? tw.name : "Rest day \u2014 recovery counts"),
        rot.length ? h("div", { class: "small muted" }, "Rotation: ", rot.map((k, i) => h("span", { class: k === todayKey ? "acc" : "" }, (i ? " \u2192 " : "") + S.workoutTemplates[k].name)), ". Missed a day? It just waits for you.") : null,
        ((_d = ov == null ? void 0 : ov.flags) == null ? void 0 : _d.illness) ? h("div", { class: "badc small" }, "Illness flagged. Recovery is the assignment. Do not train through an injury.") : null,
        tw ? h("div", { class: "list", style: { marginTop: "8px" } }, tw.exercises.map((e) => h("div", { class: "item", style: { minHeight: "44px", cursor: "pointer", gap: "10px" }, onclick: () => howTo(e) }, demoThumb(e), h("div", { class: "grow small" }, e.name, h("div", { class: "tiny muted" }, repLabel(e))), h("span", { class: "tiny acc" }, "How \u203A")))) : null,
        tw ? h("button", { class: "btn primary block", style: { marginTop: "10px" }, onclick: () => startWorkout(todayKey) }, doneToday.length ? "Do ".concat(tw.name, " again") : "Start ".concat(tw.name)) : null,
        h(
          "details",
          { style: { marginTop: "10px" } },
          h("summary", { class: "small muted" }, "Do a different one today"),
          h("div", { class: "grid g2", style: { marginTop: "8px" } }, Object.entries(S.workoutTemplates).filter(([k]) => k !== todayKey).map(([k, w]) => h("button", { class: "btn", onclick: () => startWorkout(k) }, w.name)))
        )
      ));
      root.append(h("div", { class: "card flat small muted" }, "Warm up for a minute or two. Go to failure with good form \u2014 a set ends when your form breaks, not when it hurts. Stop for chest pain, dizziness, fainting or joint pain and get medical help if needed. Edit exercises and the rotation in Settings \u2192 Training."));
    }
    if (sub === "history") {
      const ws = st.where("workouts", (w) => w.status !== "active").sort((a, b) => b.startTs - a.startTs);
      root.append(h("div", { class: "card" }, h("h3", null, "Sessions"), ws.length ? h("div", { class: "list" }, ws.map((w) => h("div", { class: "item" }, h("div", { class: "grow" }, "".concat(w.date, " \xB7 ").concat(w.name), h("div", { class: "tiny muted" }, "".concat((w.sets || []).filter((s2) => s2.done).length, " sets \xB7 ").concat(w.endTs ? fmtDuration(w.endTs - w.startTs) : "", " \xB7 ").concat(w.status).concat(w.notes ? " \xB7 " + w.notes : ""))), h("button", { class: "btn sm", onclick: async () => {
        if (st.where("workouts", (x) => x.status === "active").length) return toast("Finish the active session first.");
        await st.put("workouts", { ...w, status: "active" });
        app.ui.trTab = "session";
        app.render();
        toast("Reopened \u2014 edit sets, then Finish. XP is not awarded twice.");
      } }, "Edit"), h("button", { class: "btn sm ghost", "aria-label": "Delete session", onclick: async () => {
        if (await confirmDialog("Delete session?", "XP for this session will be reversed.", { ok: "Delete", danger: true })) {
          await st.remove("workouts", w.id);
          await reverse(st, "strength:".concat(w.date), "session deleted");
        }
      } }, "\u2715")))) : empty("\u{1F3CB}\uFE0F", "No sessions logged yet.")));
      const weeks = [...Array(8)].map((_, i) => weekStart(addDays(date, -7 * (7 - i))));
      root.append(h("div", { class: "card" }, h("h3", null, "Sessions per week"), chart([{ name: "Sessions", points: weeks.map((wk) => ({ x: wk, y: ws.filter((w) => w.status === "complete" && w.date >= wk && w.date < addDays(wk, 7)).length })) }], { type: "bar", target: S.targets.strengthPerWeek, title: "Strength sessions per week" })));
    }
    if (sub === "records") {
      const pr = personalRecords(st.all("workouts"));
      const names = Object.keys(pr);
      root.append(h("div", { class: "card" }, h("h3", null, "Personal records"), names.length ? h("div", { class: "tablewrap" }, h("table", { class: "t" }, h("tr", null, h("th", null, "Exercise"), h("th", { class: "n" }, "Max kg"), h("th", { class: "n" }, "Max reps"), h("th", { class: "n" }, "Best set vol"), h("th", { class: "n" }, "e1RM*")), names.map((n) => h("tr", null, h("td", null, n), h("td", { class: "n" }, pr[n].maxLoad), h("td", { class: "n" }, pr[n].maxReps), h("td", { class: "n" }, pr[n].maxVol), h("td", { class: "n" }, pr[n].e1rm || "\u2014"))))) : empty("\u{1F3C6}", "Records appear after logged sets."), h("p", { class: "tiny dim" }, "*Estimated, informational only. No 1RM testing needed.")));
      const exSel = app.ui.prEx || names[0];
      if (exSel) {
        const pts = st.all("workouts").filter((w) => w.status === "complete").sort((a, b) => a.date < b.date ? -1 : 1).map((w) => ({ x: w.date, y: Math.max(0, ...(w.sets || []).filter((s2) => s2.done && s2.exName === exSel).map((s2) => s2.load || 0)) || null }));
        root.append(h("div", { class: "card" }, h("select", { onchange: (e) => {
          app.ui.prEx = e.target.value;
          app.render();
        } }, names.map((n) => h("option", { selected: n === exSel }, n))), chart([{ name: "Top load kg", points: pts }], { title: "Strength trend ".concat(exSel) })));
      }
    }
    if (sub === "equipment") root.append(collectionView({
      coll: "equipment",
      title: "Equipment inventory",
      csvName: "equipment",
      fields: [{ key: "name", label: "Equipment", type: "text", required: true }, { key: "available", label: "Available / supported", type: "select", options: [["true", "Yes"], ["false", "No"]], emptyLabel: "Unknown" }, { key: "loads", label: "Available loads (e.g. 2.5\u201325 kg pairs)", type: "text" }, { key: "increment", label: "Smallest increment (kg)", type: "number" }, { key: "notes", label: "Notes", type: "text" }],
      transform: (r) => ({ ...r, available: r.available === "true" || r.available === true ? true : r.available === "false" || r.available === false ? false : null }),
      row: (e) => ({ title: e.name, sub: "".concat(e.loads || "loads unset").concat(e.increment ? " \xB7 +".concat(e.increment, " kg steps") : ""), right: e.available === true ? "\u2713" : e.available === false ? "\u2715" : "?" })
    }));
    if (sub === "cardio") activity(root, true);
  }
  function howTo(ex) {
    const key = moveFor(ex);
    const name = ex.name || ex.exName;
    const fig = key ? moveFigure(key, { size: "lg" }) : null;
    sheet(name, h(
      "div",
      null,
      fig ? h("div", { class: "mfstage" }, fig) : h("p", { class: "small muted" }, "No demo drawn for this one yet."),
      key ? h("p", { style: { marginTop: "10px" } }, MOVES[key].cue) : null,
      h("p", { class: "tiny muted" }, repLabel(ex)),
      h("a", { class: "btn block", href: videoUrl(name), target: "_blank", rel: "noopener noreferrer", style: { marginTop: "8px", textDecoration: "none" } }, "\u25B6 Watch a video (opens YouTube)")
    ));
  }
  var demoThumb = (ex) => {
    const k = moveFor(ex);
    if (!k) return null;
    const f = moveFigure(k, { size: "sm" });
    return h("button", { class: "mfbtn", "aria-label": "How to do ".concat(ex.name || ex.exName), onclick: (e) => {
      e.stopPropagation();
      howTo(ex);
    } }, f);
  };
  function repLabel(e) {
    const unit = e.unit === "sec" ? " (hold)" : "";
    const reps = e.toFailure || e.repMin == null ? "to failure" + unit : "".concat(e.repMin, "\u2013").concat(e.repMax).concat(e.unit === "sec" ? "s" : "");
    return "".concat(e.sets, " \xD7 ").concat(reps).concat(e.each ? ", each side" : "");
  }
  async function startWorkout(key) {
    var _a, _b, _c, _d;
    const S = app.settings, st = app.store, date = app.today;
    const w = S.workoutTemplates[key];
    const eq = st.all("equipment");
    const prev = st.where("workouts", (x) => x.templateKey === key && x.status === "complete").sort((a, b) => b.startTs - a.startTs)[0];
    const sets = [];
    for (const ex of w.exercises) {
      const unsupported = ex.requires && ((_a = eq.find((e) => e.name === ex.requires)) == null ? void 0 : _a.available) === false;
      const name = unsupported && ex.alt ? ex.alt : ex.name;
      const last = ((_b = prev == null ? void 0 : prev.sets) == null ? void 0 : _b.filter((s2) => s2.exId === ex.id)) || [];
      for (let i = 1; i <= ex.sets; i++) sets.push({ exId: ex.id, exName: name, setNo: i, planned: ex.toFailure || ex.repMin == null ? "failure" : "".concat(ex.repMin, "\u2013").concat(ex.repMax).concat(ex.unit === "sec" ? "s" : ""), load: (_d = (_c = last[i - 1]) == null ? void 0 : _c.load) != null ? _d : null, reps: null, rir: null, done: false, substituted: unsupported && !!ex.alt });
    }
    await st.put("workouts", { date, templateKey: key, name: w.name, startTs: st.now(), status: "active", sets, notes: "" });
    app.ui.trTab = "session";
    app.go("health/training");
  }
  function workoutLogger(root, w) {
    var _a, _b;
    const S = app.settings, st = app.store;
    const tpl = S.workoutTemplates[w.templateKey];
    const eq = st.all("equipment");
    const prevW = st.where("workouts", (x) => x.templateKey === w.templateKey && x.status === "complete" && x.id !== w.id).sort((a, b) => b.startTs - a.startTs)[0];
    const save2 = (silent = true) => st.put("workouts", w, { silent });
    const elapsedEl = h("span", { class: "mono" });
    const tick = () => {
      const m = (st.now() - w.startTs) / 6e4;
      elapsedEl.textContent = fmtClock(st.now() - w.startTs);
      if (m > 45 && !w.warned45) {
        w.warned45 = true;
        save2();
        toast("Past 45 min. Consider rescheduling lower-priority accessories \u2014 never rush rest or form.", { ms: 6e3 });
      }
    };
    elapsedEl.dataset.tickfn = "1";
    elapsedEl._tick = tick;
    tick();
    root.append(h(
      "div",
      { class: "card hero" },
      h("div", { class: "row between" }, h("div", null, h("div", { class: "label" }, "Active session"), h("h3", { style: { margin: 0 } }, w.name)), h("div", { class: "big" }, elapsedEl)),
      h("div", { class: "small muted" }, "Warm up first. Clean reps, 1\u20133 in reserve. Tap \u2713 on a set to start the rest timer.")
    ));
    for (const ex of tpl.exercises) {
      const rows = w.sets.filter((s2) => s2.exId === ex.id);
      if (!rows.length) continue;
      const prevSets = ((_a = prevW == null ? void 0 : prevW.sets) == null ? void 0 : _a.filter((s2) => s2.exId === ex.id)) || [];
      const incr = (_b = eq.find((e) => e.name === "Dumbbells")) == null ? void 0 : _b.increment;
      const sug = progressionSuggestion(ex, prevSets, incr);
      const cur = rows[0].exName;
      const card = h(
        "div",
        { class: "card" },
        h(
          "div",
          { class: "row between" },
          h("h3", { style: { margin: 0 } }, cur, rows[0].substituted ? h("span", { class: "pill warn", style: { marginLeft: "6px" } }, "sub") : null),
          h("span", { class: "small muted" }, "".concat(repLabel(ex), " \xB7 ").concat(ex.rest, "s"))
        ),
        prevSets.length ? h("div", { class: "tiny muted" }, "Last: ", prevSets.filter((s2) => s2.done).map((s2) => {
          var _a2, _b2;
          return "".concat((_a2 = s2.load) != null ? _a2 : "\u2014", "\xD7").concat((_b2 = s2.reps) != null ? _b2 : "\u2014");
        }).join(", ")) : h("div", { class: "tiny muted" }, "No previous data \u2014 pick a load you can do with good form."),
        h("div", { class: "tiny ".concat(sug.action === "increase" ? "ok" : sug.action === "reduce" ? "warnc" : "muted") }, "\u279C ", sug.why, sug.action === "increase" && sug.load ? h("button", { class: "btn sm", style: { marginLeft: "6px", minHeight: "28px" }, onclick: () => {
          rows.forEach((r) => {
            if (!r.done) r.load = sug.load;
          });
          save2(false);
        } }, "Approve") : null),
        h("div", { class: "setrow tiny muted", style: { marginTop: "8px" } }, h("span", null, "Set"), h("span", null, "kg"), h("span", null, ex.unit === "sec" ? "sec" : "reps"), h("span", null, "RIR"), h("span")),
        rows.map((s2) => {
          var _a2, _b2;
          const mk = (k, ph) => {
            var _a3;
            return h("input", { type: "number", inputmode: "decimal", value: (_a3 = s2[k]) != null ? _a3 : "", placeholder: ph, "aria-label": "".concat(cur, " set ").concat(s2.setNo, " ").concat(k), oninput: (e) => {
              s2[k] = e.target.value === "" ? null : Number(e.target.value);
              save2();
            } });
          };
          const chk = h("button", { class: "check", role: "checkbox", "aria-checked": String(s2.done), "aria-label": "Set ".concat(s2.setNo, " done"), onclick: () => {
            s2.done = !s2.done;
            chk.setAttribute("aria-checked", String(s2.done));
            chk.textContent = s2.done ? "\u2713" : "";
            save2();
            if (s2.done) {
              startRest(ex.rest);
              beep("ok", S.commander.sound);
            }
          } }, s2.done ? "\u2713" : "");
          return h("div", { class: "setrow" }, h("span", { class: "n" }, s2.setNo), mk("load", (_b2 = (_a2 = prevSets[s2.setNo - 1]) == null ? void 0 : _a2.load) != null ? _b2 : "kg"), mk("reps", s2.planned), mk("rir", "1\u20133"), chk);
        }),
        h(
          "div",
          { class: "row wrap", style: { marginTop: "4px" } },
          h("button", { class: "btn sm ghost", onclick: () => {
            const last = rows[rows.length - 1];
            w.sets.splice(w.sets.indexOf(last) + 1, 0, { ...last, setNo: last.setNo + 1, reps: null, rir: null, done: false });
            save2(false);
          } }, "+ Set"),
          rows.length > 1 ? h("button", { class: "btn sm ghost", onclick: () => {
            const last = rows[rows.length - 1];
            if (!last.done) {
              w.sets.splice(w.sets.indexOf(last), 1);
              save2(false);
            }
          } }, "\u2212 Set") : null,
          ex.alt ? h("button", { class: "btn sm ghost", onclick: () => {
            const nn = cur === ex.name ? ex.alt : ex.name;
            rows.forEach((r) => {
              r.exName = nn;
              r.substituted = nn !== ex.name;
            });
            save2(false);
          } }, "\u21C4 ".concat(cur === ex.name ? ex.alt : ex.name)) : null,
          h("button", { class: "btn sm ghost", onclick: () => {
            rows.forEach((r) => r.formIssue = !r.formIssue);
            save2(false);
            toast(rows[0].formIssue ? "Form/recovery issue noted \u2014 next time suggests holding or reducing." : "Flag cleared");
          } }, rows[0].formIssue ? "\u2691 Form flagged" : "\u2691 Form issue")
        )
      );
      root.append(card);
    }
    const notes = h("textarea", { placeholder: "Notes, difficulty, how you felt\u2026", oninput: (e) => {
      w.notes = e.target.value;
      save2();
    } }, w.notes || "");
    root.append(h(
      "div",
      { class: "card" },
      h("label", { class: "field" }, h("span", null, "Session notes"), notes),
      h(
        "div",
        { class: "grid g2" },
        h("button", { class: "btn primary", onclick: async () => {
          const done = w.sets.filter((s2) => s2.done).length;
          if (!done && !await confirmDialog("No sets ticked", "Finish anyway?")) return;
          await save2();
          await app.actions.completeWorkout(w.id);
          beep("xp", S.commander.sound);
          toast("Session logged. Protein and a quick shower.");
        } }, "\u2713 Finish session"),
        h("button", { class: "btn", onclick: async () => {
          const remaining = tpl.exercises.slice(-2).map((e) => e.id);
          w.sets = w.sets.filter((s2) => s2.done || !remaining.includes(s2.exId));
          await save2(false);
          toast("Shortened: last accessories removed for today.");
        } }, "\u2702 Shorten (drop accessories)"),
        h("button", { class: "btn danger", onclick: async () => {
          if (await confirmDialog("Stop safely?", "Stopping is always allowed. Partial sets are kept. Seek medical help for chest pain, fainting or serious symptoms.", { ok: "Stop" })) {
            w.status = "stopped";
            w.endTs = st.now();
            await save2(false);
          }
        } }, "\u25A0 Stop safely"),
        h("button", { class: "btn ghost", onclick: async () => {
          if (await confirmDialog("Discard session?", "Deletes this in-progress session.", { ok: "Discard", danger: true })) await st.remove("workouts", w.id);
        } }, "Discard")
      )
    ));
  }
  function simpleLogger(root, w) {
    const S = app.settings, st = app.store;
    const tpl = S.workoutTemplates[w.templateKey];
    const save2 = (silent = true) => st.put("workouts", w, { silent });
    const elapsedEl = h("span", { class: "mono" });
    const tick = () => {
      elapsedEl.textContent = fmtClock(st.now() - w.startTs);
    };
    elapsedEl.dataset.tickfn = "1";
    elapsedEl._tick = tick;
    tick();
    const finish = async () => {
      await save2();
      await app.actions.completeWorkout(w.id);
      beep("xp", S.commander.sound);
      toast("".concat(w.name, " done. Core goal ticked."));
    };
    const exs = tpl.exercises.filter((ex) => w.sets.some((s2) => s2.exId === ex.id));
    const doneCount = () => exs.filter((ex) => w.sets.filter((s2) => s2.exId === ex.id).every((s2) => s2.done)).length;
    const countEl = h("span", { class: "pill" });
    const upd = () => {
      countEl.textContent = "".concat(doneCount(), "/").concat(exs.length);
    };
    upd();
    root.append(h(
      "div",
      { class: "card hero" },
      h("div", { class: "row between" }, h("div", null, h("div", { class: "label" }, "Workout"), h("h3", { style: { margin: 0 } }, w.name)), h("div", { class: "big" }, elapsedEl)),
      h("div", { class: "row between", style: { marginTop: "6px" } }, h("div", { class: "small muted" }, "Each exercise: sets to failure, good form. Tick it when done. Tap a figure to see how."), countEl)
    ));
    root.append(h("div", { class: "card" }, h("div", { class: "list" }, exs.map((ex) => {
      const rows = w.sets.filter((s2) => s2.exId === ex.id);
      const name = rows[0].exName;
      const isDone = () => rows.every((r) => r.done);
      const chk = h("button", { class: "check", role: "checkbox", "aria-checked": String(isDone()), "aria-label": "".concat(name, " done"), style: { width: "40px", height: "40px" }, onclick: async () => {
        const v = !isDone();
        rows.forEach((r) => {
          r.done = v;
        });
        chk.setAttribute("aria-checked", String(v));
        chk.textContent = v ? "\u2713" : "";
        upd();
        await save2();
        if (v) beep("ok", S.commander.sound);
        if (doneCount() === exs.length) await finish();
      } }, isDone() ? "\u2713" : "");
      const reps = h("details", null, h("summary", { class: "tiny muted" }, "Log reps (optional)"), h("div", { class: "row wrap", style: { marginTop: "4px" } }, rows.map((r) => {
        var _a;
        return h("input", { type: "number", inputmode: "numeric", style: { width: "80px" }, value: (_a = r.reps) != null ? _a : "", placeholder: "Set ".concat(r.setNo), "aria-label": "".concat(name, " set ").concat(r.setNo, " ").concat(ex.unit === "sec" ? "seconds" : "reps"), oninput: (e) => {
          r.reps = e.target.value === "" ? null : Number(e.target.value);
          save2();
        } });
      })));
      return h("div", { class: "item", style: { alignItems: "flex-start" } }, chk, h("div", { class: "grow" }, h("div", { style: { fontWeight: 600 } }, name), h("div", { class: "tiny muted" }, repLabel(ex), " \xB7 ", h("a", { href: "#", onclick: (e) => {
        e.preventDefault();
        howTo(ex);
      } }, "how to")), reps), demoThumb(ex));
    }))));
    root.append(h(
      "div",
      { class: "grid g2" },
      h("button", { class: "btn primary", onclick: finish }, "Finish workout"),
      h("button", { class: "btn ghost", onclick: async () => {
        if (await confirmDialog("Discard workout?", "Deletes this in-progress workout.", { ok: "Discard", danger: true })) await st.remove("workouts", w.id);
      } }, "Discard")
    ));
  }
  function body(root) {
    var _a, _b;
    const S = app.settings, st = app.store, P2 = S.profile;
    if (!S.modules.body) {
      root.append(h("div", { class: "card" }, "Body metrics disabled in Settings."));
      return;
    }
    const ents = st.all("body").sort((a, b2) => a.date < b2.date ? -1 : 1);
    const w = ents.filter((e) => isNum(e.weightKg)).map((e) => ({ date: e.date, value: e.weightKg }));
    const avg = rollingAvg(w, 7);
    const latest = (_b = (_a = w[w.length - 1]) == null ? void 0 : _a.value) != null ? _b : P2.startWeightKg;
    const age = P2.ageAtStart != null ? P2.ageAtStart + Math.floor(daysBetween(S.campaignStart, app.today) / 365.25) : null;
    const b = S.modules.bmi ? bmi(latest, P2.heightCm) : null;
    const rmr = mifflin(latest, P2.heightCm, age, P2.sex || "male");
    root.append(
      h(
        "div",
        { class: "grid g2" },
        h("div", { class: "stat" }, h("div", { class: "label" }, "7-day avg weight"), h("div", { class: "v" }, avg.length ? "".concat(round(avg[avg.length - 1].avg, 1), " kg") : P2.startWeightKg ? "".concat(P2.startWeightKg, " kg (baseline)") : "Unset")),
        h("div", { class: "stat" }, h("div", { class: "label" }, "Latest waist"), h("div", { class: "v" }, (() => {
          const x = ents.filter((e) => isNum(e.waistCm)).pop();
          return x ? "".concat(x.waistCm, " cm") : "Unset";
        })())),
        b ? h("div", { class: "stat" }, h("div", { class: "label" }, "BMI (info only)"), h("div", { class: "v" }, round(b, 1))) : null,
        rmr ? h("div", { class: "stat" }, h("div", { class: "label" }, "Est. resting kcal"), h("div", { class: "v" }, Math.round(rmr))) : null
      ),
      h("p", { class: "tiny dim" }, "Estimates are informational, not diagnostic labels or measurements. Body weight carries no moral meaning. Weigh under the same conditions; trends matter more than single readings.")
    );
    root.append(h("div", { class: "card" }, h("h3", null, "Weight trend"), chart([{ name: "Weight", points: w.map((p) => ({ x: p.date, y: p.value })), color: "var(--dim)" }, { name: "7-day avg", points: avg.map((p) => ({ x: p.date, y: round(p.avg, 2) })) }], { title: "Weight trend" })));
    const waist = ents.filter((e) => isNum(e.waistCm));
    root.append(h("div", { class: "card" }, h("h3", null, "Waist trend"), chart([{ name: "Waist cm", points: waist.map((e) => ({ x: e.date, y: e.waistCm })), color: "var(--info)" }], { title: "Waist trend" })));
    root.append(healthReview());
    root.append(collectionView({
      coll: "body",
      title: "Measurements",
      csvName: "body",
      defaults: () => ({ date: app.today }),
      sort: (a, b2) => a.date < b2.date ? 1 : -1,
      fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "weightKg", label: "Weight kg", type: "number", step: "0.1" }, { key: "waistCm", label: "Waist cm", type: "number", step: "0.1" }, { key: "chestCm", label: "Chest cm", type: "number" }, { key: "armCm", label: "Arm cm", type: "number" }, { key: "shoulderCm", label: "Shoulders cm", type: "number" }, { key: "energy", label: "Energy (1\u20135)", type: "number" }, { key: "recovery", label: "Recovery (1\u20135)", type: "number" }, { key: "conditions", label: "Conditions (e.g. after toilet, before food)", type: "text" }, { key: "note", label: "Note", type: "text" }],
      row: (e) => ({ title: e.date, sub: [isNum(e.weightKg) && "".concat(e.weightKg, " kg"), isNum(e.waistCm) && "waist ".concat(e.waistCm), isNum(e.energy) && "energy ".concat(e.energy, "/5")].filter(Boolean).join(" \xB7 ") || "\u2014", right: e.photoId ? "\u{1F4F7}" : "" })
    }));
    if (S.modules.photos) root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Private progress photo"),
      h("p", { class: "small muted" }, "Stored only on this device. Can be excluded from backups."),
      h("input", { type: "file", accept: "image/*", onchange: async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const dataUrl = await readPhoto(f);
        const a = await st.put("attachments", { dataUrl, kind: "body", linkedType: "body", date: app.today });
        const ex = st.where("body", (b2) => b2.date === app.today)[0];
        await st.put("body", { ...ex || { date: app.today }, photoId: a.id });
        toast("Photo saved privately");
      } }),
      h("div", { class: "row wrap", style: { marginTop: "8px" } }, st.where("attachments", (a) => a.kind === "body").slice(-8).map((a) => h("img", { class: "photo", src: a.dataUrl, alt: "Progress photo ".concat(a.date) })))
    ));
  }
  function healthReview() {
    const st = app.store, today = app.today;
    const ents = st.all("body");
    const win = (from, to, k) => {
      const v = ents.filter((e) => e.date >= from && e.date <= to && isNum(e[k])).map((e) => e[k]);
      return v.length ? v.reduce((a2, b2) => a2 + b2, 0) / v.length : null;
    };
    const a = addDays(today, -21), b = addDays(today, -42);
    const waistNow = win(addDays(a, 1), today, "waistCm"), waistPrev = win(addDays(b, 1), a, "waistCm");
    const wNow = win(addDays(today, -7), today, "weightKg"), wPrev = win(addDays(today, -28), addDays(today, -21), "weightKg");
    const pr = personalRecords(st.all("workouts").filter((w) => w.date > a)), prPrev = personalRecords(st.all("workouts").filter((w) => w.date <= a && w.date > b));
    const common = Object.keys(pr).filter((k) => prPrev[k]);
    const strengthUp = common.length ? common.filter((k) => pr[k].e1rm > prPrev[k].e1rm).length / common.length >= 0.5 : null;
    let msg;
    if (waistNow == null || waistPrev == null || strengthUp == null) msg = "Insufficient data for a 3-week review (need waist entries and workouts across 6 weeks). Keep logging.";
    else if (waistNow < waistPrev && strengthUp) msg = "Waist trending down and strength trending up: maintain the current plan.";
    else if (waistNow >= waistPrev && !strengthUp) msg = "Neither waist nor strength improved with consistent data. Review nutrition and training (not an automatic calorie cut).";
    else msg = "Mixed signals. Keep consistent for another block before changing anything.";
    if (wNow != null && wPrev != null && (wPrev - wNow) / wPrev > 0.01 * 3) msg += " Weight is dropping quickly \u2014 check intake is adequate and energy is good.";
    return h("div", { class: "card flat" }, h("div", { class: "label" }, "3-week health review"), h("div", { class: "small" }, msg), h("div", { class: "tiny dim" }, "No guaranteed timelines. Not medical advice."));
  }
  function sleepView(root) {
    var _a;
    const S = app.settings, st = app.store;
    const ents = st.all("sleep").sort((a, b) => a.date < b.date ? -1 : 1);
    const last = ents[ents.length - 1];
    root.append(h(
      "div",
      { class: "card hero" },
      h("div", { class: "label" }, "Sleep target"),
      h("div", { class: "big" }, "".concat(S.sleep.targetMinH, "\u2013").concat(S.sleep.targetMaxH, " h")),
      h("div", { class: "small muted" }, "Ideal ~".concat(S.sleep.idealH, " h. Default opportunity ").concat(S.sleep.bed, " \u2192 ").concat(S.sleep.wake, " (").concat(round((24 * 60 - toMin(S.sleep.bed) + toMin(S.sleep.wake)) / 60, 1), " h). Disrupted night? Wake later \u2014 adequate sleep beats the 05:00 target.")),
      last ? h("div", { class: "small", style: { marginTop: "6px" } }, "Last: ".concat(last.date, " \xB7 ").concat(round(last.hours, 2), " h \xB7 quality ").concat((_a = last.quality) != null ? _a : "?", "/5").concat(last.interrupted ? " \xB7 interrupted" : "")) : null
    ));
    root.append(h("div", { class: "card" }, h("h3", null, "Duration (14 nights)"), chart([{ name: "Hours", points: ents.slice(-14).map((e) => ({ x: e.date, y: round(e.hours, 2) })) }], { type: "bar", target: S.sleep.idealH, title: "Sleep hours" })));
    root.append(collectionView({
      coll: "sleep",
      title: "Sleep log",
      csvName: "sleep",
      defaults: () => ({ date: app.today, bed: S.sleep.bed, wake: S.sleep.wake }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      fields: [{ key: "date", label: "Wake date", type: "date", required: true }, { key: "bed", label: "Bedtime (previous evening)", type: "time", required: true }, { key: "wake", label: "Wake time", type: "time", required: true }, { key: "awakeMin", label: "Minutes awake overnight", type: "number" }, { key: "interrupted", label: "Interrupted (parenting night)", type: "toggle" }, { key: "quality", label: "Quality (1\u20135)", type: "number" }, { key: "note", label: "Note", type: "text" }],
      transform: (r) => {
        const bedTs = zonedTs(addDays(r.date, toMin(r.bed) > 12 * 60 ? -1 : 0), r.bed, S.tz);
        const wakeTs = zonedTs(r.date, r.wake, S.tz);
        return { ...r, bedTs, wakeTs, hours: Math.max(0, (wakeTs - bedTs) / 36e5 - (r.awakeMin || 0) / 60) };
      },
      onSaved: async (r) => {
        if (r.hours >= S.sleep.targetMinH && r.hours <= S.sleep.targetMaxH + 1) await award(st, "sleep:".concat(r.date), "sleep", { date: r.date });
        else await reverse(st, "sleep:".concat(r.date));
      },
      row: (e) => ({ title: "".concat(e.date, " \xB7 ").concat(round(e.hours, 2), " h"), sub: "".concat(e.bed, " \u2192 ").concat(e.wake).concat(e.interrupted ? " \xB7 interrupted" : "").concat(e.quality ? " \xB7 Q".concat(e.quality) : "") })
    }));
  }
  function activity(root, cardioOnly) {
    const S = app.settings, st = app.store, date = app.today;
    const ws = weekStart(date);
    const wk = st.where("activity", (a) => a.date >= ws && a.date <= addDays(ws, 6));
    const modMin = wk.filter((a) => a.moderate).reduce((s2, a) => s2 + (a.minutes || 0), 0);
    const stepsToday = st.where("activity", (a) => a.date === date).reduce((s2, a) => s2 + (a.steps || 0), 0);
    root.append(h(
      "div",
      { class: "grid g2" },
      h("div", { class: "stat" }, h("div", { class: "label" }, "Moderate min this week"), h("div", { class: "v" }, "".concat(modMin, " / ").concat(S.targets.cardioMinPerWeek)), bar(modMin / S.targets.cardioMinPerWeek * 100, modMin >= S.targets.cardioMinPerWeek ? "ok" : "")),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Steps today"), h("div", { class: "v" }, stepsToday || "\u2014"), h("div", { class: "tiny muted" }, "Aspiration ".concat(S.targets.steps, "; adapt to circumstances")))
    ));
    const c = S.cardio[dayKey(date)];
    if (c) root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("div", null, h("div", { class: "label" }, "Today's cardio"), h("div", null, "".concat(c.type, " \xB7 ").concat(c.min, " min"))), h("button", { class: "btn sm primary", onclick: async () => {
        await st.put("activity", { date, type: c.type, minutes: c.min, moderate: c.moderate });
        const occ = st.get("occurrences", "blk:".concat(date, ":m_cardio"));
        if (occ && occ.status !== "complete") await app.actions.setStatus(occ.id, "complete");
        toast("Logged");
      } }, "Log as done")),
      h("p", { class: "tiny dim" }, "Sunday walk can move to daytime to protect recovery. Manual logging \u2014 a PWA cannot read Apple Health.")
    ));
    root.append(collectionView({
      coll: "activity",
      title: cardioOnly ? "Cardio & activity log" : "Activity log",
      csvName: "activity",
      defaults: () => ({ date, moderate: true }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "type", label: "Type", type: "text", required: true }, { key: "minutes", label: "Minutes", type: "number" }, { key: "moderate", label: "Moderate intensity or higher", type: "toggle" }, { key: "steps", label: "Steps", type: "number" }, { key: "note", label: "Note", type: "text" }],
      row: (a) => ({ title: "".concat(a.type || "Activity").concat(a.minutes ? " \xB7 ".concat(a.minutes, " min") : ""), sub: "".concat(a.date).concat(a.moderate ? " \xB7 moderate" : ""), right: a.steps ? "".concat(a.steps, " steps") : "" })
    }));
  }
  function habits(root) {
    const st = app.store, date = app.today;
    root.append(h("p", { class: "small muted" }, "Replacement habits. Tick \u201Ckept\u201D when you chose the replacement today. No shame for a slip \u2014 note it and move on."));
    const hs = st.where("habits", (x) => x.active);
    root.append(h("div", { class: "card" }, hs.length ? h("div", { class: "list" }, hs.map((x) => {
      const id = "hl:".concat(x.id, ":").concat(date);
      const log = st.get("habitLogs", id);
      const set = async (status) => {
        if ((log == null ? void 0 : log.status) === status) {
          await st.remove("habitLogs", id);
          await reverse(st, "habit:".concat(x.id, ":").concat(date));
          return;
        }
        await st.put("habitLogs", { id, habitId: x.id, date, status });
        if (status === "kept") await award(st, "habit:".concat(x.id, ":").concat(date), "habit", { date, label: x.to });
        else await reverse(st, "habit:".concat(x.id, ":").concat(date));
      };
      return h(
        "div",
        { class: "item" },
        h("div", { class: "grow" }, h("div", { class: "small muted" }, x.from, " \u2192"), h("div", null, x.to)),
        h("button", { class: "chip", "aria-pressed": String((log == null ? void 0 : log.status) === "kept"), onclick: () => set("kept") }, "Kept"),
        h("button", { class: "chip", "aria-pressed": String((log == null ? void 0 : log.status) === "slipped"), onclick: () => set("slipped") }, "Slip")
      );
    })) : empty("\u{1F501}", "No active habits.")));
    root.append(collectionView({ coll: "habits", title: "Manage habits", fields: [{ key: "from", label: "Old habit", type: "text", required: true }, { key: "to", label: "Replacement", type: "text", required: true }, { key: "active", label: "Active", type: "toggle", default: true }], row: (x) => ({ title: x.to, sub: "instead of ".concat(x.from), right: x.active ? "on" : "off" }), search: false }));
  }

  // js/ui/views/today.js
  var catColor = (c) => {
    var _a;
    return ((_a = CATEGORIES[c]) == null ? void 0 : _a.color) || "#777";
  };
  async function todayView(root) {
    var _a, _b, _c, _d, _e;
    const { store, actions } = app;
    const date = store.today();
    const S = store.settings;
    await actions.ensureDay(date);
    const plan = actions.plan(date);
    const occs = actions.dayOccurrences(date);
    const occMap = new Map(occs.map((o) => [o.id, o]));
    const stats2 = actions.stats(date);
    const core = actions.core(date);
    const nowMin = localMinutes(store.now(), S.tz);
    const events = store.all("xpEvents");
    const lifetime = lifetimeXp(events), level = levelFor(lifetime, S.levelXp), rank = rankFor(level);
    const ov = actions.override(date) || {};
    const sel = actions.evening(date);
    const tasks = actions.todaysTasks(date);
    const openTasks = tasks.filter((t) => {
      var _a2;
      return !["complete", "skipped", "excused", "na", "deferred"].includes((_a2 = t.occ) == null ? void 0 : _a2.status) && t.period.due <= date;
    });
    const laterTasks = tasks.filter((t) => {
      var _a2;
      return t.period.due > date && ((_a2 = t.occ) == null ? void 0 : _a2.status) !== "complete";
    });
    const dueTasks = tasks.filter((t) => !laterTasks.includes(t));
    const fit = fitTasks(openTasks, plan.blocks, S, plan.tplKey);
    const checkBlocks = plan.blocks.filter((b) => b.checkable !== false);
    const current = plan.blocks.find((b) => b.startMin <= nowMin && nowMin < b.endMin && !b.marker);
    const upcoming = checkBlocks.filter((b) => {
      const o = occMap.get(b.occId);
      return o && !["complete", "skipped", "excused", "na", "deferred"].includes(o.status) && b.endMin > nowMin;
    });
    const next = upcoming[0];
    const overdue = checkBlocks.filter((b) => {
      const o = occMap.get(b.occId);
      return o && o.status === "scheduled" && b.endMin <= nowMin && b.durMin > 0;
    }).length + openTasks.filter((t) => t.overdue || t.carriedFrom).length;
    const fl = fluidTotals(actions.fluidsOn(date));
    const expectedFluid = (S.hydrationMilestones.filter(([t]) => toMin(t) <= nowMin).pop() || [0, 0])[1];
    const dayComplete = core.eligible > 0 && core.complete === core.eligible;
    const ctxName = contextFor({ illness: (_a = ov.flags) == null ? void 0 : _a.illness, earlyWake: (_b = ov.flags) == null ? void 0 : _b.earlyWake, section: current == null ? void 0 : current.section, dayComplete, current, nowMin, bedMin: toMin(S.sleep.bed), hydrationBehind: expectedFluid - fl.total, overdue, idleMin: 0 });
    const msg = message(ctxName, S.commander, date + ((current == null ? void 0 : current.id) || ""));
    const view = S.viewMode || "simple";
    const bedMs = Math.max(0, (toMin(S.sleep.bed) - nowMin) * 6e4);
    const clockEl = h("span", { class: "mono" }, localTime(store.now(), S.tz));
    app.ui.tick = () => {
      clockEl.textContent = localTime(store.now(), S.tz);
      document.querySelectorAll("[data-timer]").forEach((el2) => {
        const o = store.get("occurrences", el2.dataset.timer);
        if (o == null ? void 0 : o.timerStartTs) el2.textContent = fmtClock((o.elapsedMs || 0) + store.now() - o.timerStartTs);
      });
      document.querySelectorAll("[data-tickfn]").forEach((el2) => {
        var _a2;
        return (_a2 = el2._tick) == null ? void 0 : _a2.call(el2);
      });
    };
    const day = campaignDay(S.campaignStart, date);
    root.append(
      h(
        "div",
        { class: "card hero" },
        h(
          "div",
          { class: "row between" },
          h(
            "div",
            { class: "grow" },
            h("div", { class: "label" }, fmtDateLong(date), " \xB7 ", clockEl),
            h("div", { class: "huge", style: { margin: "6px 0 2px", fontSize: day >= 1 ? null : "clamp(28px, 9vw, 44px)" } }, day >= 1 ? "DAY ".concat(day) : "TRAINING"),
            day < 1 ? h("div", { class: "small acc", style: { fontFamily: "var(--font-head)", letterSpacing: ".1em" } }, "T\u2212".concat(1 - day, " TO DAY 1 \xB7 ").concat(S.campaignStart)) : null,
            h("div", { class: "small muted" }, plan.tplName, ((_c = plan.flags) == null ? void 0 : _c.earlyWake) ? " \xB7 early wake" : "", ((_d = plan.flags) == null ? void 0 : _d.illness) ? " \xB7 illness" : "", ((_e = plan.flags) == null ? void 0 : _e.recovery) ? " \xB7 recovery" : ""),
            h(
              "div",
              { class: "row wrap", style: { marginTop: "8px", gap: "6px" } },
              h("span", { class: "pill acc" }, "".concat(rank, " \xB7 L").concat(level)),
              h("span", { class: "pill" }, day < 1 ? "+".concat(xpOnDate(events.map((e) => ({ ...e, training: false })), date), " training XP") : "+".concat(xpOnDate(events, date), " XP today")),
              h("span", { class: "pill" }, bedMs > 0 ? "".concat(fmtDuration(bedMs), " to lights out") : "Lights out")
            )
          ),
          ring(core.pct, core.pct == null ? "N/A" : "".concat(Math.round(core.pct), "%"), "".concat(core.complete, "/").concat(core.eligible, " core"))
        )
      )
    );
    root.append(coreCard(date, core));
    if (msg) root.append(h("div", { class: "commander", style: { marginBottom: "10px" } }, h("div", { class: "badge", "aria-hidden": "true" }, "CO"), h("div", { class: "grow" }, h("div", { class: "label" }, "Commander"), h("div", { class: "msg" }, msg)), S.commander.speech ? h("button", { class: "iconbtn", "aria-label": "Speak message", onclick: () => speak(msg, S.commander) }, "\u{1F50A}") : null));
    const banners = [];
    const lastBackup = S.backup.lastAt;
    if (!lastBackup || daysBetween(lastBackup.slice(0, 10), date) >= S.backup.reminderDays) banners.push(h("div", { class: "banner" }, "\u{1F4BE}", h("div", { class: "grow" }, lastBackup ? "Last backup ".concat(daysBetween(lastBackup.slice(0, 10), date), " days ago.") : "No backup yet. Browser storage can be cleared \u2014 export one."), h("button", { class: "btn sm", onclick: () => app.go("settings/data") }, "Backup")));
    for (const p of sel.prompts) banners.push(h("div", { class: "banner" }, "\u2753", h("div", { class: "grow" }, "".concat(labelFor(p, S), " workload unknown. Is it available?")), availabilityButtons(p)));
    if (plan.conflicts.length) banners.push(h("div", { class: "banner", style: { borderColor: "var(--bad)" } }, "\u26A0\uFE0F", h("div", { class: "grow" }, "Schedule conflict: ".concat(plan.conflicts.map(([a, b]) => "".concat(a.title, " \u2194 ").concat(b.title)).join("; ")))));
    const reviewDue = S.reviewDates.find((r) => r.date === date);
    if (reviewDue) banners.push(h("div", { class: "banner" }, "\u{1F396}\uFE0F", h("div", { class: "grow" }, "".concat(reviewDue.label, " today.")), h("button", { class: "btn sm", onclick: () => app.go("progress/reviews") }, "Open")));
    if (!S.presetLoaded && !S.ownerName) banners.push(h("div", { class: "banner" }, "\u{1FAAA}", h("div", { class: "grow" }, "Generic defaults active. Import your private preset to load your profile and weekly pattern."), h("button", { class: "btn sm", onclick: () => app.go("settings/data") }, "Import")));
    root.append(...banners);
    const nextCard = h("div", { class: "card" });
    if (current && !current.marker) {
      const o = occMap.get(current.occId);
      nextCard.append(
        h("div", { class: "label" }, "Now \xB7 ", current.start, "\u2013", current.end),
        h("h3", { style: { margin: "4px 0" } }, current.title),
        h("div", { class: "small muted" }, "".concat(Math.max(0, Math.round(current.endMin - nowMin)), " min remaining in block")),
        o ? blockActions(o, current) : null
      );
    }
    if (next && next !== current) {
      nextCard.append(current ? h("hr") : null, h("div", { class: "label" }, "Next action \xB7 ", next.start), h("div", { class: "row" }, h("i", { class: "catbar", style: { width: "4px", height: "28px", background: catColor(next.cat), borderRadius: "4px" } }), h("div", { class: "grow", style: { fontWeight: 600 } }, next.title), h("span", { class: "mono small muted" }, "in ".concat(Math.max(0, Math.round(next.startMin - nowMin)), "m"))));
    }
    if (!current && !next) nextCard.append(h("div", { class: "label" }, "Next action"), h("div", null, dayComplete ? "Core goals done. 100%. Anything else is bonus." : "No more timed blocks today."), h("button", { class: "btn sm", style: { marginTop: "8px" }, onclick: () => debrief(date) }, "End-of-day debrief"));
    const next3 = [...upcoming.filter((b) => b !== current).slice(0, 3).map((b) => ({ kind: "b", b })), ...fit.windows.flatMap((w) => w.items).slice(0, 3).map((t) => ({ kind: "t", t }))].slice(0, 3);
    if (next3.length) nextCard.append(h("hr"), h("div", { class: "label" }, "Next 3 actionable"), h("div", { class: "list" }, next3.map((x) => x.kind === "b" ? occRow(occMap.get(x.b.occId), x.b, nowMin) : taskRow(x.t))));
    root.append(nextCard);
    root.append(h("h2", { class: "h" }, "Quick actions"));
    root.append(h("div", { class: "grid md2" }, hydrationCard(date, { compact: true }), S.modules.fasting ? fastingCard({ compact: true }) : null));
    root.append(eveningCard(date, sel));
    root.append(prioritiesCard(date, ov));
    const inboxOpen = store.where("inbox", (i) => i.status === "open").length;
    root.append(
      h("div", { class: "card flat" }, h(
        "div",
        { class: "row wrap" },
        flagChip(date, ov, "earlyWake", "\u{1F476} Kids up early"),
        flagChip(date, ov, "illness", "\u{1F912} Illness"),
        flagChip(date, ov, "recovery", "\u{1F6CC} Recovery"),
        flagChip(date, ov, "kindyHoliday", "\u{1F3D6}\uFE0F Childcare closed"),
        flagChip(date, ov, "tooTired", "\u{1F634} Too tired for car work"),
        h("button", { class: "chip", onclick: () => addBlockSheet(date) }, "\uFF0B Block"),
        h("button", { class: "chip", onclick: () => app.go("life/inbox") }, "\u{1F4E5} Inbox ".concat(inboxOpen)),
        h("button", { class: "chip", onclick: () => briefing(date) }, "\u{1F4CB} Briefing"),
        h("button", { class: "chip", onclick: () => debrief(date) }, "\u{1F9FE} Debrief")
      )),
      h("div", { class: "row between", style: { margin: "14px 2px 0" } }, h("h2", { class: "h", style: { margin: 0 } }, "Timeline"), seg([["simple", "Simple"], ["expanded", "Expanded"]], view, async (v) => {
        await store.saveSettings({ viewMode: v });
      }))
    );
    const sections = [["morning", "Morning"], ["day", plan.tplKey === "home" ? "Family / daytime" : "Childcare day / daytime"], ["evening", "Evening"]];
    for (const [key, label] of sections) {
      const bl = plan.blocks.filter((b) => b.section === key);
      const st = bl.filter((b) => b.checkable !== false).map((b) => occMap.get(b.occId)).filter(Boolean);
      const done = st.filter((o) => o.status === "complete").length;
      const isCur = (current == null ? void 0 : current.section) === key || !current && key === (nowMin < 420 ? "morning" : nowMin < 1140 ? "day" : "evening");
      const extra = key === "day" ? h("div", { class: "small muted", style: { padding: "4px 2px 8px" } }, "Independent-play opportunities: ".concat(independentPlay(bl), " min (flexible, supervised, never compulsory). Buffer reserved: ").concat(fit.bufferReserve, " min.")) : null;
      root.append(h(
        "details",
        { class: "sect", open: view === "expanded" || isCur },
        h("summary", null, label, h("span", { class: "pill", style: { marginLeft: "8px" } }, "".concat(done, "/").concat(st.length))),
        h("div", { class: "body" }, extra, h("div", { class: "list" }, bl.map((b) => b.checkable === false ? markerRow(b) : occRow(occMap.get(b.occId), b, nowMin))))
      ));
    }
    const doneTasks = dueTasks.filter((t) => {
      var _a2;
      return ((_a2 = t.occ) == null ? void 0 : _a2.status) === "complete";
    }).length;
    root.append(h(
      "details",
      { class: "sect", open: view === "expanded" },
      h("summary", null, "Recurring tasks", h("span", { class: "pill", style: { marginLeft: "8px" } }, "".concat(doneTasks, "/").concat(dueTasks.length)), overdue ? h("span", { class: "pill bad", style: { marginLeft: "6px" } }, "".concat(overdue, " overdue")) : null),
      h(
        "div",
        { class: "body" },
        h("div", { class: "small muted", style: { margin: "0 2px 8px" } }, "Fits ".concat(fit.used, "/").concat(fit.capacity, " min of supervised/buffer windows. Waiting time (laundry etc.): ").concat(fit.waiting, " min."), fit.unplaced.length ? h("span", { class: "warnc" }, " ".concat(fit.unplaced.length, " won't fit today \u2014 kept in backlog.")) : null),
        dueTasks.length ? h("div", { class: "list" }, dueTasks.map((t) => taskRow(t, fit))) : empty("\u{1F9F9}", "No recurring tasks due today. Activate tasks in Life \u2192 Household."),
        laterTasks.length ? h("details", { style: { marginTop: "8px" } }, h("summary", { class: "small muted", style: { cursor: "pointer", padding: "6px 2px" } }, "Later this period (".concat(laterTasks.length, ") \u2014 not counted until due")), h("div", { class: "list" }, laterTasks.map((t) => taskRow(t, fit)))) : null
      )
    ));
    const cap = eveningCapacity(S);
    root.append(h("p", { class: "tiny dim", style: { textAlign: "center", marginTop: "16px" } }, "Weekly evening mission capacity ".concat(cap.total / 60, " h incl. protected gaming (").concat((cap.work / 60).toFixed(1), " h work). Not unlimited.")));
  }
  function availabilityButtons(cat) {
    const set = async (v) => {
      await app.store.saveSettings({ availability: { [cat]: v } });
      toast("".concat(labelFor(cat, app.settings), ": ").concat(v));
    };
    return h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => set("available") }, "Yes"), h("button", { class: "btn sm ghost", onclick: () => set("unavailable") }, "No"));
  }
  function flagChip(date, ov, flag, label) {
    var _a;
    const on = !!((_a = ov.flags) == null ? void 0 : _a[flag]);
    return h("button", { class: "chip", "aria-pressed": String(on), onclick: async () => {
      await app.actions.setOverride(date, { flags: { [flag]: !on } });
      if (!on && flag === "illness") toast("Recovery is the assignment. Training excused \u2014 no penalty.");
      if (!on && flag === "earlyWake") toast("Shortened morning: non-essentials excused.");
    } }, label);
  }
  function markerRow(b) {
    return h("div", { class: "item" }, h("span", { class: "time" }, b.start), h("div", { class: "grow muted" }, "\u2014 ", b.title, " \u2014"));
  }
  function occRow(o, b, nowMin) {
    if (!o) return h("div");
    const done = o.status === "complete";
    const resolved = ["excused", "skipped", "na", "deferred"].includes(o.status);
    const isNow = b && b.startMin <= nowMin && nowMin < b.endMin;
    const past = b && b.endMin <= nowMin;
    const timer = o.timerStartTs ? h("span", { class: "pill acc mono", "data-timer": o.id }, fmtClock((o.elapsedMs || 0) + app.store.now() - o.timerStartTs)) : o.elapsedMs ? h("span", { class: "pill mono" }, fmtDuration(o.elapsedMs)) : null;
    const check = h("button", { class: "check", role: "checkbox", "aria-checked": done ? "true" : resolved ? "mixed" : "false", "aria-label": "".concat(done ? "Uncheck" : "Complete", " ").concat(o.title), onclick: async (e) => {
      if (o.workout && !done) {
        app.go("health/training");
        return;
      }
      if (o.mission && !done && !["date", "gaming", "recovery", "prep"].includes(o.mission) && o.mission !== "pending") {
        missionSheet(o);
        return;
      }
      const before = allXp(app.store.all("xpEvents"));
      await app.actions.toggle(o.id);
      const gain = allXp(app.store.all("xpEvents")) - before;
      if (gain > 0) {
        xpFloat(gain, e.clientX, e.clientY);
        beep("xp", app.settings.commander.sound);
      } else if (!done) beep("ok", app.settings.commander.sound);
    } }, done ? "\u2713" : resolved ? "\u2013" : "");
    return h(
      "div",
      { class: "item ".concat(done || resolved ? "done" : "", " ").concat(isNow ? "now" : "", " ").concat(past ? "past" : "") },
      check,
      h("span", { class: "time" }, o.start || ""),
      h("i", { class: "catbar", style: { background: catColor(o.cat) } }),
      h(
        "div",
        { class: "grow" },
        h("div", { class: "t" }, o.title, o.protected ? " \u{1F6E1}\uFE0F" : ""),
        h("div", { class: "tiny muted" }, o.end ? "".concat(o.start, "\u2013").concat(o.end) : "", resolved ? " \xB7 ".concat(STATUS[o.status]).concat(o.reason ? ": " + o.reason : "") : "", past && o.status === "scheduled" && (b == null ? void 0 : b.durMin) ? " \xB7 overdue" : "")
      ),
      timer,
      h("button", { class: "more", "aria-label": "Options for ".concat(o.title), onclick: () => occMenu(o) }, "\u22EF")
    );
  }
  function blockActions(o, b) {
    return h(
      "div",
      { class: "row wrap", style: { marginTop: "10px" } },
      o.timerStartTs ? h("button", { class: "btn sm", onclick: () => app.actions.stopTimer(o.id) }, "\u23F8 Stop timer") : h("button", { class: "btn sm", onclick: () => app.actions.startTimer(o.id) }, "\u25B6 Start timer"),
      o.status !== "complete" ? h("button", { class: "btn sm primary", onclick: async () => {
        if (o.workout) return app.go("health/training");
        if (o.mission && !["date", "gaming", "recovery", "prep", "pending"].includes(o.mission)) return missionSheet(o);
        await app.actions.setStatus(o.id, "complete");
        beep("xp", app.settings.commander.sound);
      } }, "\u2713 Done") : null,
      h("button", { class: "btn sm ghost", onclick: () => occMenu(o) }, "More")
    );
  }
  function taskRow(t, fit) {
    const o = t.occ || app.store.get("occurrences", t.occId);
    const tpl = t.template;
    const done = (o == null ? void 0 : o.status) === "complete";
    const resolved = ["excused", "skipped", "na", "deferred"].includes(o == null ? void 0 : o.status);
    const win = fit == null ? void 0 : fit.windows.find((w) => w.items.includes(t));
    return h(
      "div",
      { class: "item ".concat(done || resolved ? "done" : "") },
      h("button", { class: "check", role: "checkbox", "aria-checked": done ? "true" : resolved ? "mixed" : "false", "aria-label": "Complete ".concat(tpl.title), onclick: async (e) => {
        if (!o) {
          await app.actions.ensureDay(app.today);
        }
        const before = allXp(app.store.all("xpEvents"));
        await app.actions.toggle(t.occId);
        const gain = allXp(app.store.all("xpEvents")) - before;
        if (gain > 0) xpFloat(gain, e.clientX, e.clientY);
        await app.store.patch("taskTemplates", tpl.id, { lastDone: done ? tpl.lastDone || null : app.today });
      } }, done ? "\u2713" : resolved ? "\u2013" : ""),
      h("i", { class: "catbar", style: { background: catColor(tpl.cat || "household") } }),
      h(
        "div",
        { class: "grow" },
        h("div", { class: "t" }, tpl.title),
        h("div", { class: "tiny muted" }, "".concat(tpl.effortMin || 0, " min"), tpl.waitMin ? " (+".concat(tpl.waitMin, " wait)") : "", " \xB7 ".concat(tpl.freq.type), win ? " \xB7 fits ".concat(win.start) : "", t.overdue || t.carriedFrom ? h("span", { class: "badc" }, " \xB7 overdue") : "", tpl.safety ? " \xB7 \u26A0 ".concat(tpl.safety) : "")
      ),
      o ? h("button", { class: "more", "aria-label": "Options for ".concat(tpl.title), onclick: () => occMenu(o) }, "\u22EF") : null
    );
  }
  function occMenu(o) {
    const A = app.actions;
    const reasonInput = h("input", { type: "text", placeholder: "Reason (optional)", value: o.reason || "" });
    const set = (st) => async () => {
      await A.setStatus(o.id, st, reasonInput.value);
      if (st === "skipped") toast("Identify what went wrong. Reschedule it. Move forward.");
    };
    const body2 = h(
      "div",
      null,
      h("div", { class: "small muted", style: { marginBottom: "8px" } }, "".concat(o.start ? o.start + "\u2013" + (o.end || "") + " \xB7 " : "", "Status: ").concat(STATUS[o.status] || o.status).concat(o.elapsedMs ? " \xB7 logged " + fmtDuration(o.elapsedMs) : "")),
      h("label", { class: "field" }, h("span", null, "Reason"), reasonInput),
      h(
        "div",
        { class: "grid g2" },
        o.timerStartTs ? h("button", { class: "btn", onclick: async () => {
          await A.stopTimer(o.id);
          m.close();
        } }, "\u23F8 Stop timer") : h("button", { class: "btn", onclick: async () => {
          await A.startTimer(o.id);
          m.close();
        } }, "\u25B6 Start timer"),
        h("button", { class: "btn primary", onclick: async () => {
          await set("complete")();
          m.close();
        } }, "\u2713 Complete"),
        h("button", { class: "btn", onclick: async () => {
          await set("excused")();
          m.close();
        } }, "Excuse (legit)"),
        h("button", { class: "btn", onclick: async () => {
          await set("skipped")();
          m.close();
        } }, "Skip"),
        h("button", { class: "btn", onclick: async () => {
          await set("na")();
          m.close();
        } }, "Not applicable"),
        h("button", { class: "btn", onclick: async () => {
          await set("scheduled")();
          m.close();
        } }, "Reset"),
        h("button", { class: "btn", onclick: () => {
          m.close();
          rescheduleSheet(o, reasonInput.value);
        } }, "\u21AA Reschedule"),
        o.kind === "block" ? h("button", { class: "btn", onclick: () => {
          m.close();
          editBlockToday(o);
        } }, "\u270E Edit today only") : null,
        o.kind === "block" ? h("button", { class: "btn", onclick: () => {
          m.close();
          editBlockTemplate(o);
        } }, "\u270E Edit for all future days") : null,
        o.kind === "task" && app.store.get("taskTemplates", o.sourceId) ? h("button", { class: "btn", onclick: () => {
          m.close();
          editRecord("taskTemplates", taskFields(), taskToForm(app.store.get("taskTemplates", o.sourceId)), { title: "Edit task (all future)", transform: formToTask });
        } }, "\u270E Edit task") : null
      ),
      h("p", { class: "tiny dim" }, "Excused, rescheduled and N/A items are removed from today's denominator with the reason kept. Skips count as missed.")
    );
    const m = sheet(o.title, body2);
  }
  function rescheduleSheet(o, reason) {
    const fields = [{ key: "date", label: "New date", type: "date", required: true, default: addDays(app.today, 1) }, { key: "time", label: "Time (optional)", type: "time" }, { key: "reason", label: "Reason", type: "text", default: reason }];
    formSheet("Reschedule", fields, {}, async (v) => {
      await app.actions.reschedule(o.id, v.date, v.time, v.reason);
      toast("Moved to ".concat(v.date, ". Counted as a compliant plan change."));
    });
  }
  function editBlockToday(o) {
    const date = o.date;
    const fields = [{ key: "title", label: "Title", type: "text", required: true }, { key: "start", label: "Start", type: "time", required: true }, { key: "end", label: "End", type: "time", required: true }];
    formSheet("Edit block (today only)", fields, { title: o.title, start: o.start, end: o.end }, async (v) => {
      const ov = app.actions.override(date) || {};
      await app.actions.setOverride(date, { blockEdits: { ...ov.blockEdits || {}, [o.sourceId]: v } });
    }, {
      extra: h("p", { class: "small muted" }, "Changes apply to this date only; future recurrence templates are unchanged. Edit templates in Settings \u2192 Schedule."),
      onDelete: async () => {
        const ov = app.actions.override(date) || {};
        await app.actions.setOverride(date, { removedBlocks: [...ov.removedBlocks || [], o.sourceId] });
        await app.store.remove("occurrences", o.id);
      }
    });
  }
  function editBlockTemplate(o) {
    const S = app.settings;
    const tplKey = Object.keys(S.templates).find((k) => S.templates[k].blocks.some((b2) => b2.id === o.sourceId));
    if (!tplKey) {
      toast(o.sourceId.startsWith("e_") ? "Evening blocks follow Settings \u2192 Evening and the bedtimes in Settings \u2192 Schedule." : 'This block was added for one day only \u2014 use "Edit today only".', { ms: 5e3 });
      return;
    }
    const b = S.templates[tplKey].blocks.find((x) => x.id === o.sourceId);
    const fields = [{ key: "title", label: "Title", type: "text", required: true }, { key: "start", label: "Start", type: "time", required: true }, { key: "end", label: "End", type: "time", required: true }, { key: "cat", label: "Category", type: "select", options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]) }, { key: "essential", label: "Essential (kept on early-wake days)", type: "toggle" }];
    formSheet('Edit "'.concat(S.templates[tplKey].name, '" template'), fields, b, async (v) => {
      if (toMin(v.end) < toMin(v.start)) {
        toast("End is before start");
        return;
      }
      await app.store.saveSettings((s2) => {
        const blk = s2.templates[tplKey].blocks.find((x) => x.id === o.sourceId);
        Object.assign(blk, v);
        s2.templates[tplKey].blocks.sort((a, c) => toMin(a.start) - toMin(c.start));
        return s2;
      });
      toast("Template updated for all future days. Completed history is unchanged.");
    }, {
      extra: h("p", { class: "small muted" }, "Changes every day that uses the ".concat(S.templates[tplKey].name, " template.")),
      onDelete: async () => {
        await app.store.saveSettings((s2) => {
          s2.templates[tplKey].blocks = s2.templates[tplKey].blocks.filter((x) => x.id !== o.sourceId);
          return s2;
        });
      }
    });
  }
  function addBlockSheet(date) {
    const fields = [{ key: "title", label: "Title", type: "text", required: true }, { key: "start", label: "Start", type: "time", required: true }, { key: "end", label: "End", type: "time", required: true }, { key: "cat", label: "Category", type: "select", options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]), default: "personal" }, { key: "urgent", label: "Urgent (show what moves)", type: "toggle" }];
    formSheet("Add block to today", fields, {}, async (v) => {
      const plan = app.actions.plan(date);
      const s2 = toMin(v.start), e = toMin(v.end);
      const clashes = plan.blocks.filter((b) => b.durMin && b.startMin < e && s2 < b.endMin);
      const prot = clashes.filter((b) => b.protected || b.fixed);
      if (clashes.length) {
        const ok = await confirmDialog("This overlaps your plan", "Overlaps: ".concat(clashes.map((b) => "".concat(b.start, " ").concat(b.title)).join("; "), ".").concat(prot.length ? " Includes PROTECTED/fixed time \u2014 only proceed by agreement." : "", " Overlapped blocks stay visible as conflicts until you reschedule or excuse them."), { ok: "Add anyway" });
        if (!ok) return;
      }
      const ov = app.actions.override(date) || {};
      await app.actions.setOverride(date, { extraBlocks: [...ov.extraBlocks || [], { id: "x" + Date.now().toString(36), title: v.title, start: v.start, end: v.end, cat: v.cat }] });
    });
  }
  function eveningCard(date, sel) {
    var _a, _b;
    const S = app.settings;
    const ov = app.actions.override(date) || {};
    const mark = (cat, v) => {
      var _a2;
      return app.actions.setOverride(date, { missionMarks: { [cat]: ((_a2 = ov.missionMarks) == null ? void 0 : _a2[cat]) === v ? null : v } });
    };
    const occ = app.store.get("occurrences", "blk:".concat(date, ":e_mission")) || app.store.get("occurrences", "blk:".concat(date, ":e_date"));
    return h(
      "div",
      { class: "card" },
      h(
        "div",
        { class: "row between" },
        h("div", null, h("div", { class: "label" }, "Evening mission"), h("h3", { style: { margin: "2px 0" } }, sel.selected.label, ((_a = MISSION_TYPES[sel.category]) == null ? void 0 : _a.protected) ? " \u{1F6E1}\uFE0F" : "")),
        occ ? h("span", { class: "pill ".concat(occ.status === "complete" ? "ok" : "") }, STATUS[occ.status]) : null
      ),
      h("div", { class: "small muted" }, "Why: ", sel.reasons.join(" ")),
      sel.selected.next ? h("div", { class: "small", style: { marginTop: "4px" } }, "\u279C ", sel.selected.next) : null,
      ((_b = sel.candidates.find((c) => c.cat === sel.category)) == null ? void 0 : _b.safety) ? h("div", { class: "small warnc" }, "\u26A0 ", sel.candidates.find((c) => c.cat === sel.category).safety) : null,
      sel.warning ? h("div", { class: "small badc" }, "\u26A0 ", sel.warning) : null,
      h("div", { class: "list", style: { marginTop: "6px" } }, sel.candidates.map((c, i) => h(
        "div",
        { class: "item", style: { minHeight: "44px", flexWrap: "wrap" } },
        h("span", { class: "mono muted" }, "P".concat(i + 1)),
        h("div", { class: "grow" }, h("div", null, c.label, c.cat === sel.category ? " \u2713" : ""), h("div", { class: "tiny muted" }, c.why)),
        ["date", "gaming"].includes(c.cat) ? null : h(
          "div",
          { class: "row", style: { gap: "4px", width: "100%", paddingLeft: "30px" } },
          ["needed", "blocked", "notNeeded"].map((v) => {
            var _a2;
            return h("button", { class: "chip", style: { minHeight: "30px", fontSize: "12px", padding: "0 8px" }, "aria-pressed": String(((_a2 = ov.missionMarks) == null ? void 0 : _a2[c.cat]) === v), onclick: () => mark(c.cat, v) }, { needed: "Need", blocked: "Blocked", notNeeded: "Not needed" }[v]);
          })
        )
      ))),
      h(
        "div",
        { class: "row wrap", style: { marginTop: "8px" } },
        occ && occ.status !== "complete" && !["date", "gaming"].includes(sel.category) ? h("button", { class: "btn sm primary", onclick: () => missionSheet(occ) }, "\u25B6 Define outcome & start") : null,
        h("button", { class: "btn sm ghost", onclick: () => overrideSheet(date, sel) }, "Override\u2026"),
        ov.eveningOverride ? h("button", { class: "btn sm ghost", onclick: () => app.actions.setOverride(date, { eveningOverride: null }) }, "Clear override") : null
      )
    );
  }
  function overrideSheet(date, sel) {
    const opts = Object.keys(MISSION_TYPES).map((k) => [k, labelFor(k, app.settings)]);
    formSheet("Override evening mission", [{ key: "category", label: "Mission", type: "select", options: opts, required: true, default: sel.category }, { key: "reason", label: "Reason (required)", type: "text", required: true }], {}, async (v) => {
      var _a;
      if (((_a = MISSION_TYPES[sel.auto]) == null ? void 0 : _a.protected) && v.category !== sel.auto) {
        const ok = await confirmDialog("Replace protected time?", "".concat(labelFor(sel.auto, app.settings), " is protected. Only replace it by agreement. Continue?"), { ok: "Replace by agreement" });
        if (!ok) return;
      }
      await app.actions.setOverride(date, { eveningOverride: v });
    });
  }
  function missionSheet(occ) {
    const S = app.settings;
    const st = app.store;
    const cat = occ.mission;
    const jobs = cat === "cars" ? st.where("vehicleJobs", (j) => j.status === "todo" && !j.blocked) : [];
    const assessments = cat === "study" ? st.where("assessments", (a) => a.status !== "done") : [];
    const orders = cat === "spe3dy" ? st.where("orders", (o) => !["shipped", "done", "cancelled"].includes(o.status)) : [];
    const projects2 = cat === "personal" ? st.where("projects", (p) => p.status === "active") : [];
    const refOpts = [...jobs.map((j) => ["vehicleJobs:".concat(j.id), "\u{1F527} ".concat(j.title)]), ...assessments.map((a) => ["assessments:".concat(a.id), "\u{1F4DA} ".concat(a.title)]), ...orders.map((o) => ["orders:".concat(o.id), "\u{1F5A8}\uFE0F ".concat(o.title || o.customer || "Order")]), ...projects2.map((p) => ["projects:".concat(p.id), "\u{1F6E0}\uFE0F ".concat(p.name)])];
    const running = st.where("sessions", (s2) => s2.occId === occ.id && !s2.endTs)[0];
    if (running) {
      const fields2 = [{ key: "completed", label: "Outcome achieved?", type: "toggle", default: true }, { key: "jobsDone", label: "Completed jobs / notes", type: "textarea" }, { key: "markRefDone", label: "Mark linked item done", type: "toggle" }, { key: "nextStep", label: "Next step", type: "text" }];
      formSheet("Finish: ".concat(labelFor(cat, S)), fields2, {}, async (v) => {
        var _a;
        const end = st.now();
        const minutes = Math.round((end - running.startTs) / 6e4);
        await st.put("sessions", { ...running, ...v, endTs: end, minutes });
        if (v.markRefDone && running.ref) {
          const [c, id] = running.ref.split(":");
          const rec = st.get(c, id);
          if (rec) await st.put(c, { ...rec, status: c === "orders" ? "done" : c === "projects" ? rec.status : "done", completedDate: app.today });
        }
        if (running.refType === "vehicle" || ((_a = running.ref) == null ? void 0 : _a.startsWith("vehicleJobs"))) {
          const j = st.get("vehicleJobs", running.ref.split(":")[1]);
          if (j) await st.put("sessions", { ...st.get("sessions", running.id), refType: "vehicle", refId: j.vehicleId });
        }
        await app.actions.stopTimer(occ.id);
        if (v.completed) await app.actions.setStatus(occ.id, "complete");
        toast(v.completed ? "Mission accomplished. Prepare for tomorrow." : "Logged. Identify what went wrong, adjust, move on.");
      }, { extra: h("p", { class: "small muted" }, "Outcome: ".concat(running.outcome || "\u2014", " \xB7 elapsed ").concat(fmtDuration(st.now() - running.startTs))) });
      return;
    }
    const fields = [{ key: "outcome", label: "Session outcome (define before starting)", type: "text", required: true, placeholder: "e.g. Fit front pads and bleed brakes" }, ...refOpts.length ? [{ key: "ref", label: "Linked item", type: "select", options: refOpts }] : [], { key: "plannedMin", label: "Planned minutes", type: "number", default: occ.durMin }];
    formSheet("Start: ".concat(labelFor(cat, S)), fields, {}, async (v) => {
      var _a;
      const [c, id] = (v.ref || ":").split(":");
      await st.put("sessions", { date: occ.date, category: cat, occId: occ.id, outcome: v.outcome, ref: v.ref || null, refType: c === "vehicleJobs" ? "vehicle" : c, refId: c === "vehicleJobs" ? (_a = st.get("vehicleJobs", id)) == null ? void 0 : _a.vehicleId : id, startTs: st.now(), plannedMin: v.plannedMin, minutes: 0 });
      await app.actions.startTimer(occ.id);
      toast("Clock is running. Execute.");
    }, { extra: h("p", { class: "small muted" }, "Work without direction becomes a session outcome. No noisy/hazardous car work late; stop if too tired to work safely.") });
  }
  function prioritiesCard(date, ov) {
    const pr = ov.priorities || ["", "", ""];
    const inputs = pr.map((p, i) => h("input", { type: "text", value: p, placeholder: "Priority ".concat(i + 1), "aria-label": "Priority ".concat(i + 1), onchange: async () => {
      await app.actions.setOverride(date, { priorities: inputs.map((x) => x.value) });
    } }));
    const done = ov.prioritiesDone || [];
    return h(
      "div",
      { class: "card" },
      h("div", { class: "label", style: { marginBottom: "6px" } }, "Top 3 priorities"),
      inputs.map((inp, i) => h(
        "div",
        { class: "row", style: { marginBottom: "6px" } },
        h("button", { class: "check", role: "checkbox", "aria-checked": String(!!done[i]), "aria-label": "Priority ".concat(i + 1, " done"), onclick: async () => {
          const d = [...done];
          d[i] = !d[i];
          await app.actions.setOverride(date, { prioritiesDone: d });
        } }, done[i] ? "\u2713" : ""),
        inp
      ))
    );
  }
  function briefing(date) {
    const { actions, store } = app;
    const S = store.settings;
    const plan = actions.plan(date);
    const sel = actions.evening(date);
    const events = store.where("calendarEvents", (e) => e.date === date);
    const due = store.where("assessments", (a) => a.due && a.status !== "done" && a.due <= addDays(date, 7));
    const bills = store.where("bills", (b) => b.nextDue && b.nextDue <= addDays(date, 7));
    const orders = store.where("orders", (o) => o.dueDate && o.dueDate <= date && !["shipped", "done", "cancelled"].includes(o.status));
    sheet("Daily briefing", h(
      "div",
      null,
      h("p", null, h("b", null, plan.tplName), " \xB7 Evening: ".concat(sel.selected.label)),
      h("p", { class: "small muted" }, "Workout: ".concat((() => {
        var _a;
        const k = actions.workoutKeyFor(date) || S.evening[["mon", "tue", "wed", "thu", "fri", "sat", "sun"][(new Date(date).getUTCDay() + 6) % 7]].strength;
        return k ? ((_a = S.workoutTemplates[k]) == null ? void 0 : _a.name) || k : "rest day";
      })(), " \xB7 Fluids target ").concat(actions.fluidTarget(date), " mL \xB7 Protein ").concat(S.targets.protein, " g")),
      h("h2", { class: "h" }, "Fixed commitments"),
      plan.blocks.filter((b) => b.fixed || b.protected).map((b) => h("div", { class: "small" }, "".concat(b.start, " ").concat(b.title))),
      events.map((e) => h("div", { class: "small" }, "\u{1F4C5} ".concat(e.start || "", " ").concat(e.title))),
      h("h2", { class: "h" }, "Deadlines (7 days)"),
      due.length ? due.map((a) => h("div", { class: "small" }, "\u{1F4DA} ".concat(a.title, " \u2014 ").concat(a.due))) : h("div", { class: "small muted" }, "None entered."),
      bills.map((b) => h("div", { class: "small" }, "\u{1F4B3} ".concat(b.name, " \u2014 ").concat(b.nextDue))),
      orders.map((o) => h("div", { class: "small" }, "\u{1F5A8}\uFE0F ".concat(o.title || "Order", " due"))),
      h("p", { class: "commander", style: { marginTop: "12px" } }, message("morning", S.commander, date) || "Execute the plan.")
    ));
  }
  function debrief(date) {
    const { actions, store } = app;
    const st = actions.stats(date);
    const ov = actions.override(date) || {};
    const ex = store.get("reviews", "daily:".concat(date)) || {};
    const fields = [{ key: "win", label: "One win", type: "text" }, { key: "adjustment", label: "One adjustment", type: "text" }, { key: "tomorrow", label: "Tomorrow's top priorities", type: "textarea" }, { key: "sleepNote", label: "Notes", type: "textarea" }];
    formSheet("End-of-day debrief", fields, ex, async (v) => {
      await store.put("reviews", { ...ex, ...v, id: "daily:".concat(date), type: "daily", periodKey: date, date, snapshot: st });
      const tp = (v.tomorrow || "").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 3);
      if (tp.length) await actions.setOverride(addDays(date, 1), { priorities: [...tp, "", "", ""].slice(0, 3) });
      await award(store, "review:daily:".concat(date), "review", { date, xp: 10, label: "Daily debrief" });
    }, { extra: h(
      "div",
      { class: "grid g3", style: { marginBottom: "12px" } },
      h("div", { class: "stat" }, h("div", { class: "label" }, "Done"), h("div", { class: "v" }, "".concat(st.complete, "/").concat(st.eligible))),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Excused / moved"), h("div", { class: "v" }, "".concat(st.excused + st.na, "/").concat(st.deferred))),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Time logged"), h("div", { class: "v" }, "".concat(st.actualMin, "m"))),
      h("div", { class: "small muted", style: { gridColumn: "1/-1" } }, "Execution ".concat(st.pct == null ? "N/A" : st.pct + "%", " \xB7 planned ").concat(st.plannedMin, " min \xB7 skipped ").concat(st.skipped, " \xB7 open ").concat(st.open, ". Priorities done: ").concat((ov.prioritiesDone || []).filter(Boolean).length, "/3."))
    ) });
  }
  function coreCard(date, core) {
    const { actions } = app;
    const icon = { done: "\u2713", open: "", excused: "\u2013" };
    const go = {
      water: () => app.go("health/hydration"),
      workout: () => app.go("health/training"),
      morning: async (i) => {
        const done2 = i.state !== "done";
        await actions.setMorning(date, done2);
        toast(done2 ? "Morning routine done \u2713" : "Morning routine un-ticked");
      },
      evening: () => {
        const o = actions.s.get("occurrences", "blk:".concat(date, ":e_mission")) || actions.s.get("occurrences", "blk:".concat(date, ":e_date"));
        if (o) actions.toggle(o.id);
      },
      bedtime: () => {
        const o = actions.dayOccurrences(date).find((x) => x.kind === "block" && x.xpRule === "bedtime");
        if (o) actions.toggle(o.id);
      }
    };
    const hint = {
      water: () => {
        const t = actions.fluidTarget(date), d = fluidTotals(actions.fluidsOn(date)).total;
        return "".concat(d, " / ").concat(t, " mL");
      },
      workout: () => {
        var _a;
        const k = actions.workoutKeyFor(date);
        return k ? ((_a = app.settings.workoutTemplates[k]) == null ? void 0 : _a.name) || "" : "";
      },
      morning: () => {
        const m = actions.dayOccurrences(date).filter((o) => o.kind === "block" && o.section === "morning");
        return m.some((o) => o.status === "complete") && !m.every((o) => ["complete", "excused", "na", "deferred"].includes(o.status)) ? "".concat(m.filter((o) => o.status === "complete").length, "/").concat(m.length, " done \xB7 tap to tick the lot") : "One tap ticks the whole routine";
      },
      evening: () => {
        const o = actions.s.get("occurrences", "blk:".concat(date, ":e_mission")) || actions.s.get("occurrences", "blk:".concat(date, ":e_date"));
        return o ? o.title.replace(/^Evening mission: /, "") : "";
      },
      bedtime: () => ""
    };
    const done = core.eligible > 0 && core.complete === core.eligible;
    return h(
      "div",
      { class: "card ".concat(done ? "ok" : "") },
      h("div", { class: "row between" }, h("h3", { style: { margin: 0 } }, done ? "Today's 100% \u2014 done" : "Today's 100%"), h("span", { class: "pill" }, "".concat(core.complete, "/").concat(core.eligible))),
      h("div", { class: "list", style: { marginTop: "8px" } }, core.items.map((i) => h(
        "div",
        { class: "item", style: { minHeight: "44px", cursor: "pointer" }, onclick: () => go[i.key](i) },
        h("span", { class: "check", role: "img", "aria-label": i.state, style: i.state === "done" ? { background: "var(--ok)", borderColor: "var(--ok)", color: "#06120a" } : null }, icon[i.state]),
        h("div", { class: "grow" }, i.label, (() => {
          var _a;
          const t = (_a = hint[i.key]) == null ? void 0 : _a.call(hint);
          return t ? h("div", { class: "tiny muted" }, t) : null;
        })()),
        i.state === "excused" ? h("span", { class: "tiny muted" }, "excused") : null
      ))),
      h("div", { class: "tiny dim", style: { marginTop: "6px" } }, core.bonus ? "+".concat(core.bonus, " bonus done. ") : "", "Only these count toward 100%. Everything else is bonus. Change the list in Settings \u2192 XP.")
    );
  }

  // js/ui/views/progress.js
  var TABS4 = [["overview", "Overview"], ["achievements", "Trophies"], ["stats", "Stats"], ["reviews", "Reviews"], ["logs", "Logs"], ["rewards", "Rewards"]];
  function progressView(root) {
    var _a, _b;
    const tab = app.route.parts[0] || "overview";
    root.append(h("div", { class: "subnav" }, seg(TABS4, tab, (t) => app.go("progress/" + t), { label: "Progress sections" })));
    (_b = (_a = { overview, achievements, stats, reviews, logs, rewards })[tab]) == null ? void 0 : _b.call(_a, root);
  }
  function hitMorning(d) {
    const e = app.store.get("xpEvents", "morning:".concat(d));
    return !!e && !e.reversed;
  }
  function excused(d) {
    var _a, _b;
    const o = app.actions.override(d);
    return !!(((_a = o == null ? void 0 : o.flags) == null ? void 0 : _a.illness) || ((_b = o == null ? void 0 : o.flags) == null ? void 0 : _b.recovery));
  }
  function overview(root) {
    const st = app.store, S = app.settings, ev = st.all("xpEvents"), today = app.today;
    const xp2 = lifetimeXp(ev), lv = levelFor(xp2, S.levelXp), rank = rankFor(lv), nr = nextRank(lv);
    const into = xp2 % S.levelXp;
    root.append(h("div", { class: "card hero" }, h(
      "div",
      { class: "row" },
      ring(into / S.levelXp * 100, "L".concat(lv), "".concat(into, "/").concat(S.levelXp)),
      h(
        "div",
        { class: "grow" },
        h("div", { class: "label" }, "Rank"),
        h("div", { class: "big" }, rank.toUpperCase()),
        h("div", { class: "small muted" }, "".concat(xp2.toLocaleString(), " lifetime XP").concat(nr ? " \xB7 ".concat(nr[1], " at L").concat(nr[0]) : "")),
        h("div", { class: "tiny dim", style: { marginTop: "4px" } }, "Lifetime rank \u2260 current performance. Check your daily 100% below."),
        trainingXp(ev) && !S.countTrainingXp ? h("div", { class: "tiny acc", style: { marginTop: "4px" } }, "+".concat(trainingXp(ev), " training XP banked before Day 1 (not counted toward rank \u2014 change in Settings \u2192 XP).")) : null
      )
    )));
    const days = [...Array(14)].map((_, i) => addDays(today, i - 13)).filter((d) => d >= S.firstUseDate);
    const ex = days.map((d) => ({ x: d, y: app.actions.core(d).pct }));
    const morningStreak = streak(today, S.firstUseDate, hitMorning, excused);
    const strengthWeek = new Set(app.actions.workoutHistory().filter((w) => w.date >= weekStart(today) && w.date <= today).map((w) => w.date)).size;
    root.append(h(
      "div",
      { class: "grid g2" },
      h("div", { class: "stat" }, h("div", { class: "label" }, "Today's 100%"), h("div", { class: "v" }, (() => {
        const s2 = app.actions.core(today);
        return s2.pct == null ? "N/A" : "".concat(Math.round(s2.pct), "%");
      })()), h("div", { class: "tiny muted" }, "Core goals only")),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Morning streak"), h("div", { class: "v" }, "".concat(morningStreak, " \u{1F525}")), h("div", { class: "tiny muted" }, "Illness/recovery days pause, not break")),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Workouts this week"), h("div", { class: "v" }, "".concat(strengthWeek, " / ").concat(S.targets.strengthPerWeek))),
      h("div", { class: "stat" }, h("div", { class: "label" }, "Campaign"), h("div", { class: "v" }, campaignDay(S.campaignStart, today) >= 1 ? "Day ".concat(campaignDay(S.campaignStart, today)) : "Training \xB7 T\u2212".concat(1 - campaignDay(S.campaignStart, today))), h("div", { class: "tiny muted" }, "Day 1 = ".concat(S.campaignStart, " \xB7 tracking since ").concat(S.firstUseDate)))
    ));
    root.append(h("div", { class: "card" }, h("h3", null, "Daily 100% (14 days)"), chart([{ name: "Core goals %", points: ex }], { type: "bar", title: "Daily core goals", target: 100 }), h("div", { class: "tiny dim" }, "Core goals done \xF7 core goals that applied that day (water, workout, morning, evening task, bedtime \u2014 change in Settings \u2192 XP). Excused goals are left out. Days before first use are not shown.")));
    const ax = attributeXp(ev);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Attributes"),
      ATTRIBUTES.map((a) => {
        const l = levelFor(ax[a], S.levelXp);
        return h("div", { style: { marginBottom: "8px" } }, h("div", { class: "row between small" }, h("span", { style: { textTransform: "capitalize" } }, a), h("span", { class: "mono" }, "L".concat(l, " \xB7 ").concat(ax[a], " XP"))), bar(ax[a] % S.levelXp / S.levelXp * 100));
      }),
      h("div", { class: "tiny dim" }, "Attributes reflect planned actions completed \u2014 never a judgement of worth, parenting, relationship or appearance.")
    ));
    root.append(h("div", { class: "card" }, h("h3", null, "XP per day"), chart([{ name: "XP", points: days.map((d) => ({ x: d, y: xpOnDate(ev, d) })) }], { type: "bar", title: "XP per day" })));
    const recent = activeEvents(ev).sort((a, b) => b.ts - a.ts).slice(0, 15);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "XP ledger"),
      recent.length ? h("div", { class: "list" }, recent.map((e) => h("div", { class: "item", style: { minHeight: "40px" } }, h("div", { class: "grow small" }, e.label, h("div", { class: "tiny muted" }, "".concat(e.date, " \xB7 ").concat(e.attr))), h("span", { class: "mono acc" }, "+".concat(e.xp))))) : empty("\u2B50", "No XP yet. Complete a planned action."),
      h("div", { class: "tiny dim" }, "Each award has a unique key; undo reverses it with a ledger entry. No XP for extra water, excess exercise, undereating, long fasts, overwork or sacrificing sleep/family.")
    ));
    root.append(h("div", { class: "card flat" }, h("div", { class: "label" }, "Rank ladder"), h("div", { class: "row wrap small" }, RANKS.map(([l, n]) => h("span", { class: "pill ".concat(lv >= l ? "acc" : "") }, "".concat(n, " L").concat(l)))), h("div", { class: "tiny dim", style: { marginTop: "6px" } }, "Nothing is locked by rank. Progress never resets yearly.")));
  }
  function achievements(root) {
    const st = app.store;
    const defs = st.all("achievementDefs");
    const got = new Map(st.all("achievementAwards").map((a) => [a.defId, a]));
    root.append(h("div", { class: "grid g3 r2" }, defs.map((d) => {
      const a = got.get(d.id);
      const v = app.actions.metric(d.metric);
      return h("div", { class: "card trophy ".concat(a ? "got" : "") }, h("div", { class: "ic" }, d.icon || "\u{1F3C5}"), h("div", { style: { fontWeight: 700 } }, d.name), h("div", { class: "tiny muted" }, d.desc), a ? h("div", { class: "tiny ok" }, "Earned ".concat(a.date)) : h("div", null, bar(Math.min(100, v / d.threshold * 100)), h("div", { class: "tiny muted" }, "".concat(v, " / ").concat(d.threshold))));
    })));
    const metrics = [["xp:morning", "Mornings completed"], ["xp:strength", "Strength sessions"], ["xp:hydration", "Hydration target days"], ["xp:dateNight", "Date nights"], ["xp:studyMission", "Study sessions"], ["xp:incomeMission", "Income missions"], ["xp:learningBoys", "Learning sessions with boys"], ["xp:bedtime", "Bedtime routines"], ["debtsPaid", "Debts paid off"], ["profitableCars", "Profitable cars"], ["bizGoal", "Business goal met"], ["adventures", "Family adventures"], ["degree", "Degree complete"], ["annualReview", "Annual review done"], ["perfectDays", "100% days"], ["workoutsLogged", "Workouts logged"], ["sessionsLogged", "Sessions logged"]];
    root.append(collectionView({ coll: "achievementDefs", title: "Edit achievement definitions", search: false, fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "desc", label: "Criteria description", type: "text" }, { key: "metric", label: "Metric", type: "select", options: metrics, required: true }, { key: "threshold", label: "Threshold", type: "number", required: true }, { key: "icon", label: "Icon (emoji)", type: "text" }], onSaved: () => app.actions.checkAchievements(), row: (d) => ({ title: "".concat(d.icon || "", " ").concat(d.name), sub: "".concat(d.metric, " \u2265 ").concat(d.threshold) }) }));
  }
  function stats(root) {
    const st = app.store, S = app.settings, today = app.today;
    const range = app.ui.statRange || 28;
    root.append(seg([[7, "7d"], [28, "28d"], [90, "90d"], [365, "1y"]], range, (v) => {
      app.ui.statRange = v;
      app.render();
    }), h("div", { style: { height: "10px" } }));
    const days = [...Array(range)].map((_, i) => addDays(today, i - range + 1)).filter((d) => d >= S.firstUseDate);
    if (!days.length) {
      root.append(empty("\u{1F4C8}", "Insufficient data yet."));
      return;
    }
    const occ = st.where("occurrences", (o) => o.date >= days[0] && o.date <= today).filter(app.actions.constructor.countable);
    const cats = {};
    for (const o of occ) {
      const c = cats[o.cat] = cats[o.cat] || [];
      c.push(o);
    }
    root.append(h("div", { class: "card" }, h("h3", null, "Planned vs completed by category"), h("div", { class: "tablewrap" }, h(
      "table",
      { class: "t" },
      h("tr", null, h("th", null, "Category"), h("th", { class: "n" }, "Planned"), h("th", { class: "n" }, "Done"), h("th", { class: "n" }, "Excused/moved"), h("th", { class: "n" }, "%")),
      Object.entries(cats).map(([c, list]) => {
        var _a;
        const s2 = dayStats(list);
        return h("tr", null, h("td", null, ((_a = CATEGORIES[c]) == null ? void 0 : _a.label) || c), h("td", { class: "n" }, s2.total), h("td", { class: "n" }, s2.complete), h("td", { class: "n" }, s2.excused + s2.deferred + s2.na), h("td", { class: "n" }, s2.pct == null ? "N/A" : s2.pct));
      })
    ))));
    const ses = st.where("sessions", (s2) => s2.date >= days[0]);
    const byCat = {};
    ses.forEach((s2) => {
      byCat[s2.category] = (byCat[s2.category] || 0) + (s2.minutes || 0);
    });
    const blockTime = {};
    occ.forEach((o) => {
      if (o.elapsedMs) blockTime[o.cat] = (blockTime[o.cat] || 0) + o.elapsedMs / 6e4;
    });
    root.append(h("div", { class: "card" }, h("h3", null, "Time logged (hours)"), chart([{ name: "Sessions", points: Object.entries(byCat).map(([k, v]) => ({ x: k, y: round(v / 60, 1) })) }, { name: "Block timers", color: "var(--info)", points: Object.entries(blockTime).map(([k, v]) => ({ x: k, y: round(v / 60, 1) })) }], { type: "bar", title: "Time logged by activity" })));
    const ent = (coll, k) => st.all(coll).filter((e) => e.date >= days[0] && isNum(e[k])).sort((a, b) => a.date < b.date ? -1 : 1).map((e) => ({ x: e.date, y: e[k] }));
    root.append(h(
      "div",
      { class: "grid md2" },
      h("div", { class: "card" }, h("h3", null, "Weight"), chart([{ name: "kg", points: ent("body", "weightKg") }], { title: "Weight" })),
      h("div", { class: "card" }, h("h3", null, "Waist"), chart([{ name: "cm", points: ent("body", "waistCm"), color: "var(--info)" }], { title: "Waist" })),
      h("div", { class: "card" }, h("h3", null, "Sleep"), chart([{ name: "h", points: ent("sleep", "hours").map((p) => ({ ...p, y: round(p.y, 2) })) }], { type: "bar", target: S.sleep.idealH, title: "Sleep" })),
      h("div", { class: "card" }, h("h3", null, "Hydration"), chart([{ name: "mL", points: days.map((d) => ({ x: d, y: app.actions.fluidsOn(d).length ? fluidTotals(app.actions.fluidsOn(d)).total : null })) }], { type: "bar", target: S.targets.fluidMl, title: "Hydration" })),
      h("div", { class: "card" }, h("h3", null, "Protein"), chart([{ name: "g", points: days.map((d) => {
        const e = app.actions.foodOn(d);
        return { x: d, y: e.length ? round(foodDayTotals(e).protein) : null };
      }) }], { type: "bar", target: S.targets.protein, title: "Protein" })),
      h("div", { class: "card" }, h("h3", null, "Steps"), chart([{ name: "steps", points: days.map((d) => {
        const a = st.where("activity", (x) => x.date === d && x.steps);
        return { x: d, y: a.length ? a.reduce((s2, x) => s2 + x.steps, 0) : null };
      }) }], { type: "bar", target: S.targets.steps, title: "Steps" }))
    ));
    const months = [...new Set(days.map(monthKey))];
    const tx = st.all("transactions");
    root.append(h("div", { class: "card" }, h("h3", null, "Monthly revenue / cost / profit (business)"), chart([
      { name: "Revenue", color: "var(--ok)", points: months.map((m) => ({ x: m, y: bizSummary({ orders: st.all("orders"), printJobs: st.all("printJobs"), bizExpenses: st.all("bizExpenses"), sessions: st.all("sessions") }, S.finance.tariffCentsPerKwh, [m + "-01", m + "-31"]).revenue / 100 })) },
      { name: "Net", points: months.map((m) => ({ x: m, y: bizSummary({ orders: st.all("orders"), printJobs: st.all("printJobs"), bizExpenses: st.all("bizExpenses"), sessions: st.all("sessions") }, S.finance.tariffCentsPerKwh, [m + "-01", m + "-31"]).net / 100 })) },
      { name: "Car profit", color: "var(--info)", points: months.map((m) => {
        var _a;
        return { x: m, y: (((_a = carPortfolio(st.all("vehicles"), st.all("vehicleExpenses"), st.all("sessions")).byMonth[m]) == null ? void 0 : _a.profit) || 0) / 100 };
      }) }
    ], { type: "bar", yFmt: (v) => "$" + v, title: "Business results" })));
    root.append(h("div", { class: "card" }, h("h3", null, "Debt & savings"), chart([{ name: "Debt $", color: "var(--bad)", points: st.all("debts").map((d) => ({ x: d.name, y: (d.balanceCents || 0) / 100 })) }, { name: "Saved $", color: "var(--ok)", points: st.all("savingsGoals").map((g) => ({ x: g.name, y: (g.currentCents || 0) / 100 })) }], { type: "bar", yFmt: (v) => "$" + v, title: "Debt and savings" })));
    root.append(h("p", { class: "tiny dim" }, "Small samples are shown as-is \u2014 never extrapolated into guaranteed results."));
  }
  function weeklyReport(ws) {
    const st = app.store, S = app.settings;
    const we = addDays(ws, 6);
    const days = [...Array(7)].map((_, i) => addDays(ws, i)).filter((d) => d >= S.firstUseDate && d <= app.today);
    const occ = st.where("occurrences", (o) => o.date >= ws && o.date <= we).filter(app.actions.constructor.countable);
    const s2 = dayStats(occ);
    const wk = [...new Set(app.actions.workoutHistory().filter((w) => w.date >= ws && w.date <= we).map((w) => w.date))];
    const hyd = days.filter((d) => fluidTotals(app.actions.fluidsOn(d)).total >= app.actions.fluidTarget(d)).length;
    const sl = st.where("sleep", (x) => x.date >= ws && x.date <= we);
    const cf = cashflow(st.all("transactions"), [ws, we]);
    const cars2 = st.where("vehicles", (v) => v.status === "sold" && v.saleDate >= ws && v.saleDate <= we);
    const biz = bizSummary({ orders: st.all("orders"), printJobs: st.all("printJobs"), bizExpenses: st.all("bizExpenses"), sessions: st.all("sessions") }, S.finance.tariffCentsPerKwh, [ws, we]);
    const ses = st.where("sessions", (x) => x.date >= ws && x.date <= we);
    const hours = {};
    ses.forEach((x) => {
      hours[x.category] = (hours[x.category] || 0) + (x.minutes || 0) / 60;
    });
    const deadlines = st.where("assessments", (a) => a.due && a.status !== "done" && a.due <= addDays(we, 14));
    const overdueHh = app.actions.todaysTasks(app.today).filter((t) => {
      var _a;
      return (t.overdue || t.carriedFrom) && ((_a = t.occ) == null ? void 0 : _a.status) !== "complete";
    });
    const fam = st.where("familyActivities", (a) => a.type !== "checklist" && a.date >= ws && a.date <= we).length;
    const dates = st.where("occurrences", (o) => o.id.endsWith(":e_date") && o.date >= ws && o.date <= we && o.status === "complete").length;
    const adj = [];
    if (!days.length) adj.push("Insufficient data this week.");
    if (wk.length < S.targets.strengthPerWeek && days.length >= 5) adj.push("Workouts ".concat(wk.length, "/").concat(S.targets.strengthPerWeek, ": the rotation waits for you, so just do the next one \u2014 15 minutes is enough."));
    if (sl.length && sl.reduce((a, b) => a + b.hours, 0) / sl.length < S.sleep.targetMinH) adj.push("Average sleep under target: protect lights-out; later wake after disrupted nights is fine.");
    if (s2.skipped > 3) adj.push("".concat(s2.skipped, " skipped actions: reschedule instead of skipping, or trim the plan."));
    if (overdueHh.length > 3) adj.push("".concat(overdueHh.length, " household items overdue: deactivate what doesn't apply or move to backlog."));
    if (!adj.length && days.length) adj.push("Plan held. Keep the same structure next week.");
    return { ws, we, days: days.length, s: s2, wk: wk.length, hyd, sleepAvg: sl.length ? sl.reduce((a, b) => a + b.hours, 0) / sl.length : null, cf, carsSold: cars2.length, biz, hours, deadlines, overdueHh: overdueHh.length, fam, dates, adj, food: days.filter((d) => app.actions.foodOn(d).length).length };
  }
  function reportView(r) {
    const S = app.settings;
    const L3 = (k, v) => h("tr", null, h("td", null, k), h("td", { class: "n" }, v));
    return h(
      "div",
      null,
      h(
        "table",
        { class: "t" },
        L3("Days with data", "".concat(r.days, "/7")),
        L3("Planned / completed / excused+moved", "".concat(r.s.total, " / ").concat(r.s.complete, " / ").concat(r.s.excused + r.s.deferred + r.s.na)),
        L3("Execution", r.s.pct == null ? "N/A" : r.s.pct + "%"),
        L3("Workouts", "".concat(r.wk, " / ").concat(S.targets.strengthPerWeek)),
        L3("Hydration target days", "".concat(r.hyd, " / ").concat(r.days)),
        L3("Food logged days", r.food ? "".concat(r.food) : "Not logged"),
        L3("Avg sleep", r.sleepAvg == null ? "Insufficient data" : "".concat(round(r.sleepAvg, 1), " h")),
        L3("Income / spend", r.cf.count ? "".concat(money(r.cf.income), " / ").concat(money(r.cf.netSpend)) : "No data"),
        L3("Cars sold (realised)", r.carsSold),
        L3("Business net (realised)", money(r.biz.net)),
        L3("Hours by activity", Object.entries(r.hours).map(([k, v]) => "".concat(k, " ").concat(round(v, 1))).join(", ") || "\u2014"),
        L3("Upcoming deadlines", r.deadlines.map((a) => "".concat(a.title, " (").concat(a.due, ")")).join("; ") || "None entered"),
        L3("Household overdue", r.overdueHh),
        L3("Family activities logged", r.fam),
        L3("Date night completed", r.dates)
      ),
      h("div", { class: "commander", style: { marginTop: "10px" } }, h("div", { class: "badge" }, "CO"), h("div", null, h("div", { class: "label" }, "Adjustments"), r.adj.map((a) => h("div", { class: "small" }, "\u2022 ", a))))
    );
  }
  function reviews(root) {
    const st = app.store, S = app.settings, today = app.today;
    const ws = app.ui.reviewWeek || weekStart(today);
    const r = weeklyReport(ws);
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("button", { class: "btn sm ghost", onclick: () => {
        app.ui.reviewWeek = addDays(ws, -7);
        app.render();
      } }, "\u25C0"), h("h3", { style: { margin: 0 } }, "Week of ".concat(fmtDateShort(ws))), h("button", { class: "btn sm ghost", disabled: ws >= weekStart(today), onclick: () => {
        app.ui.reviewWeek = addDays(ws, 7);
        app.render();
      } }, "\u25B6")),
      reportView(r),
      h("button", { class: "btn primary block", style: { marginTop: "10px" }, onclick: () => reviewForm("weekly", ws, r) }, st.get("reviews", "weekly:".concat(ws)) ? "Edit weekly review" : "Complete weekly review")
    ));
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Scheduled reviews"),
      S.reviewDates.map((d) => h("div", { class: "item", style: { minHeight: "44px" } }, h("div", { class: "grow" }, d.label, h("div", { class: "tiny muted" }, "".concat(d.date, " \xB7 ").concat(daysBetween(today, d.date) >= 0 ? "in ".concat(daysBetween(today, d.date), " days") : "past", " \xB7 elapsed day ").concat(daysBetween(S.campaignStart, d.date)))), st.get("reviews", "milestone:".concat(d.date)) ? h("span", { class: "pill ok" }, "done") : h("button", { class: "btn sm", onclick: () => reviewForm(d.label.includes("anniversary") || d.label.includes("Final") ? "annual" : "milestone", d.date, null, d.label) }, "Review"))),
      h("div", { class: "row wrap", style: { marginTop: "8px" } }, h("button", { class: "btn sm", onclick: () => reviewForm("monthly", monthKey(today)) }, "Monthly review"), h("button", { class: "btn sm", onclick: () => reviewForm("quarterly", "".concat(today.slice(0, 4), "-Q").concat(Math.floor((+today.slice(5, 7) - 1) / 3) + 1)) }, "Quarterly review"), h("button", { class: "btn sm", onclick: () => reviewForm("annual", today.slice(0, 4)) }, "Annual review"))
    ));
    root.append(collectionView({ coll: "reviews", title: "Review history", search: true, sort: (a, b) => b.createdAt - a.createdAt, fields: [{ key: "win", label: "Win", type: "text" }, { key: "adjustment", label: "Adjustment", type: "text" }, { key: "notes", label: "Notes", type: "textarea" }], row: (x) => ({ title: "".concat(x.type, " \xB7 ").concat(x.periodKey), sub: x.win || x.notes || "" }) }));
  }
  function reviewForm(type, key, report, label) {
    const st = app.store;
    const id = type === "milestone" || type === "annual" && label ? "milestone:".concat(key) : "".concat(type, ":").concat(key);
    const ex = st.get("reviews", id) || {};
    const prompts = { weekly: ["Biggest win", "One adjustment for next week", "Family & relationship commitments next week"], monthly: ["Finances: on track?", "Waist / fitness trend", "Household, projects, relationship"], quarterly: ["Strategic: what to start / stop / continue", "Business & income direction", "Goals to revise"], annual: ["Life review: what changed", "Proudest moments", "Next year's mission"], milestone: ["What is working", "What to change", "Commitments to next milestone"] }[type] || ["Win", "Adjustment", "Notes"];
    formSheet(label || "".concat(type[0].toUpperCase() + type.slice(1), " review \xB7 ").concat(key), [{ key: "win", label: prompts[0], type: "textarea" }, { key: "adjustment", label: prompts[1], type: "textarea" }, { key: "notes", label: prompts[2], type: "textarea" }], ex, async (v) => {
      await st.put("reviews", { ...ex, ...v, id, type: type === "milestone" ? "milestone" : type, periodKey: key, date: app.today, snapshot: report ? { s: report.s, wk: report.wk, hyd: report.hyd } : null });
      await award(st, "review:".concat(id), "review", { date: app.today, label: "".concat(type, " review") });
      if (type === "weekly") {
        const occ = st.get("occurrences", "blk:".concat(app.today, ":e_review"));
        if (occ && occ.status !== "complete") await app.actions.setStatus(occ.id, "complete");
      }
      await app.actions.checkAchievements();
    });
  }
  function logs(root) {
    const st = app.store;
    root.append(h("p", { class: "small muted" }, "Every logged session is editable here. XP comes from completed actions and is not changed by editing a log."));
    root.append(collectionView({
      coll: "sessions",
      title: "Work, study & mission sessions",
      csvName: "sessions",
      defaults: () => ({ date: app.today, category: "personal", minutes: 30 }),
      sort: (a, b) => a.date < b.date ? 1 : -1,
      fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "category", label: "Category", type: "select", options: [["study", "Study"], ["cars", "Cars"], ["spe3dy", app.settings.labels.business], ["personal", "Personal"], ["gaming", "Gaming"], ["recovery", "Recovery"]] }, { key: "minutes", label: "Minutes", type: "number" }, { key: "outcome", label: "Outcome", type: "text" }, { key: "completed", label: "Outcome achieved", type: "toggle" }, { key: "nextStep", label: "Next step", type: "text" }],
      row: (s2) => ({ title: s2.outcome || s2.category, sub: "".concat(s2.date, " \xB7 ").concat(s2.category).concat(s2.endTs || s2.minutes ? "" : " \xB7 running"), right: "".concat(s2.minutes || 0, " min") })
    }));
  }
  function rewards(root) {
    root.append(h("p", { class: "small muted" }, "Optional, affordable rewards you define. No real-money penalties or forced stakes."));
    root.append(collectionView({ coll: "rewards", title: "Personal rewards", search: false, fields: [{ key: "title", label: "Reward", type: "text", required: true }, { key: "criteria", label: "Earned when\u2026", type: "text" }, { key: "costCents", label: "Approx. cost (optional)", type: "money" }, { key: "claimed", label: "Claimed", type: "toggle" }, { key: "claimedDate", label: "Claimed on", type: "date" }], row: (r) => ({ title: "".concat(r.claimed ? "\u2705 " : "\u{1F381} ").concat(r.title), sub: r.criteria || "", right: money(r.costCents, { unknown: "" }) }) }));
  }

  // js/core/ics.js
  var BYDAY = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
  var esc2 = (s2) => String(s2).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  var dt = (date, hhmm) => "".concat(date.replace(/-/g, ""), "T").concat(hhmm.replace(":", ""), "00");
  var VTZ_ADELAIDE = [
    "BEGIN:VTIMEZONE",
    "TZID:Australia/Adelaide",
    "BEGIN:STANDARD",
    "DTSTART:19700405T030000",
    "RRULE:FREQ=YEARLY;BYMONTH=4;BYDAY=1SU",
    "TZOFFSETFROM:+1030",
    "TZOFFSETTO:+0930",
    "TZNAME:ACST",
    "END:STANDARD",
    "BEGIN:DAYLIGHT",
    "DTSTART:19701004T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=1SU",
    "TZOFFSETFROM:+0930",
    "TZOFFSETTO:+1030",
    "TZNAME:ACDT",
    "END:DAYLIGHT",
    "END:VTIMEZONE"
  ];
  function isKeyMoment(b) {
    return !!(b.fixed || b.protected || b.workout || b.mission || b.essential && b.id === "m_wake" || ["e_prep", "e_review", "m_biz", "m_cardio"].includes(b.id) || b.meal);
  }
  function buildIcs(settings, opts = {}) {
    var _a, _b;
    const { mode = "key", alertMin = 0, neutral = false, startDate, calName = "".concat(settings.campaignName, " schedule") } = opts;
    const tz = settings.tz || "Australia/Adelaide";
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PROJECT 2027//Command Centre//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:".concat(esc2(calName)), "X-WR-TIMEZONE:".concat(tz)];
    if (tz === "Australia/Adelaide") lines.push(...VTZ_ADELAIDE);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const date = addDays(startDate, (i - weekday(startDate) + 7) % 7);
      const dk = DAY_KEYS[weekday(date)];
      const plan = buildDay(date, settings, { selection: { category: (_b = (_a = settings.evening[dk]) == null ? void 0 : _a.priorities) == null ? void 0 : _b[0] } });
      for (const b of plan.blocks) {
        if (mode === "key" && !isKeyMoment(b)) continue;
        const title = neutral ? b.mission ? "Evening session" : b.cat === "family" ? "Family time" : "Next block" : b.mission && !b.protected ? "Evening mission \u2014 open app for tonight's pick" : b.title;
        const end = b.durMin > 0 ? b.end : b.start;
        lines.push(
          "BEGIN:VEVENT",
          "UID:p2027-".concat(dk, "-").concat(b.id, "@project2027"),
          "DTSTAMP:".concat(stamp),
          "DTSTART;TZID=".concat(tz, ":").concat(dt(date, b.start)),
          "DTEND;TZID=".concat(tz, ":").concat(dt(date, b.durMin > 0 ? end : b.start)),
          "RRULE:FREQ=WEEKLY;BYDAY=".concat(BYDAY[weekday(date)]),
          "SUMMARY:".concat(esc2(title)),
          "DESCRIPTION:".concat(esc2(b.mission ? "Open PROJECT 2027 to see tonight's selected mission and why." : "PROJECT 2027")),
          "TRANSP:TRANSPARENT",
          "BEGIN:VALARM",
          "ACTION:DISPLAY",
          "DESCRIPTION:".concat(esc2(title)),
          "TRIGGER:-PT".concat(Math.max(0, alertMin), "M"),
          "END:VALARM",
          "END:VEVENT"
        );
        count++;
      }
    }
    lines.push("END:VCALENDAR");
    return { text: lines.join("\r\n") + "\r\n", count };
  }

  // js/ui/views/settings.js
  var TABS5 = [["profile", "Profile"], ["schedule", "Schedule"], ["evening", "Evening"], ["health", "Health"], ["training", "Training"], ["commander", "Commander"], ["xp", "XP"], ["household", "Planning"], ["appearance", "Display"], ["data", "Data"], ["about", "About"]];
  function settingsView(root) {
    var _a, _b;
    const tab = app.route.parts[0] || "profile";
    root.append(h("div", { class: "subnav" }, seg(TABS5, tab, (t) => app.go("settings/" + t), { label: "Settings sections" })));
    (_b = (_a = { profile, schedule, evening, health, training: training2, commander, xp, household: household2, appearance, data, about })[tab]) == null ? void 0 : _b.call(_a, root);
  }
  var save = (patch) => app.store.saveSettings(patch).then(() => toast("Saved"));
  function formCard(title, fields, values, onSave, note) {
    const f = formEl(fields, values);
    const err = h("div", { class: "badc small" });
    return h("div", { class: "card" }, h("h3", null, title), note ? h("p", { class: "small muted" }, note) : null, f, err, h("button", { class: "btn primary", onclick: async () => {
      const { values: v, errors } = readForm(f, fields);
      if (errors.length) {
        err.textContent = errors.join(" \xB7 ");
        return;
      }
      await onSave(v);
    } }, "Save"));
  }
  function profile(root) {
    const S = app.settings, P2 = S.profile;
    root.append(formCard("Owner profile", [
      { key: "ownerName", label: "Name", type: "text" },
      { key: "ageAtStart", label: "Age at campaign start", type: "number" },
      { key: "heightCm", label: "Height (cm)", type: "number" },
      { key: "startWeightKg", label: "Starting weight (kg, owner-reported)", type: "number", step: "0.1" },
      { key: "sex", label: "Sex (for optional resting-energy estimate)", type: "select", options: [["male", "Male"], ["female", "Female"]] },
      { key: "waistCm", label: "Starting waist (cm)", type: "number" },
      { key: "targetWeightKg", label: "Final target weight (optional, unset by default)", type: "number" },
      { key: "fitnessGoal", label: "Fitness goal", type: "textarea" },
      { key: "trainingBackground", label: "Training background", type: "text" },
      { key: "partnerName", label: "Partner name (optional)", type: "text" }
    ], { ownerName: S.ownerName, ...P2 }, async (v) => {
      const { ownerName, ...p } = v;
      await app.store.saveSettings((s2) => {
        s2.ownerName = ownerName;
        Object.assign(s2.profile, p);
        return s2;
      });
      toast("Saved");
    }, "Ages are baseline information, not birthdates. Unknowns stay unset."));
    root.append(formCard(
      "Campaign",
      [{ key: "campaignName", label: "Campaign name", type: "text" }, { key: "campaignStart", label: "Campaign start (Day 1) \u2014 earlier days are training days", type: "date", required: true }, { key: "tagline", label: "Tagline", type: "text" }, { key: "taglineClean", label: "Tagline (clean version)", type: "text" }, { key: "business", label: "Business name", type: "text" }, { key: "printers", label: "Printer names (comma separated)", type: "text" }, { key: "degreeComplete", label: "Degree completed (Scholar)", type: "toggle" }, { key: "faithEnabled", label: "Show optional faith / reflection prompts", type: "toggle" }, { key: "faithLabel", label: "Label (e.g. prayer, reflection, journaling)", type: "text" }],
      { ...S, business: S.labels.business, printers: (S.labels.printers || []).join(", "), faithEnabled: S.faith.enabled, faithLabel: S.faith.label },
      async (v) => {
        await app.store.saveSettings((s2) => {
          Object.assign(s2, { campaignName: v.campaignName, campaignStart: v.campaignStart, tagline: v.tagline, taglineClean: v.taglineClean, degreeComplete: v.degreeComplete });
          s2.labels.business = v.business || "Business";
          s2.labels.printers = (v.printers || "").split(",").map((x) => x.trim()).filter(Boolean);
          s2.faith = { enabled: v.faithEnabled, label: v.faithLabel || "reflection" };
          return s2;
        });
        await app.actions.checkAchievements();
        toast("Saved");
      }
    ));
  }
  function schedule(root) {
    const S = app.settings;
    const tplKeys = Object.keys(S.templates);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Weekly pattern"),
      h("p", { class: "small muted" }, "Which daytime template each weekday uses. Childcare closures/holidays switch a single day to Home automatically."),
      DAY_KEYS.map((dk, i) => h("div", { class: "row", style: { marginBottom: "6px" } }, h("span", { style: { width: "90px" } }, WEEKDAY_NAMES[i]), h("select", { onchange: (e) => save({ week: { [dk]: e.target.value } }) }, tplKeys.filter((k) => k !== "morning").map((k) => h("option", { value: k, selected: S.week[dk] === k }, S.templates[k].name))))),
      h(
        "div",
        { class: "grid g2", style: { marginTop: "8px" } },
        h("label", { class: "field" }, h("span", null, "Owner wake"), h("input", { type: "time", value: S.sleep.wake, onchange: (e) => save({ sleep: { wake: e.target.value } }) })),
        h("label", { class: "field" }, h("span", null, "Owner lights out"), h("input", { type: "time", value: S.sleep.bed, onchange: (e) => save({ sleep: { bed: e.target.value } }) })),
        h("label", { class: "field" }, h("span", null, "Children wake"), h("input", { type: "time", value: S.childrenWake, onchange: (e) => save({ childrenWake: e.target.value }) })),
        h("label", { class: "field" }, h("span", null, "Children bed (evening starts)"), h("input", { type: "time", value: S.childrenBed, onchange: (e) => save({ childrenBed: e.target.value }) }))
      )
    ));
    const sel = app.ui.tplSel || "morning";
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row between" }, h("h3", null, "Edit template"), h("button", { class: "btn sm", onclick: () => formSheet("New template", [{ key: "key", label: "Key (no spaces)", type: "text", required: true }, { key: "name", label: "Name", type: "text", required: true }, { key: "copy", label: "Copy blocks from", type: "select", options: tplKeys }], {}, async (v) => {
        const k = v.key.replace(/\W/g, "");
        await app.store.saveSettings((s2) => {
          s2.templates[k] = { name: v.name, bufferKey: "home", blocks: structuredClone(s2.templates[v.copy || "home"].blocks).map((b) => ({ ...b, id: k + "_" + b.id })) };
          return s2;
        });
        app.ui.tplSel = k;
      }) }, "+ Template")),
      seg(tplKeys.map((k) => [k, S.templates[k].name]), sel, (v) => {
        app.ui.tplSel = v;
        app.render();
      }),
      templateEditor(sel)
    ));
    root.append(h("div", { class: "card" }, h("h3", null, "Cardio / mobility (05:30 block)"), DAY_KEYS.map((dk, i) => {
      const c = S.cardio[dk];
      return h("div", { class: "row", style: { marginBottom: "6px" } }, h("span", { style: { width: "50px" } }, WEEKDAY_NAMES[i].slice(0, 3)), h("input", { type: "text", value: c.type, "aria-label": "".concat(dk, " cardio type"), onchange: (e) => save({ cardio: { [dk]: { type: e.target.value } } }) }), h("input", { type: "number", value: c.min, style: { width: "80px" }, "aria-label": "".concat(dk, " minutes"), onchange: (e) => save({ cardio: { [dk]: { min: Number(e.target.value) } } }) }), h("label", { class: "row tiny" }, h("input", { type: "checkbox", checked: c.moderate, onchange: (e) => save({ cardio: { [dk]: { moderate: e.target.checked } } }) }), "mod"));
    })));
    root.append(h("div", { class: "card" }, h("h3", null, "Learning themes by weekday"), S.themes.map((t, i) => h("div", { class: "row", style: { marginBottom: "6px" } }, h("span", { style: { width: "50px" } }, WEEKDAY_NAMES[i].slice(0, 3)), h("input", { type: "text", value: t, onchange: (e) => app.store.saveSettings((s2) => {
      s2.themes[i] = e.target.value;
      return s2;
    }) })))));
  }
  function templateEditor(key) {
    const S = app.settings;
    const blocks = structuredClone(S.templates[key].blocks);
    const wrap = h("div", { style: { marginTop: "10px" } });
    const draw = () => {
      wrap.replaceChildren(
        h("label", { class: "field" }, h("span", null, "Template name"), h("input", { type: "text", value: S.templates[key].name, onchange: (e) => app.store.saveSettings((s2) => {
          s2.templates[key].name = e.target.value;
          return s2;
        }) })),
        ...blocks.map((b, i) => h(
          "div",
          { class: "card flat", style: { padding: "10px" } },
          h(
            "div",
            { class: "row" },
            h("input", { type: "time", value: b.start, "aria-label": "Start", style: { width: "110px" }, oninput: (e) => {
              b.start = e.target.value;
            } }),
            h("input", { type: "time", value: b.end, "aria-label": "End", style: { width: "110px" }, oninput: (e) => {
              b.end = e.target.value;
            } }),
            h("select", { "aria-label": "Category", onchange: (e) => {
              b.cat = e.target.value;
            } }, Object.entries(CATEGORIES).map(([k, v]) => h("option", { value: k, selected: b.cat === k }, v.label)))
          ),
          h("input", { type: "text", value: b.title, "aria-label": "Title", style: { marginTop: "6px" }, oninput: (e) => {
            b.title = e.target.value;
          } }),
          h(
            "div",
            { class: "row wrap tiny", style: { marginTop: "6px" } },
            h("label", { class: "row" }, h("input", { type: "number", value: b.play || "", placeholder: "play min", style: { width: "90px", minHeight: "34px" }, oninput: (e) => {
              b.play = Number(e.target.value) || 0;
              b.supervised = b.play > 0 || b.supervised;
            } }), "indep. play"),
            h("label", { class: "row" }, h("input", { type: "checkbox", checked: !!b.buffer, onchange: (e) => {
              b.buffer = e.target.checked;
            } }), "buffer"),
            h("label", { class: "row" }, h("input", { type: "checkbox", checked: !!b.fixed, onchange: (e) => {
              b.fixed = e.target.checked;
            } }), "fixed"),
            h("label", { class: "row" }, h("input", { type: "checkbox", checked: !!b.essential, onchange: (e) => {
              b.essential = e.target.checked;
            } }), "essential"),
            h("select", { "aria-label": "XP rule", style: { width: "auto", minHeight: "34px" }, onchange: (e) => {
              b.xp = e.target.value || null;
            } }, h("option", { value: "" }, "no XP"), Object.entries(S.xpRules).map(([k, r]) => h("option", { value: k, selected: b.xp === k }, "".concat(r.label, " ").concat(r.xp)))),
            h("button", { class: "btn sm ghost", onclick: () => {
              blocks.splice(i, 1);
              draw();
            } }, "Remove")
          )
        )),
        h(
          "div",
          { class: "row wrap" },
          h("button", { class: "btn sm", onclick: () => {
            const last = blocks[blocks.length - 1];
            blocks.push({ id: key + "_" + Date.now().toString(36), start: (last == null ? void 0 : last.end) || "09:00", end: (last == null ? void 0 : last.end) || "09:30", title: "New block", cat: "personal" });
            draw();
          } }, "+ Block"),
          h("button", { class: "btn primary", onclick: async () => {
            const bad = blocks.find((b) => toMin(b.end) < toMin(b.start));
            if (bad) return toast('"'.concat(bad.title, '" ends before it starts'));
            blocks.sort((a, b) => toMin(a.start) - toMin(b.start));
            await app.store.saveSettings((s2) => {
              s2.templates[key].blocks = blocks;
              return s2;
            });
            toast("Template saved. Applies to today (unstarted blocks) and future days; completed history is unchanged.");
          } }, "Save template")
        )
      );
    };
    draw();
    return wrap;
  }
  function evening(root) {
    const S = app.settings;
    const strengthOpts = [["", "Rest"], ...Object.entries(S.workoutTemplates).map(([k, w]) => [k, w.name])];
    const prioOpts = [["", "\u2014"], ...Object.keys(MISSION_TYPES).filter((k) => !["recovery", "prep"].includes(k)).map((k) => [k, labelFor(k, S)])];
    const cap = eveningCapacity(S);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Evening routine & three-choice priorities"),
      h("p", { class: "small muted" }, "Capacity: ".concat(cap.total / 60, " h/week (Sun excluded), of which ").concat(cap.gaming / 60, " h protected gaming \u2192 ").concat((cap.work / 60).toFixed(1), " h work.")),
      DAY_KEYS.map((dk, i) => {
        var _a;
        const ev = S.evening[dk];
        return h(
          "div",
          { class: "card flat", style: { padding: "10px" } },
          h("div", { class: "row between" }, h("b", null, WEEKDAY_NAMES[i]), (((_a = S.training) == null ? void 0 : _a.rotation) || []).length ? h("span", { class: "tiny muted" }, "Workout: next in rotation") : h("select", { style: { width: "150px" }, "aria-label": "".concat(dk, " strength"), onchange: (e) => app.store.saveSettings((s2) => {
            s2.evening[dk].strength = e.target.value || null;
            return s2;
          }) }, strengthOpts.map(([v, l]) => h("option", { value: v, selected: (ev.strength || "") === v }, l)))),
          h("div", { class: "grid g3", style: { marginTop: "6px" } }, [0, 1, 2].map((p) => h("select", { "aria-label": "".concat(dk, " priority ").concat(p + 1), onchange: (e) => app.store.saveSettings((s2) => {
            const arr = [...s2.evening[dk].priorities || []];
            arr[p] = e.target.value;
            s2.evening[dk].priorities = arr.filter(Boolean);
            return s2;
          }) }, prioOpts.map(([v, l]) => h("option", { value: v, selected: (ev.priorities[p] || "") === v }, "P".concat(p + 1, ": ").concat(l))))))
        );
      }),
      h("p", { class: "tiny dim" }, "Engine picks the first eligible item and shows why. Unknown modules prompt for availability rather than being treated as empty. Protected time is never silently replaced.")
    ));
    root.append(h("div", { class: "card" }, h("h3", null, "Module availability"), ["study", "cars", "spe3dy"].map((k) => h("div", { class: "row between", style: { marginBottom: "8px" } }, h("span", null, labelFor(k, S)), seg([["available", "Available"], ["unavailable", "Unavailable"], ["unknown", "Unknown"]], S.availability[k], (v) => save({ availability: { [k]: v } }))))));
  }
  function health(root) {
    const S = app.settings, T = S.targets;
    root.append(formCard("Daily targets (trial estimates \u2014 adjust any time)", [
      { key: "kcal", label: "Energy kcal", type: "number" },
      { key: "protein", label: "Protein g", type: "number" },
      { key: "carbs", label: "Carbohydrate g", type: "number" },
      { key: "fat", label: "Fat g", type: "number" },
      { key: "fibre", label: "Fibre g", type: "number" },
      { key: "fruit", label: "Fruit serves", type: "number" },
      { key: "veg", label: "Vegetable serves", type: "number" },
      { key: "fluidMl", label: "Fluids mL", type: "number" },
      { key: "steps", label: "Steps", type: "number" },
      { key: "strengthPerWeek", label: "Strength sessions / week", type: "number" },
      { key: "cardioMinPerWeek", label: "Moderate cardio min / week", type: "number" },
      { key: "fastHours", label: "Fast hours (if comfortable)", type: "number" }
    ], T, (v) => save({ targets: v }), "Not a medical prescription. Macros 170/247/70 \u2248 2,298 kcal \u2014 rounding is not penalised."));
    root.append(formCard("Fasting & meals", [{ key: "enabled", label: "Fasting module enabled", type: "toggle" }, { key: "plannedStart", label: "Planned fast start", type: "time" }, { key: "plannedEnd", label: "Planned first meal", type: "time" }, { key: "fridayFirstMeal", label: "Friday first meal", type: "time" }], S.fasting, async (v) => {
      await app.store.saveSettings((s2) => {
        s2.fasting = { ...s2.fasting, ...v };
        s2.modules.fasting = v.enabled;
        return s2;
      });
      toast("Saved");
    }));
    const meals = structuredClone(S.meals);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Meal protein plan"),
      meals.map((m, i) => h("div", { class: "row", style: { marginBottom: "6px" } }, h("input", { type: "time", value: m.time, style: { width: "110px" }, oninput: (e) => {
        m.time = e.target.value;
      } }), h("input", { type: "text", value: m.label, oninput: (e) => {
        m.label = e.target.value;
      } }), h("input", { type: "number", value: m.protein, style: { width: "80px" }, "aria-label": "protein g", oninput: (e) => {
        m.protein = Number(e.target.value);
      } }))),
      h("button", { class: "btn primary", onclick: () => save({ meals }) }, "Save"),
      h("p", { class: "tiny dim" }, "On rest days the post-workout shake protein is redistributed across meals.")
    ));
    const ms = S.hydrationMilestones.map(([t, ml]) => "".concat(t, " ").concat(ml)).join("\n");
    const ta = h("textarea", null, ms);
    root.append(h("div", { class: "card" }, h("h3", null, "Hydration cues"), h("p", { class: "small muted" }, "One per line: HH:MM cumulative-mL. Cues are flexible, not quotas."), ta, h("button", { class: "btn primary", style: { marginTop: "8px" }, onclick: () => {
      const arr = ta.value.split("\n").map((l) => l.trim().split(/\s+/)).filter((p) => p.length === 2 && /^\d\d:\d\d$/.test(p[0])).map(([t, ml]) => [t, Number(ml)]);
      app.store.saveSettings((s2) => {
        s2.hydrationMilestones = arr;
        return s2;
      }).then(() => toast("Saved"));
    } }, "Save")));
    root.append(h("div", { class: "card" }, h("h3", null, "Modules"), [["nutrition", "Nutrition logging"], ["body", "Body metrics"], ["bmi", "Show BMI / resting-energy estimates"], ["photos", "Photos"], ["alcohol", "Alcohol tracking (only if you choose)"]].map(([k, l]) => h("label", { class: "togrow" }, h("span", null, l), h("input", { type: "checkbox", class: "tog", checked: !!S.modules[k], onchange: (e) => save({ modules: { [k]: e.target.checked } }) })))));
    root.append(formCard("Sleep target", [{ key: "targetMinH", label: "Minimum hours", type: "number" }, { key: "targetMaxH", label: "Maximum hours", type: "number" }, { key: "idealH", label: "Ideal hours", type: "number" }], S.sleep, (v) => save({ sleep: v })));
  }
  function training2(root) {
    const S = app.settings;
    const key = app.ui.woSel || Object.keys(S.workoutTemplates)[0];
    const w = structuredClone(S.workoutTemplates[key]);
    const body2 = h("div");
    const draw = () => body2.replaceChildren(
      ...w.exercises.map((e, i) => h(
        "div",
        { class: "card flat", style: { padding: "10px" } },
        h("input", { type: "text", value: e.name, "aria-label": "Exercise", oninput: (ev) => {
          e.name = ev.target.value;
        } }),
        h(
          "div",
          { class: "grid g4", style: { marginTop: "6px" } },
          ...[["sets", "Sets"], ["repMin", "Min reps"], ["repMax", "Max reps"], ["rest", "Rest s"]].map(([k, l]) => {
            var _a;
            return h("label", { class: "tiny muted" }, l, h("input", { type: "number", value: (_a = e[k]) != null ? _a : "", placeholder: k === "repMin" || k === "repMax" ? "fail" : "", oninput: (ev) => {
              e[k] = ev.target.value === "" ? null : Number(ev.target.value);
              if (k === "repMin" || k === "repMax") e.toFailure = e.repMin == null;
            } }));
          })
        ),
        h("div", { class: "grid g2", style: { marginTop: "6px" } }, h("input", { type: "text", value: e.alt || "", placeholder: "Substitution", oninput: (ev) => {
          e.alt = ev.target.value;
        } }), h("input", { type: "text", value: e.requires || "", placeholder: "Requires equipment (name)", oninput: (ev) => {
          e.requires = ev.target.value || null;
        } })),
        h("div", { class: "row", style: { marginTop: "6px" } }, h("select", { style: { width: "120px" }, onchange: (ev) => {
          e.unit = ev.target.value;
        } }, ["reps", "sec"].map((u) => h("option", { selected: e.unit === u }, u))), h("label", { class: "row tiny" }, h("input", { type: "checkbox", checked: e.each, onchange: (ev) => {
          e.each = ev.target.checked;
        } }), "each side"), h("span", { class: "grow" }), h("button", { class: "btn sm ghost", onclick: () => {
          w.exercises.splice(i, 1);
          draw();
        } }, "Remove"))
      )),
      h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => {
        w.exercises.push({ id: "ex" + Date.now().toString(36), name: "New exercise", sets: 2, repMin: null, repMax: null, toFailure: true, unit: "reps", rest: 45 });
        draw();
      } }, "+ Exercise"), h("button", { class: "btn primary", onclick: () => app.store.saveSettings((s2) => {
        s2.workoutTemplates[key] = w;
        return s2;
      }).then(() => toast("Routine saved")) }, "Save routine"))
    );
    draw();
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Training routines"),
      seg(Object.entries(S.workoutTemplates).map(([k, x]) => [k, x.name]), key, (v) => {
        app.ui.woSel = v;
        app.render();
      }),
      h("label", { class: "field", style: { marginTop: "10px" } }, h("span", null, "Routine name"), h("input", { type: "text", value: w.name, oninput: (e) => {
        w.name = e.target.value;
      } })),
      body2,
      h("p", { class: "tiny dim" }, 'Leave Min/Max reps empty for "to failure". If an exercise "requires" equipment marked unavailable in Equipment, its substitution is used automatically.')
    ));
    rotationCard(root);
  }
  function rotationCard(root) {
    var _a, _b;
    const S = app.settings;
    const rot = (((_a = S.training) == null ? void 0 : _a.rotation) || []).filter((k) => S.workoutTemplates[k]);
    const saveRot = (r) => app.store.saveSettings((s2) => {
      s2.training = { ...s2.training || {}, rotation: r };
      return s2;
    });
    const others = Object.entries(S.workoutTemplates).filter(([k]) => !rot.includes(k));
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Workout rotation"),
      h("p", { class: "small muted" }, "One workout a day, in this order, then back to the top. A missed day never skips one; it waits for you. With 4 in the rotation each muscle group gets 3 days off."),
      rot.length ? h("div", { class: "list" }, rot.map((k, i) => h(
        "div",
        { class: "item", style: { minHeight: "44px" } },
        h("span", { class: "mono" }, "".concat(i + 1, ".")),
        h("div", { class: "grow" }, S.workoutTemplates[k].name),
        h("button", { class: "btn sm ghost", disabled: i === 0, "aria-label": "Move up", onclick: () => {
          const r = [...rot];
          [r[i - 1], r[i]] = [r[i], r[i - 1]];
          saveRot(r);
        } }, "\u2191"),
        h("button", { class: "btn sm ghost", disabled: i === rot.length - 1, "aria-label": "Move down", onclick: () => {
          const r = [...rot];
          [r[i + 1], r[i]] = [r[i], r[i + 1]];
          saveRot(r);
        } }, "\u2193"),
        h("button", { class: "btn sm ghost", "aria-label": "Remove from rotation", onclick: () => saveRot(rot.filter((x) => x !== k)) }, "\u2715")
      ))) : h("p", { class: "small" }, "Rotation is off: workouts follow the per-day choice in Settings \u2192 Evening."),
      others.length ? h("div", { class: "row wrap", style: { marginTop: "8px" } }, others.map(([k, w]) => h("button", { class: "btn sm", onclick: () => saveRot([...rot, k]) }, "+ ".concat(w.name)))) : null,
      h(
        "div",
        { class: "row wrap", style: { marginTop: "8px" } },
        h("label", { class: "tiny muted" }, "Minutes per workout ", h("input", { type: "number", min: 5, max: 60, style: { width: "80px" }, value: ((_b = S.training) == null ? void 0 : _b.minutes) || 15, onchange: (e) => app.store.saveSettings((s2) => {
          s2.training = { ...s2.training || {}, minutes: Math.max(5, Number(e.target.value) || 15) };
          return s2;
        }) })),
        h("button", { class: "btn sm", onclick: () => app.store.saveSettings((s2) => {
          const k = "w" + Date.now().toString(36);
          s2.workoutTemplates[k] = { name: "New routine", simple: true, exercises: [] };
          app.ui.woSel = k;
          return s2;
        }) }, "+ New routine")
      )
    ));
  }
  function commander(root) {
    var _a, _b;
    const S = app.settings, C = S.commander;
    const voices = ((_b = (_a = globalThis.speechSynthesis) == null ? void 0 : _a.getVoices) == null ? void 0 : _b.call(_a)) || [];
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "The Commander"),
      h("div", { class: "label" }, "Mode"),
      seg([["off", "Off"], ["standard", "Standard"], ["military", "Military"]], C.mode, (v) => save({ commander: { mode: v } })),
      h("label", { class: "togrow" }, h("span", null, "Profanity"), h("input", { type: "checkbox", class: "tog", checked: C.profanity, onchange: (e) => save({ commander: { profanity: e.target.checked } }) })),
      h("label", { class: "togrow" }, h("span", null, "Sound effects"), h("input", { type: "checkbox", class: "tog", checked: C.sound, onchange: (e) => save({ commander: { sound: e.target.checked } }) })),
      h("label", { class: "togrow" }, h("span", null, "Speak messages (device voices)"), h("input", { type: "checkbox", class: "tog", checked: C.speech, onchange: (e) => save({ commander: { speech: e.target.checked } }) })),
      h("label", { class: "field" }, h("span", null, "Voice"), h("select", { onchange: (e) => save({ commander: { voiceURI: e.target.value } }) }, h("option", { value: "" }, "Default"), voices.map((v) => h("option", { value: v.voiceURI, selected: v.voiceURI === C.voiceURI }, "".concat(v.name, " (").concat(v.lang, ")"))))),
      h("label", { class: "field" }, h("span", null, "Speech rate ".concat(C.rate)), h("input", { type: "range", min: 0.6, max: 1.6, step: 0.1, value: C.rate, onchange: (e) => save({ commander: { rate: Number(e.target.value) } }) })),
      h("button", { class: "btn", onclick: () => {
        const m = message("procrastinating", app.settings.commander, String(Date.now()));
        toast(m || "Commander is off");
        speak(m, { ...app.settings.commander, speech: true });
      } }, "\u25B6 Test message"),
      h("p", { class: "tiny dim" }, "Deterministic offline templates \u2014 not AI. Safety rules always override intensity: never pushes through pain, illness, compulsive fasting, excess water, withdrawal or punishing caregiving. Never insults identity or humiliates.")
    ));
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Notifications"),
      h("p", { class: "small muted" }, "In-app timers and reminders run while the app is open and are recomputed from timestamps when you return. OS notifications need permission; on iPhone they require the app to be installed to the Home Screen (iOS 16.4+). iOS suspends closed apps, so background alarms are NOT guaranteed \u2014 use the Clock app for anything critical."),
      h("label", { class: "togrow" }, h("span", null, "Enable notifications"), h("input", { type: "checkbox", class: "tog", checked: S.notifications.enabled, onchange: async (e) => {
        if (e.target.checked && "Notification" in window) {
          const p = await Notification.requestPermission();
          if (p !== "granted") {
            toast("Permission not granted");
            e.target.checked = false;
            return;
          }
        } else if (e.target.checked) {
          toast("Notifications not supported in this browser");
          e.target.checked = false;
          return;
        }
        save({ notifications: { enabled: e.target.checked } });
      } })),
      h("label", { class: "togrow" }, h("span", null, "Neutral lock-screen wording (no profanity)"), h("input", { type: "checkbox", class: "tog", checked: S.notifications.neutral, onchange: (e) => save({ notifications: { neutral: e.target.checked } }) })),
      h("label", { class: "togrow" }, h("span", null, "Block start reminders"), h("input", { type: "checkbox", class: "tog", checked: S.notifications.blockStart, onchange: (e) => save({ notifications: { blockStart: e.target.checked } }) })),
      h("label", { class: "togrow" }, h("span", null, "Hydration cues"), h("input", { type: "checkbox", class: "tog", checked: S.notifications.hydration, onchange: (e) => save({ notifications: { hydration: e.target.checked } }) })),
      h("div", { class: "small muted" }, "Permission: ".concat("Notification" in window ? Notification.permission : "unsupported"))
    ));
    root.append(icsCard());
  }
  function icsCard() {
    const S = app.settings;
    const mode = h("select", null, h("option", { value: "key" }, "Key moments (wake, cardio, drop-off/pickup, meals, training, evening mission, wind-down)"), h("option", { value: "all" }, "Every block"));
    const alert = h("select", null, [0, 5, 10, 15].map((m) => h("option", { value: m }, m ? "".concat(m, " min before") : "At start time")));
    const neutral = h("input", { type: "checkbox", class: "tog", checked: S.notifications.neutral });
    return h(
      "div",
      { class: "card hero" },
      h("h3", null, "Reliable alerts: add your plan to iPhone Calendar"),
      h("p", { class: "small muted" }, "iOS Calendar alerts fire even when this app is closed. This creates weekly repeating events for your current plan. Nothing is uploaded \u2014 the file is made on this device."),
      h("label", { class: "field" }, h("span", null, "Which blocks"), mode),
      h("label", { class: "field" }, h("span", null, "Alert"), alert),
      h("label", { class: "togrow" }, h("span", null, "Neutral titles (for lock screen)"), neutral),
      h("button", { class: "btn primary block", onclick: () => {
        const start = app.today > S.campaignStart ? app.today : S.campaignStart;
        const { text, count } = buildIcs(S, { mode: mode.value, alertMin: Number(alert.value), neutral: neutral.checked, startDate: start });
        download("project2027-schedule-".concat(start, ".ics"), text, "text/calendar");
        toast("".concat(count, ' weekly events exported. Open the file and choose "Add All".'), { ms: 6e3 });
      } }, "\u{1F4C5} Export to Calendar (.ics)"),
      h("p", { class: "tiny dim" }, 'Tip: create a calendar called "P2027" first and add the events to it, so you can delete and re-import cleanly after changing your schedule. Calendar events don\'t update by themselves when you edit the plan.')
    );
  }
  function coreGoalsCard(root) {
    const S = app.settings;
    const goals2 = S.coreGoals || [];
    const byKey = new Map(goals2.map((g) => [g.key, g]));
    const set = (key, enabled) => app.store.saveSettings((s2) => {
      const list = Object.keys(CORE_GOALS).map((k) => {
        var _a;
        return { ...byKey.get(k) || { key: k }, key: k, enabled: k === key ? enabled : ((_a = byKey.get(k)) == null ? void 0 : _a.enabled) !== false && byKey.has(k) };
      });
      s2.coreGoals = list;
      return s2;
    });
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "What counts toward 100%"),
      h("p", { class: "small muted" }, "Finish these and the day is 100%. Everything else you tick is bonus XP and never lowers your score."),
      Object.entries(CORE_GOALS).map(([k, label]) => h("label", { class: "togrow" }, h("span", null, label), h("input", { type: "checkbox", class: "tog", checked: byKey.has(k) && byKey.get(k).enabled !== false, onchange: (e) => set(k, e.target.checked) })))
    ));
  }
  function xp(root) {
    const S = app.settings;
    coreGoalsCard(root);
    const rules = structuredClone(S.xpRules);
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "XP values"),
      h("p", { class: "small muted" }, "Edits apply to future awards; existing ledger entries are not re-awarded retroactively."),
      h("div", { class: "tablewrap" }, h(
        "table",
        { class: "t" },
        h("tr", null, h("th", null, "Action"), h("th", null, "Attribute"), h("th", { class: "n" }, "XP")),
        Object.entries(rules).map(([k, r]) => h("tr", null, h("td", null, r.label), h("td", null, h("select", { style: { minHeight: "36px" }, onchange: (e) => {
          r.attr = e.target.value;
        } }, ["strength", "health", "wealth", "knowledge", "discipline", "fatherhood", "relationship", "environment"].map((a) => h("option", { selected: r.attr === a }, a)))), h("td", { class: "n" }, h("input", { type: "number", value: r.xp, style: { width: "80px", minHeight: "36px" }, oninput: (e) => {
          r.xp = Number(e.target.value) || 0;
        } }))))
      )),
      h("label", { class: "togrow" }, h("span", null, "Count training-day XP (before Day 1) toward rank & trophies"), h("input", { type: "checkbox", class: "tog", checked: !!S.countTrainingXp, onchange: (e) => save({ countTrainingXp: e.target.checked }) })),
      h("label", { class: "field", style: { marginTop: "10px" } }, h("span", null, "XP per level"), h("input", { type: "number", id: "lvxp", value: S.levelXp })),
      h("button", { class: "btn primary", onclick: () => app.store.saveSettings((s2) => {
        s2.xpRules = rules;
        s2.levelXp = Math.max(100, Number(document.getElementById("lvxp").value) || 1e3);
        return s2;
      }).then(() => toast("Saved")) }, "Save")
    ));
  }
  function household2(root) {
    const S = app.settings;
    root.append(formCard(
      "Planning rules",
      [
        { key: "carryPolicy", label: "Missed recurring tasks (non-daily)", type: "select", options: [["rollForward", "Roll forward"], ["skip", "Skip"], ["keepOverdue", "Keep overdue"]], required: true },
        { key: "home", label: "Buffer on home days (min)", type: "number" },
        { key: "kindy", label: "Buffer on childcare days (min)", type: "number" },
        { key: "fortnightAnchor", label: "Fortnight anchor date", type: "date" },
        { key: "impulseHours", label: "Impulse-purchase consideration (hours)", type: "number" },
        { key: "reminderDays", label: "Backup reminder every (days)", type: "number" }
      ],
      { carryPolicy: S.carryPolicy, ...S.buffers, fortnightAnchor: S.fortnightAnchor, impulseHours: S.finance.impulseHours, reminderDays: S.backup.reminderDays },
      (v) => app.store.saveSettings((s2) => {
        var _a, _b, _c, _d;
        s2.carryPolicy = v.carryPolicy;
        s2.buffers.home = (_a = v.home) != null ? _a : 60;
        s2.buffers.kindy = (_b = v.kindy) != null ? _b : 30;
        s2.fortnightAnchor = v.fortnightAnchor || s2.fortnightAnchor;
        s2.finance.impulseHours = (_c = v.impulseHours) != null ? _c : 24;
        s2.backup.reminderDays = (_d = v.reminderDays) != null ? _d : 7;
        return s2;
      }).then(() => toast("Saved")),
      "Daily habits never accumulate when missed. Planned recovery and legitimate disruptions count as compliant plan changes."
    ));
    const rd = structuredClone(S.reviewDates);
    root.append(h("div", { class: "card" }, h("h3", null, "Review dates"), rd.map((r) => h("div", { class: "row", style: { marginBottom: "6px" } }, h("input", { type: "date", value: r.date, style: { width: "170px" }, oninput: (e) => {
      r.date = e.target.value;
    } }), h("input", { type: "text", value: r.label, oninput: (e) => {
      r.label = e.target.value;
    } }))), h("button", { class: "btn primary", onclick: () => save({ reviewDates: rd }) }, "Save")));
  }
  function appearance(root) {
    const S = app.settings;
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Display"),
      h("div", { class: "label" }, "Theme"),
      seg([["dark", "Dark"], ["light", "Light"]], S.theme, (v) => save({ theme: v })),
      h("div", { class: "label", style: { marginTop: "10px" } }, "Today view"),
      seg([["simple", "Simple"], ["expanded", "Expanded"]], S.viewMode, (v) => save({ viewMode: v })),
      h("label", { class: "togrow" }, h("span", null, "Reduce motion (also follows system setting)"), h("input", { type: "checkbox", class: "tog", checked: S.reducedMotion, onchange: (e) => save({ reducedMotion: e.target.checked }) }))
    ));
  }
  function data(root) {
    var _a, _b, _c, _d;
    const st = app.store, S = app.settings;
    const incPhotos = h("input", { type: "checkbox", class: "tog", checked: true });
    const estimate = h("div", { class: "small muted" }, "Checking storage\u2026");
    (_b = (_a = navigator.storage) == null ? void 0 : _a.estimate) == null ? void 0 : _b.call(_a).then((e) => {
      estimate.textContent = "Using ".concat((e.usage / 1048576).toFixed(2), " MB of ~").concat((e.quota / 1048576).toFixed(0), " MB available.");
    }).catch(() => {
      estimate.textContent = "Storage estimate unavailable.";
    });
    const persisted = h("span");
    (_d = (_c = navigator.storage) == null ? void 0 : _c.persisted) == null ? void 0 : _d.call(_c).then((p) => {
      persisted.textContent = p ? "Persistent storage granted \u2713" : "Not persistent \u2014 browser may evict data under pressure.";
    });
    root.append(h(
      "div",
      { class: "card hero" },
      h("h3", null, "Backup"),
      h("p", { class: "small" }, "Last backup: ".concat(S.backup.lastAt ? S.backup.lastAt.replace("T", " ").slice(0, 16) : "never")),
      h("label", { class: "togrow" }, h("span", null, "Include photos in backup"), incPhotos),
      h(
        "div",
        { class: "grid g2" },
        h("button", { class: "btn primary", onclick: async () => {
          const snap = makeSnapshot(st, { includePhotos: incPhotos.checked });
          download("project2027-backup-".concat(st.today(), ".json"), JSON.stringify(snap));
          await st.saveSettings({ backup: { lastAt: new Date(st.now()).toISOString() } });
          toast("Backup downloaded. Save it to Files / iCloud Drive.");
        } }, "\u2B07 Export backup"),
        h("label", { class: "btn" }, "\u2B06 Restore / import\u2026", h("input", { type: "file", accept: "application/json,.json", class: "sr", onchange: (e) => importFile(e.target.files[0]) }))
      )
    ));
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Private preset"),
      h("p", { class: "small muted" }, "Your personal defaults (profile, children, weekly childcare pattern, pets, business names) live in a private preset file that is NOT published with the app. Import it once on each device."),
      h("label", { class: "btn" }, "Import preset file\u2026", h("input", { type: "file", accept: "application/json,.json", class: "sr", onchange: (e) => importFile(e.target.files[0]) })),
      S.presetLoaded ? h("div", { class: "small ok", style: { marginTop: "6px" } }, "Loaded: ".concat(S.presetLoaded)) : null
    ));
    const sel = h("select", null, COLLECTIONS.filter((c) => !["attachments", "meta"].includes(c)).map((c) => h("option", { value: c }, "".concat(c, " (").concat(st.all(c).length, ")"))));
    root.append(h("div", { class: "card" }, h("h3", null, "CSV export"), h("div", { class: "row" }, sel, h("button", { class: "btn", onclick: () => download("".concat(sel.value, "-").concat(st.today(), ".csv"), toCSV(st.all(sel.value)), "text/csv") }, "Export"))));
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "Storage & privacy"),
      estimate,
      h("div", { class: "small muted" }, persisted),
      h("button", { class: "btn sm", style: { marginTop: "6px" }, onclick: async () => {
        var _a2, _b2;
        const ok = await ((_b2 = (_a2 = navigator.storage) == null ? void 0 : _a2.persist) == null ? void 0 : _b2.call(_a2));
        toast(ok ? "Persistent storage granted" : "Browser declined persistence (installing to Home Screen helps)");
        app.render();
      } }, "Request persistent storage"),
      h("ul", { class: "small muted" }, h("li", null, "Data lives only in this browser on this device (IndexedDB). It is not encrypted by default and can be removed by the browser or by clearing website data."), h("li", null, "No login, no telemetry, no trackers, no external AI. Nothing is transmitted."), h("li", null, "Safari and the Home Screen app keep separate storage on iPhone \u2014 use the installed app consistently."), h("li", null, "Cross-device sync is not enabled. GitHub Pages cannot sync. See README for an optional private backend."))
    ));
    root.append(h(
      "div",
      { class: "card bad" },
      h("h3", null, "Danger zone"),
      h("p", { class: "small muted" }, "Erases ALL data on this device. Export a backup first."),
      h("button", { class: "btn danger", onclick: async () => {
        if (!await confirmDialog("Erase everything?", "All records, history and settings on this device will be deleted.", { ok: "Continue", danger: true })) return;
        if (!await confirmDialog("Are you absolutely sure?", "This cannot be undone.", { ok: "Erase all data", danger: true })) return;
        await st.replaceAll({ settings: { ...defaultSettings(), firstUseDate: st.today() }, collections: {} });
        await st.seed();
        location.reload();
      } }, "Erase all data")
    ));
  }
  async function importFile(file) {
    if (!file) return;
    const st = app.store;
    let obj;
    try {
      obj = JSON.parse(await file.text());
    } catch {
      toast("Not valid JSON.");
      return;
    }
    const v = validateSnapshot(obj);
    if (!v.ok) {
      sheet("Import rejected", h("div", null, h("p", null, "The file failed validation. Nothing was changed."), v.errors.map((e) => h("div", { class: "small badc" }, "\u2022 ", e))));
      return;
    }
    if (obj.kind === "preset") {
      const recs = Object.entries(obj.collections || {}).map(([c, rows]) => "".concat(rows.length, " ").concat(c)).join(", ");
      sheet("Import private preset", h("div", null, h("p", null, "Preset: ".concat(obj.name || file.name)), h("p", { class: "small muted" }, "Updates settings (profile, schedule pattern, labels)".concat(recs ? " and adds: ".concat(recs) : "", ". Existing history is kept."))), {
        actions: [{ label: "Cancel" }, { label: "Apply preset", kind: "primary", onClick: async () => {
          await st.saveSettings((s2) => {
            const m = deepMerge(s2, obj.settings || {});
            m.presetLoaded = obj.name || file.name;
            m.firstUseDate = s2.firstUseDate;
            return m;
          });
          for (const [c, rows] of Object.entries(obj.collections || {})) if (COLLECTIONS.includes(c)) for (const r of rows) await st.ensure(c, { ...r, id: r.id || uid() });
          st.emit({ op: "preset" });
          toast("Preset applied");
        } }]
      });
      return;
    }
    const snap = migrateSnapshot(obj);
    const prev = previewImport(st, snap);
    sheet("Restore backup \u2014 preview", h(
      "div",
      null,
      h("p", { class: "small" }, "Exported ".concat(snap.exportedAt, " \xB7 schema v").concat(snap.schemaVersion).concat(snap.includesPhotos ? "" : " \xB7 photos excluded")),
      v.errors.length ? v.errors.map((e) => h("div", { class: "small warnc" }, "\u2022 ", e)) : null,
      h("div", { class: "tablewrap" }, h("table", { class: "t" }, h("tr", null, h("th", null, "Collection"), h("th", { class: "n" }, "On device"), h("th", { class: "n" }, "In file"), h("th", { class: "n" }, "New")), prev.map((r) => h("tr", null, h("td", null, r.coll), h("td", { class: "n" }, r.current), h("td", { class: "n" }, r.incoming), h("td", { class: "n" }, r.new))))),
      h("p", { class: "small muted" }, "Merge adds/updates records by id and keeps everything else. Replace wipes this device and restores the file exactly.")
    ), {
      actions: [
        { label: "Cancel" },
        { label: "Merge", onClick: async () => {
          await st.mergeAll(snap);
          toast("Merged");
        } },
        { label: "Replace all", kind: "danger", onClick: async () => {
          if (!await confirmDialog("Replace all data?", "Everything on this device will be replaced by the backup.", { ok: "Replace", danger: true })) return false;
          await st.replaceAll(snap);
          toast("Restored");
        } }
      ]
    });
  }
  function about(root) {
    const S = app.settings;
    root.append(h(
      "div",
      { class: "card" },
      h("h3", null, "".concat(S.campaignName, " \u2014 Command Centre")),
      h("p", { class: "small muted" }, "Schema v".concat(SCHEMA_VERSION, " \xB7 storage: ").concat(app.store.adapter.kind, " \xB7 timezone ").concat(S.tz)),
      h("p", { class: "small" }, "A personal operating system, not a punishment system. It tells you what needs doing next, makes execution easy, tracks results honestly, and protects health, family, privacy and recovery."),
      h("h2", { class: "h" }, "Honest limitations"),
      h("ul", { class: "small muted" }, h("li", null, "No cross-device sync (local-only by design)."), h("li", null, "Background alarms are not guaranteed on iOS; timers recompute from timestamps on resume."), h("li", null, "No Apple Health, bank, Shopify/Square or printer integration \u2014 manual entry."), h("li", null, "Health figures are estimates, not medical advice. Financial figures are estimates, not professional advice."), h("li", null, "The Commander is a rule-based template engine, not AI.")),
      h("p", { class: "small" }, "Medical emergency: call 000. Chest pain, fainting or serious symptoms during exercise \u2014 stop and seek help.")
    ));
  }

  // js/app.js
  var ROUTES = {
    today: { title: "Mission Control", view: todayView, icon: "\u25CE", label: "Today" },
    health: { title: "Health", view: healthView, icon: "\u271A", label: "Health" },
    work: { title: "Work & Money", view: workView, icon: "\u25A3", label: "Work" },
    life: { title: "Life", view: lifeView, icon: "\u2302", label: "Life" },
    progress: { title: "Progress", view: progressView, icon: "\u25B2", label: "Progress" },
    settings: { title: "Settings", view: settingsView, icon: "\u2699", label: "Settings", hidden: true }
  };
  function parseRoute() {
    const raw = (location.hash || "#/today").replace(/^#\/?/, "");
    const [path, ...parts] = raw.split("/").filter(Boolean);
    return { path: ROUTES[path] ? path : "today", parts };
  }
  var mainEl;
  var titleEl;
  var lastRenderKey = "";
  var lastDay = "";
  var pending = false;
  var renderTimer = null;
  function shell() {
    const root = document.getElementById("app");
    titleEl = h("div", { class: "title" });
    const brand = h("div", { class: "brand" });
    mainEl = h("main", { id: "main", tabIndex: -1 });
    const nav = (cls) => Object.entries(ROUTES).filter(([, r]) => !r.hidden || cls === "sidebar").map(([k, r]) => h("a", { href: "#/".concat(k), "data-route": k }, h("span", { class: "ic", "aria-hidden": "true" }, r.icon), " ", h("span", null, r.label)));
    root.replaceChildren(
      h("nav", { class: "sidebar", "aria-label": "Main" }, h("div", { class: "brand", style: { padding: "0 12px 14px" } }, h("b", null, "PROJECT 2027"), h("div", { class: "tiny" }, "Command Centre")), nav("sidebar")),
      h("header", { class: "topbar" }, h("div", { class: "grow" }, brand, titleEl), h("button", { class: "iconbtn", "aria-label": "Quick add", onclick: quickAdd, title: "Quick add (N)", style: { fontSize: "26px", fontWeight: 300 } }, "+"), h("a", { class: "iconbtn", href: "#/settings", "aria-label": "Settings", style: { textDecoration: "none", color: "inherit" } }, "\u2699")),
      mainEl,
      h("nav", { class: "tabbar", "aria-label": "Main" }, nav("tabbar")),
      h("button", { class: "fab", "aria-label": "Quick add", onclick: quickAdd }, "+")
    );
    app.ui.brandEl = brand;
  }
  function applyTheme() {
    var _a;
    const S = app.settings;
    document.documentElement.dataset.theme = S.theme;
    document.documentElement.dataset.motion = S.reducedMotion ? "reduce" : "";
    (_a = document.querySelector("meta[name=theme-color]")) == null ? void 0 : _a.setAttribute("content", S.theme === "light" ? "#f1f0ec" : "#0a0b0c");
  }
  async function render() {
    if (document.querySelector(".scrim")) {
      pending = true;
      return;
    }
    pending = false;
    app.route = parseRoute();
    const r = ROUTES[app.route.path];
    applyTheme();
    const S = app.settings;
    app.ui.brandEl.replaceChildren(h("b", null, S.campaignName), " \xB7 ", S.commander.profanity && S.commander.mode === "military" ? S.tagline : S.taglineClean);
    titleEl.textContent = r.title;
    document.title = "".concat(r.title, " \xB7 ").concat(S.campaignName);
    document.querySelectorAll("[data-route]").forEach((a) => a.setAttribute("aria-current", a.dataset.route === app.route.path ? "page" : "false"));
    const key = location.hash;
    const y = key === lastRenderKey ? window.scrollY : 0;
    app.ui.tick = null;
    const frag = h("div");
    try {
      await r.view(frag);
    } catch (e) {
      console.error(e);
      frag.append(h("div", { class: "card bad" }, h("h3", null, "Something went wrong"), h("pre", { class: "small", style: { whiteSpace: "pre-wrap" } }, String((e == null ? void 0 : e.stack) || e)), h("p", { class: "small muted" }, "Your data is safe. Export a backup from Settings \u2192 Data and report the error.")));
    }
    mainEl.replaceChildren(...frag.childNodes);
    if (key !== lastRenderKey) {
      window.scrollTo(0, 0);
    } else window.scrollTo(0, y);
    lastRenderKey = key;
    lastDay = app.store.today();
  }
  app.render = () => {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(render, 30);
  };
  new MutationObserver(() => {
    if (pending && !document.querySelector(".scrim")) app.render();
  }).observe(document.body, { childList: true });
  function quickAdd() {
    const A = app.actions, st = app.store;
    const go = (fn) => () => {
      s2.close();
      setTimeout(fn, 60);
    };
    const Q = (icon, label, fn) => h("button", { class: "btn", style: { flexDirection: "column", height: "76px", gap: "2px" }, onclick: fn }, h("span", { style: { fontSize: "22px" } }, icon), h("span", { class: "tiny" }, label));
    const fast = A.activeFast();
    const body2 = h(
      "div",
      { class: "grid g3" },
      Q("\u{1F4A7}", "+250 mL", async () => {
        await A.addFluid(250);
        s2.close();
        toast("+250 mL");
      }),
      Q("\u{1F4A7}", "+500 mL", async () => {
        await A.addFluid(500);
        s2.close();
        toast("+500 mL");
      }),
      Q("\u23F1\uFE0F", fast ? "End fast" : "Start fast", async () => {
        fast ? await A.endFast() : await A.startFast();
        s2.close();
        toast(fast ? "Fast ended" : "Fast started");
      }),
      Q("\u{1F37D}\uFE0F", "Log food", go(() => {
        app.ui.nutTab = "today";
        app.go("health/nutrition");
      })),
      Q("\u{1F3CB}\uFE0F", "Workout", go(() => {
        app.ui.trTab = "session";
        app.go("health/training");
      })),
      Q("\u{1F4E5}", "Inbox", go(() => formSheet("Capture to inbox", [{ key: "title", label: "What?", type: "text", required: true }, { key: "note", label: "Note", type: "text" }], {}, (v) => st.put("inbox", { ...v, status: "open", kind: "item", created: app.today })))),
      Q("\u{1F4B3}", "Expense", go(() => editRecord("transactions", txFields(), null, { title: "Add transaction", defaults: { date: app.today, type: "expense" } }))),
      Q("\u{1F6D1}", "Want to buy", go(() => {
        app.ui.finTab = "consider";
        app.go("work/finance");
      })),
      Q("\u{1F4C5}", "Event", go(() => editRecord("calendarEvents", eventFields(), null, { defaults: { date: app.today, type: "appointment" } }))),
      Q("\u{1F9D2}", "Family activity", go(() => app.go("life/family"))),
      Q("\u{1F4DA}", "Study", go(() => app.go("work/study"))),
      Q("\u{1F697}", "Cars", go(() => app.go("work/cars")))
    );
    const s2 = sheet("Quick add", body2);
  }
  var notified = /* @__PURE__ */ new Set();
  async function notify(kind, arg, coachCtx) {
    var _a;
    const S = app.settings;
    const text = S.notifications.neutral ? neutralText(kind, arg) : message(coachCtx, S.commander, String(Date.now())) || neutralText(kind, arg);
    toast(kind === "block" ? "\u23F0 ".concat(arg) : text);
    beep("timer", S.commander.sound);
    if (!S.notifications.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
    try {
      const reg = await ((_a = navigator.serviceWorker) == null ? void 0 : _a.getRegistration());
      if (reg) await reg.showNotification(app.settings.campaignName, { body: text, tag: kind + arg, icon: "icons/icon-192.png", badge: "icons/icon-192.png" });
      else new Notification(app.settings.campaignName, { body: text });
    } catch {
    }
  }
  function checkReminders() {
    const S = app.settings, date = app.store.today();
    const now = localMinutes(app.store.now(), S.tz);
    if (S.notifications.blockStart) {
      for (const o of app.actions.dayOccurrences(date)) {
        const m = toMin(o.start);
        if (m == null || o.status !== "scheduled") continue;
        const k = "b:".concat(o.id);
        if (now >= m && now < m + 2 && !notified.has(k)) {
          notified.add(k);
          notify("block", o.title, o.cat === "family" ? "family" : "idle");
        }
      }
    }
    if (S.notifications.hydration) {
      const tot = fluidTotals(app.actions.fluidsOn(date)).total;
      for (const [t, ml] of S.hydrationMilestones) {
        const m = toMin(t), k = "h:".concat(date, ":").concat(t);
        if (now >= m && now < m + 2 && tot < ml && !notified.has(k)) {
          notified.add(k);
          notify("hydration", "", "hydration");
        }
      }
    }
  }
  var stage = (s2) => {
    window.__p27stage = s2;
  };
  var withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + " did not respond")), ms))]);
  async function boot() {
    stage("opening storage");
    let store = new Store(new IDBAdapter());
    try {
      await withTimeout(store.init(), 1e4, "Storage");
    } catch (e) {
      console.error(e);
      stage("storage fallback");
      store = new Store(new MemoryAdapter());
      await store.init();
      setTimeout(() => toast("\u26A0 Storage is not working on this device (" + (e && e.message || e) + "). Anything you enter now will NOT be saved. Close and reopen the app to try again.", { ms: 3e4 }), 500);
    }
    app.store = store;
    stage("building screens");
    app.actions = new Actions(store);
    shell();
    store.on(() => app.render());
    window.addEventListener("hashchange", render);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) render();
    });
    document.addEventListener("keydown", (e) => {
      if (e.target.closest("input,textarea,select") || e.metaKey || e.ctrlKey) return;
      if (e.key === "n") quickAdd();
      const map = { 1: "today", 2: "health", 3: "work", 4: "life", 5: "progress" };
      if (map[e.key] && !document.querySelector(".scrim")) app.go(map[e.key]);
    });
    stage("drawing today");
    await render();
    stage("running");
    setInterval(() => {
      var _a, _b;
      (_b = (_a = app.ui).tick) == null ? void 0 : _b.call(_a);
      if (app.store.today() !== lastDay) app.render();
    }, 1e3);
    setInterval(checkReminders, 3e4);
    await app.actions.checkAchievements();
    if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch((e) => console.warn("SW registration failed", e));
    window.__app = app;
  }
  stage("code loaded");
  boot().catch((e) => {
    console.error(e);
    if (window.__p27fail) window.__p27fail(e);
    else throw e;
  });
})();
