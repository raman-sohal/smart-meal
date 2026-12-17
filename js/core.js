/* Smart Meal — state, helpers and tiny UI primitives. */

const STORAGE_KEY = "smartmeal.app.v1";

const clone = (x) => JSON.parse(JSON.stringify(x));
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function dateKey(d = new Date()) {
  const t = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return t.toISOString().slice(0, 10);
}
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}
function localeForLang(code = (typeof currentLang === "function" ? currentLang() : "en")) {
  const meta = (typeof LANGUAGES !== "undefined" && LANGUAGES.find((l) => l.code === code)) || null;
  return meta ? meta.speech : "en-IN";
}
function prettyDate(d = new Date(), code = (typeof currentLang === "function" ? currentLang() : "en")) {
  try {
    return new Intl.DateTimeFormat(localeForLang(code), { weekday: "long", day: "numeric", month: "long" }).format(d);
  } catch (e) {
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  }
}
function weekdayShort(d, width = "short", code = (typeof currentLang === "function" ? currentLang() : "en")) {
  try {
    return new Intl.DateTimeFormat(localeForLang(code), { weekday: width }).format(d);
  } catch (e) {
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
  }
}
function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
function rs(n) {
  return "Rs " + Number(n || 0).toLocaleString("en-IN");
}
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function initials(name) {
  return String(name).trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}
function uid(prefix) {
  return prefix + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}

function ingredientById(id) {
  return INGREDIENTS.find((i) => i.id === id)
    || ((S && Array.isArray(S.customFoods)) ? S.customFoods.find((i) => i.id === id) : null);
}
const recipeById = (id) => RECIPES.find((r) => r.id === id);
const partnerFor = (id) => (PARTNER_MAP.VeggieDirect.includes(id) ? "VeggieDirect" : "GroceryGo");

function recipeAllergens(recipe) {
  const found = new Set();
  recipe.ingredients.forEach((ing) => {
    const allergen = ALLERGEN_MAP[ing.id];
    if (allergen) found.add(allergen);
  });
  return ALLERGEN_ORDER.filter((a) => found.has(a));
}

function allergyList() {
  return (S.user.allergies || []).filter(Boolean);
}
function customAllergyList() {
  return (S.user && S.user.customAllergies || []).map((a) => String(a).trim()).filter(Boolean);
}
/* Split "mushroom, lactose; mustard" into clean custom allergy tags. */
function parseCustomAllergies(raw) {
  const seen = new Set();
  const out = [];
  String(raw || "").split(/[,;\n]+/).forEach((part) => {
    let item = part.trim().replace(/^(i\s*am\s+|i'm\s+)?(allerg(y|ic)\s+(to\s+)?|intoleran\w*\s+(to\s+)?)/i, "").replace(/[.!]+$/g, "").trim();
    if (item.length < 2) return;
    if (item.length > 28) item = item.slice(0, 28).trim();
    item = item.charAt(0).toUpperCase() + item.slice(1);
    const key = item.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(item);
  });
  return out.slice(0, 12);
}
/* Turn a free-text allergy ("lactose", "mushroom", "nuts") into what we know. */
const CUSTOM_ALLERGY_SYNONYMS = [
  { re: /lactos|milk|dairy|doodh|dudh|cheese|paneer|curd|yogurt|butter/i, allergen: "Dairy" },
  { re: /gluten|wheat|maida|atta|flour|bread|pasta|noodle/i, allergen: "Gluten" },
  { re: /peanut|groundnut|mungfali|moongphali/i, allergen: "Peanuts" },
  { re: /\begg/i, allergen: "Eggs" },
  { re: /\bsoy|soya/i, allergen: "Soy" },
  { re: /chicken|meat|mutton|beef|pork|fish|non-?veg/i, allergen: "Meat" },
  { re: /nut/i, allergen: "Peanuts" },
];
function customAllergyMatches(recipe) {
  const customs = customAllergyList();
  if (!customs.length) return [];
  const hits = [];
  const ingredients = recipe.ingredients.map((ing) => {
    const data = ingredientById(ing.id);
    return { id: ing.id, name: data ? data.name : ing.id };
  });
  customs.forEach((term) => {
    const clean = term.toLowerCase().replace(/allergy|allergic|intoleran\w*|to /g, "").trim();
    if (clean.length < 2) return;
    const synonym = CUSTOM_ALLERGY_SYNONYMS.find((x) => x.re.test(term));
    if (synonym && recipeAllergens(recipe).includes(synonym.allergen)) { hits.push(term); return; }
    const matched = ingredients.some((ing) => {
      const name = ing.name.toLowerCase();
      const id = ing.id.toLowerCase();
      return name.includes(clean) || clean.includes(name) || id.includes(clean) || (clean.length >= 4 && ing.id.includes(clean.slice(0, 4)) && clean.split(/\s+/).some((w) => w.length >= 3 && (name.includes(w) || id.includes(w))));
    });
    if (matched) hits.push(term);
  });
  return hits;
}
function recipeConflicts(recipe) {
  const mine = new Set(allergyList().map((a) => a.toLowerCase()));
  const builtIn = recipeAllergens(recipe).filter((a) => mine.has(a.toLowerCase()));
  const custom = customAllergyMatches(recipe);
  return [...new Set([...builtIn, ...custom])];
}
function hasAllergyConflict(recipe) {
  return recipeConflicts(recipe).length > 0;
}
function recipesForDiet(diet = S.user.diet) {
  if (diet === "vegan") return RECIPES.filter((r) => r.diet.includes("vegan"));
  if (diet === "veg") return RECIPES.filter((r) => r.diet.includes("veg") || r.diet.includes("vegan"));
  return RECIPES.slice();
}

function paymentLabel(method) {
  if (!method) return "Add a payment method";
  if (method.type === "upi") return `${method.provider || "UPI"} · ${method.vpa}`;
  if (method.type === "card") return `${method.brand || "Card"} •••• ${method.last4}`;
  if (method.type === "netbanking") return `${method.bank} · Net banking`;
  return method.label || "Payment method";
}
function paymentIconName(method) {
  if (!method) return "wallet";
  return method.type === "card" ? "card" : method.type === "netbanking" ? "bank" : "upi";
}
function scanItemById(id) {
  return INGREDIENTS.find((i) => i.id === id);
}

function seedMeals() {
  const plan = [
    [0, "banana-oats", "08:10"], [0, "chana-chaat", "13:20"],
    [1, "curd-rice", "13:05"], [1, "paneer-bowl", "20:30"],
    [2, "egg-fried-rice", "13:40"], [2, "lemon-rice", "20:10"],
    [3, "pb-toast", "09:00"], [3, "veg-pasta", "20:15"],
    [4, "spinach-dal", "13:15"], [4, "mushroom-omelette", "20:40"],
    [5, "banana-oats", "08:35"], [5, "soya-chilli", "20:20"],
    [6, "aloo-toast", "12:50"], [6, "tomato-noodles", "22:05"],
  ];
  return plan.map(([ago, rid, time]) => {
    const r = recipeById(rid);
    return {
      id: uid("MEAL"), recipeId: rid, name: r.name, emoji: r.emoji,
      kcal: r.kcal, protein: r.protein, carbs: r.carbs, fat: r.fat,
      date: dateKey(daysAgo(ago)), time,
    };
  });
}

const DEFAULT_STATE = {
  version: 3,
  lang: "en",
  theme: "light",
  account: null,
  signedIn: false,
  user: { name: "Guest", role: "Member", email: "", diet: "veg", goal: "maintain", budget: 150, spice: "medium", nudge: "18:00", allergies: [], customAllergies: [], allergyNote: "", macroTargets: null },
  customFoods: [],
  onboarded: false,
  pro: false,
  plan: "free",
  pantry: ["rice", "eggs", "onion", "tomato", "potato", "bread", "milk", "yogurt", "oil", "salt", "turmeric", "chili", "garlic", "coriander", "lemon", "cumin", "chickpeas", "noodles", "cucumber", "peas"]
    .map((id) => ({ id, qty: 1 })),
  favorites: ["chana-chaat", "paneer-bowl"],
  meals: seedMeals(),
  water: { date: dateKey(), glasses: 3 },
  cooks: [1, 2, 3, 4].map((n) => ({ date: dateKey(daysAgo(n)), recipeId: "veg-pasta" })),
  streak: { count: 5, last: dateKey(daysAgo(1)) },
  basket: { paneer: 1, capsicum: 1, cheese: 1 },
  orders: [
    {
      id: "SM-2409", date: "09 December",
      items: [
        { id: "paneer", name: "Paneer", qty: 1, price: 90 },
        { id: "capsicum", name: "Capsicum", qty: 1, price: 35 },
        { id: "yogurt", name: "Curd / yogurt", qty: 1, price: 35 },
      ],
      total: 160, partners: ["GroceryGo", "VeggieDirect"], status: "Delivered",
    },
  ],
  invoices: [],
  paymentMethods: [],
  scanHistory: [],
  trial: { used: false, ends: null, started: null },
  survey: { count: 0, responses: [] },
  dislikes: [],
  likes: ["c1"],
  comments: {
    c1: [{ author: "Simran", text: "Try it with a spoon of curd on top.", time: "1h" }],
    c3: [{ author: "Rohit", text: "Which store was this? My GroceryGo says 30 min.", time: "5h" }],
  },
  posts: clone(COMMUNITY_POSTS),
  challenge: { joined: true, claimed: false },
  referral: "SMART-4A2F",
  quality: { checks: Object.fromEntries(QUALITY_CHECKS.map((c) => [c.id, c.default])) },
  issues: clone(ISSUE_SEED),
  feedback: clone(FEEDBACK_SEED),
  outreach: clone(OUTREACH_SEED),
  metrics: clone(METRIC_SEED),
  notifications: clone(NOTIFICATIONS_SEED),
  messages: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = Object.assign(clone(DEFAULT_STATE), parsed);
    merged.user = Object.assign(clone(DEFAULT_STATE.user), parsed.user || {});
    if (!Array.isArray(merged.user.customAllergies)) merged.user.customAllergies = [];
    if (!Array.isArray(merged.user.allergies)) merged.user.allergies = [];
    if (!Array.isArray(merged.customFoods)) merged.customFoods = [];
    if (merged.theme !== "dark" && merged.theme !== "light") merged.theme = "light";
    merged.trial = Object.assign(clone(DEFAULT_STATE.trial), parsed.trial || {});
    if (merged.user.role === "Founder") merged.user.role = "Member";
    if (merged.account && parsed.signedIn === undefined) merged.signedIn = true;
    merged.metrics = Object.assign(clone(METRIC_SEED), parsed.metrics || {});
    merged.quality = Object.assign(clone(DEFAULT_STATE.quality), parsed.quality || {});
    return merged;
  } catch (err) {
    console.warn("Could not load saved state, starting fresh.", err);
    return clone(DEFAULT_STATE);
  }
}

let S = loadState();
if (!S.account && S.user && S.user.email) {
  S.account = { name: S.user.name, email: S.user.email };
  S.signedIn = true;
  save();
}
let UI = {
  recipeQuery: "",
  recipeTime: "all",
  recipeDiet: "all",
  recipeSort: "match",
  opsTab: "overview",
  sidebarOpen: false,
  searchIndex: 0,
  scan: { mode: "photo", status: "idle", sample: "shelf", results: [], live: [], label: "", preview: "", barcode: "", error: "" },
  justAddedPantry: null,
  checkout: null,
  chat: [],
  voice: { recipeId: null, step: 0, lang: "en", listening: false, recognition: null, playing: false, paused: false, auto: true, autoTimer: null, voiceWarned: false },
  authMode: "signup",
  hideAllergens: false,
  openRecipe: null,
  trialTimer: null,
};

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
  } catch (err) {
    console.warn("Storage unavailable", err);
  }
}

function resetState() {
  const account = S.account;
  const lang = S.lang;
  const theme = S.theme;
  S = clone(DEFAULT_STATE);
  S.account = account;
  S.signedIn = Boolean(account);
  S.lang = lang;
  S.theme = theme;
  if (account && account.name) {
    S.user.name = account.name;
    S.user.email = account.email;
  }
  save();
}

/* ---------- free Pro hour ---------- */
const TRIAL_MS = 60 * 60 * 1000;
function trialActive() {
  return Boolean(S.plan === "trial" && S.trial && S.trial.ends && Date.now() < S.trial.ends);
}
function trialLeft() {
  return trialActive() ? Math.max(0, S.trial.ends - Date.now()) : 0;
}
function mmss(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(total / 60)).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
}
function proAccess() {
  return Boolean(S.pro) || trialActive();
}

/* ---------- pantry & recipes ---------- */

const pantryQtys = () => new Map(S.pantry.map((p) => [p.id, p.qty]));
function pantryQty(id) {
  const p = S.pantry.find((x) => x.id === id);
  return p ? p.qty : 0;
}
function addPantry(id, qty = 1) {
  const existing = S.pantry.find((p) => p.id === id);
  if (existing) existing.qty += qty;
  else S.pantry.push({ id, qty });
  if (typeof UI !== "undefined" && UI) UI.justAddedPantry = id;
  save();
}

/* Free-text ingredients that are not in the built-in catalogue yet. */
function customFoodId(name) {
  return "custom-" + String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 28);
}
function customFoodEmoji(name) {
  const n = String(name || "").toLowerCase();
  if (/dal|lentil|besan|flour|atta|rice|oats|pasta|noodle|sooji|rava|quinoa|millet|bajra|jowar/.test(n)) return "🌾";
  if (/paneer|cheese|curd|yogurt|milk|butter|ghee|cream|dahi/.test(n)) return "🧀";
  if (/chicken|egg|fish|mutton|meat|prawn/.test(n)) return "🍗";
  if (/nut|peanut|almond|cashew|walnut|seed/.test(n)) return "🥜";
  if (/sugar|honey|jam|choco|jaggery|gud/.test(n)) return "🍯";
  if (/salt|masala|spice|chilli|chili|powder|jeera|cumin|pepper|cardamom|dalchini/.test(n)) return "🧂";
  if (/tomato|onion|potato|spinach|veg|gobhi|bhindi|beans|peas|carrot|cucumber/.test(n)) return "🥬";
  if (/banana|apple|mango|fruit|orange|berry/.test(n)) return "🍎";
  return "🥫";
}
function findCustomFood(name) {
  const clean = String(name || "").trim().replace(/\s+/g, " ").slice(0, 32);
  if (!clean) return null;
  const id = customFoodId(clean);
  if (!id || id === "custom-") return null;
  const list = Array.isArray(S.customFoods) ? S.customFoods : (S.customFoods = []);
  let food = list.find((f) => f.id === id || f.name.toLowerCase() === clean.toLowerCase());
  if (!food) {
    food = {
      id, name: clean.charAt(0).toUpperCase() + clean.slice(1), emoji: customFoodEmoji(clean),
      cat: "My items", price: 0, unit: "portion", custom: true,
    };
    list.push(food);
  }
  return food;
}
function setPantryQty(id, qty) {
  const item = S.pantry.find((p) => p.id === id);
  if (!item) return;
  item.qty = Math.max(0, qty);
  if (item.qty === 0) S.pantry = S.pantry.filter((p) => p.id !== id);
  save();
}
function removePantry(id) {
  S.pantry = S.pantry.filter((p) => p.id !== id);
  if (String(id).startsWith("custom-")) {
    delete S.basket[id];
    S.customFoods = (S.customFoods || []).filter((f) => f.id !== id);
  }
  save();
}

function matchRecipe(recipe) {
  const have = [];
  const missing = [];
  recipe.ingredients.forEach((ing) => {
    if (pantryQty(ing.id) > 0) have.push(ing);
    else missing.push(ing);
  });
  const total = recipe.ingredients.length;
  return {
    have, missing, total,
    pct: Math.round((have.length / total) * 100),
    ready: missing.length === 0,
  };
}

function topMatches(n = 4, onlyReady = false) {
  return RECIPES
    .map((r) => ({ ...r, match: matchRecipe(r) }))
    .filter((r) => (onlyReady ? r.match.ready : true))
    .sort((a, b) => b.match.pct - a.match.pct || a.minutes - b.minutes)
    .slice(0, n);
}

function missingFrequency() {
  const freq = new Map();
  RECIPES.forEach((r) => matchRecipe(r).missing.forEach((m) => {
    freq.set(m.id, (freq.get(m.id) || 0) + 1);
  }));
  return [...freq.entries()]
    .map(([id, count]) => ({ ing: ingredientById(id), count }))
    .filter((x) => x.ing)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

function filteredRecipes() {
  const q = UI.recipeQuery.trim().toLowerCase();
  let list = RECIPES.map((r) => ({ ...r, match: matchRecipe(r) }))
    .filter((r) => {
      if (q && !(r.name + " " + r.blurb + " " + r.cuisine + " " + r.diet.join(" ")).toLowerCase().includes(q)) return false;
      if (UI.recipeTime !== "all" && r.minutes > Number(UI.recipeTime)) return false;
      if (UI.recipeDiet !== "all" && !r.diet.includes(UI.recipeDiet)) return false;
      if (UI.hideAllergens && hasAllergyConflict(r)) return false;
      return true;
    });
  if (UI.recipeSort === "quick") list.sort((a, b) => a.minutes - b.minutes);
  else if (UI.recipeSort === "cheap") list.sort((a, b) => a.cost - b.cost);
  else if (UI.recipeSort === "protein") list.sort((a, b) => b.protein - a.protein);
  else list.sort((a, b) => b.match.pct - a.match.pct || a.minutes - b.minutes);
  return list;
}

/* ---------- basket & orders ---------- */

function basketLines() {
  return Object.entries(S.basket)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ing: ingredientById(id), qty }))
    .filter((x) => x.ing);
}
function basketCount() {
  return basketLines().length;
}
function basketGroups() {
  const groups = new Map();
  basketLines().forEach((line) => {
    const partner = partnerFor(line.ing.id);
    if (!groups.has(partner)) groups.set(partner, []);
    groups.get(partner).push(line);
  });
  return [...groups.entries()].map(([partner, lines]) => ({
    partner, lines,
    subtotal: lines.reduce((s, l) => s + l.ing.price * l.qty, 0),
  }));
}
function basketSubtotal() {
  return basketLines().reduce((s, l) => s + l.ing.price * l.qty, 0);
}
function deliveryFee() {
  const sub = basketSubtotal();
  return sub === 0 ? 0 : sub >= 299 ? 0 : 25;
}
function basketTotal() {
  return basketSubtotal() + deliveryFee();
}
function addToBasket(id, qty = 1) {
  S.basket[id] = (S.basket[id] || 0) + qty;
  save();
}
function setBasketQty(id, qty) {
  if (qty <= 0) delete S.basket[id];
  else S.basket[id] = qty;
  save();
}

/* ---------- nutrition ---------- */

function targets() {
  let base;
  const goal = S.user.goal;
  if (goal === "lose") base = { kcal: 1700, protein: 105, carbs: 180, fat: 55, water: 8 };
  else if (goal === "gain") base = { kcal: 2300, protein: 115, carbs: 280, fat: 70, water: 8 };
  else base = { kcal: 2000, protein: 95, carbs: 240, fat: 60, water: 8 };
  const custom = S.user.macroTargets;
  if (custom && typeof custom === "object") {
    ["kcal", "protein", "carbs", "fat"].forEach((k) => {
      const v = Number(custom[k]);
      if (Number.isFinite(v) && v > 0) base[k] = Math.round(v);
    });
  }
  return base;
}
function customTargetsActive() {
  const c = S.user.macroTargets;
  return Boolean(c && Number(c.kcal) > 0);
}
function todayMeals() {
  const key = dateKey();
  return S.meals.filter((m) => m.date === key);
}
function macroTotals(meals = todayMeals()) {
  return meals.reduce((a, m) => ({
    kcal: a.kcal + m.kcal, protein: a.protein + m.protein,
    carbs: a.carbs + m.carbs, fat: a.fat + m.fat,
  }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
}
function weekKcal() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = dateKey(daysAgo(6 - i));
    const total = S.meals.filter((m) => m.date === d).reduce((s, m) => s + m.kcal, 0);
    return { date: d, label: weekdayShort(new Date(d + "T12:00:00"), "narrow"), kcal: total };
  });
}
function waterToday() {
  if (S.water.date !== dateKey()) S.water = { date: dateKey(), glasses: 0 };
  return S.water.glasses;
}

/* ---------- streaks & community ---------- */

function challengeProgress() {
  const week = new Set(S.cooks.map((c) => c.date));
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = dateKey(daysAgo(6 - i));
    days.push({ date: d, done: week.has(d) });
  }
  return { days, done: days.filter((d) => d.done).length };
}
function cookRecipe(recipeId) {
  const r = recipeById(recipeId);
  if (!r) return null;
  const today = dateKey();
  S.meals.push({
    id: uid("MEAL"), recipeId, name: r.name, emoji: r.emoji,
    kcal: r.kcal, protein: r.protein, carbs: r.carbs, fat: r.fat,
    date: today, time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  });
  S.cooks.push({ date: today, recipeId });
  if (S.streak.last === today) {
    // already cooked today
  } else if (S.streak.last === dateKey(daysAgo(1))) {
    S.streak.count += 1;
    S.streak.last = today;
  } else {
    S.streak.count = 1;
    S.streak.last = today;
  }
  save();
  return { recipe: r, streak: S.streak.count };
}

/* ---------- ops ---------- */

function metricProgress(goal) {
  const current = Number(S.metrics[goal.metric]) || 0;
  const pct = goal.lower
    ? (goal.target / Math.max(current, goal.target)) * 100
    : (current / Math.max(goal.target, 1)) * 100;
  return clamp(Math.round(pct), 0, 100);
}
function qualityScore() {
  const checks = S.quality.checks;
  const passed = QUALITY_CHECKS.filter((c) => checks[c.id]).length;
  return { passed, total: QUALITY_CHECKS.length, pct: Math.round((passed / QUALITY_CHECKS.length) * 100) };
}
function openIssues() {
  return S.issues.filter((i) => i.stage < 5).length;
}

/* ---------- misc ---------- */

function notify(title, body, kind = "spark") {
  S.notifications.unshift({ id: uid("N"), title, body, time: "now", read: false, kind });
  S.notifications = S.notifications.slice(0, 12);
  save();
}
function unreadNotifications() {
  return S.notifications.filter((n) => !n.read).length;
}

/* ---------- tiny UI ---------- */

function toast(message, type = "ok") {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "toast toast-" + type;
  const shown = typeof tr === "function" ? tr(message) : message;
  el.innerHTML = `<span class="toast-dot"></span><span>${esc(shown)}</span>`;
  root.appendChild(el);
  requestAnimationFrame(() => el.classList.add("in"));
  setTimeout(() => {
    el.classList.remove("in");
    setTimeout(() => el.remove(), 250);
  }, 3200);
}

function openModal(html, opts = {}) {
  const root = document.getElementById("modal-root");
  if (!root) return;
  root.innerHTML = `<div class="modal-backdrop" data-action="close-modal">
    <div class="modal ${opts.wide ? "modal-wide" : ""}" role="dialog" aria-modal="true" data-action="stop">
      ${html}
    </div>
  </div>`;
  root.classList.add("open");
  document.body.classList.add("modal-open");
  applyLanguage(root);
  const focusTarget = root.querySelector("[data-autofocus]");
  if (focusTarget) setTimeout(() => focusTarget.focus(), 60);
}
function closeModal() {
  if (typeof stopVoiceGuide === "function") stopVoiceGuide();
  const root = document.getElementById("modal-root");
  UI.openRecipe = null;
  if (!root) return;
  root.classList.remove("open");
  root.innerHTML = "";
  document.body.classList.remove("modal-open");
}
function modalHead(kicker, title, sub = "") {
  return `<div class="modal-head">
    <div>
      ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
      <h2>${esc(title)}</h2>
      ${sub ? `<p class="modal-sub">${esc(sub)}</p>` : ""}
    </div>
    <button class="icon-btn" data-action="close-modal" aria-label="Close">${icon("x")}</button>
  </div>`;
}

function celebrate() {
  const root = document.createElement("div");
  root.className = "confetti-layer";
  const bits = ["🌿", "✨", "🍅", "🥗", "🍋", "⭐", "🫘"];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.textContent = bits[i % bits.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDelay = (Math.random() * 0.35) + "s";
    s.style.fontSize = (12 + Math.random() * 14) + "px";
    s.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
    root.appendChild(s);
  }
  document.body.appendChild(root);
  setTimeout(() => root.remove(), 2400);
}

/* ---------- icons ---------- */
const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  fridge: '<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M5 10h14"/><path d="M8 6v2"/><path d="M8 13v2.5"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 3v18"/><path d="M12 8h4"/><path d="M12 12h4"/>',
  activity: '<path d="M3 12h4l2.5-7 4 14 2.5-7h5"/>',
  bag: '<path d="M6 8h12l1 12.5H5z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5.2 5.5-5.2s5.5 2 5.5 5.2"/><path d="M16 5.2a3 3 0 0 1 0 5.8"/><path d="M17.5 14.6c2 .5 3.5 2.3 3.5 4.6"/>',
  spark: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5v.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  bell: '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-6.5 0-4.5-4-6.5-5.5-11-2.5 2-3 4.5-2.5 6.5-1.5-.5-2.5-1.5-3-3-1.5 2-3 4.5-3 7.5C5 19.3 8 22 12 22z"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
  check: '<path d="M4.5 12.5l5 5L20 6.5"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  chevron: '<path d="M9 5l7 7-7 7"/>',
  heart: '<path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
  drop: '<path d="M12 3s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.1 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9L4.1 7A2 2 0 1 1 7 4.1l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.9 7l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  download: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4L11 13"/><path d="M19 14v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H10"/>',
  camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="13.5" r="3.5"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.3"/><path d="M8.2 13.2l7.6 4.3"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>',
  twitter: '<path d="M4 4l7.2 9.3L4.5 20h2.3l5.5-5.6L17 20h3l-7.5-9.7L19.2 4h-2.3l-4.9 5.1L7.1 4z"/>',
  youtube: '<rect x="3" y="5.5" width="18" height="13" rx="4"/><path d="M10.5 9.5l4.2 2.5-4.2 2.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  edit: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l3 3"/>',
  pin: '<path d="M12 21s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10z"/><circle cx="12" cy="11" r="2.2"/>',
  trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3"/><path d="M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 12v5"/><path d="M8 21h8"/><path d="M9 17h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/>',
  alert: '<path d="M12 4l9 16H3z"/><path d="M12 9v4"/><path d="M12 16.5v.5"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  leaf: '<path d="M5 19c0-8 5.5-13 15-14 0 9.5-5 15-13 15"/><path d="M4 20c3-5 7-8 12-10"/>',
  message: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8"/><path d="M8 12h5"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M20 8V5a1 1 0 0 0-1-1h-3"/><path d="M4 16v3a1 1 0 0 0 1 1h3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M7 12h10"/>',
  barcode: '<path d="M4 6v12"/><path d="M7 6v12"/><path d="M10 6v8"/><path d="M13 6v12"/><path d="M16 6v8"/><path d="M20 6v12"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 15l-5-5L5 21"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h4"/>',
  bank: '<path d="M4 10h16"/><path d="M5 10v8"/><path d="M9.5 10v8"/><path d="M14.5 10v8"/><path d="M19 10v8"/><path d="M3 18h18"/><path d="M12 3l8 5H4z"/>',
  upi: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/><path d="M7 4L3 12l4 8"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  refresh: '<path d="M4 10a8 8 0 0 1 13.5-4.5L20 8"/><path d="M20 4v4h-4"/><path d="M20 14a8 8 0 0 1-13.5 4.5L4 16"/><path d="M4 20v-4h4"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3"/><path d="M14 20h3"/><path d="M20 20h1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  speaker: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M9 21h6"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  utensils: '<path d="M5 3v7a2 2 0 0 0 4 0V3"/><path d="M7 10v11"/><path d="M16 3c-2 2-2 4-2 7 0 1.5.8 2.5 2 3v8"/><path d="M18 3v10"/>',
};

function icon(name, size = 18, cls = "") {
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.grid}</svg>`;
}
