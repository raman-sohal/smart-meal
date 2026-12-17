/* Smart Meal — app shell, router and interactions. */

const PAGE_META = {
  dashboard: { label: "Dashboard", kicker: "Today" },
  fridge: { label: "My Fridge", kicker: "Kitchen" },
  recipes: { label: "Recipes", kicker: "Kitchen" },
  scanner: { label: "Food Scanner", kicker: "Kitchen" },
  nutrition: { label: "Nutrition", kicker: "Kitchen" },
  basket: { label: "Basket", kicker: "Shop" },
  community: { label: "Community", kicker: "Growth" },
  pro: { label: "Smart Meal Pro", kicker: "Growth" },
  ops: { label: "Operations", kicker: "Company" },
  about: { label: "About the venture", kicker: "Company" },
};

function routeParts() {
  const raw = location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  return { page: parts[0] || "dashboard", sub: parts[1] || "" };
}

function navigate(page) {
  const target = "#/" + page;
  if (location.hash === target) render();
  else location.hash = target;
}

function navigateOps(tab) {
  UI.opsTab = tab;
  location.hash = "#/ops/" + tab;
}

/* ---------- light / dark theme ---------- */
function applyTheme(theme = S.theme) {
  const dark = theme === "dark";
  S.theme = dark ? "dark" : "light";
  document.documentElement.dataset.theme = S.theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#0B1512" : "#0F2E22");
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
  }
}
function toggleTheme() {
  applyTheme(S.theme === "dark" ? "light" : "dark");
  save();
  toast(S.theme === "dark" ? "Dark kitchen on." : "Lights back on.");
}

/* Show and scroll to a pantry row that was just added. */
function revealPantryItem(id) {
  requestAnimationFrame(() => {
    const el = document.getElementById("pantry-" + id);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.add("just-added");
    setTimeout(() => el.classList.remove("just-added"), 3200);
  });
}

function render() {
  const { page, sub } = routeParts();
  if (page !== "scanner") {
    stopScanStream();
    if (UI.scan && (UI.scan.status === "camera" || UI.scan.status === "requesting")) UI.scan.status = "idle";
  } else if (!UI.scan || UI.scan.status !== "camera") {
    stopScanStream();
  }
  if (page === "ops") UI.opsTab = sub || "overview";
  let html = "";
  if (page === "dashboard") html = viewDashboard();
  else if (page === "fridge") html = viewFridge();
  else if (page === "recipes") html = viewRecipes();
  else if (page === "scanner") html = viewScanner();
  else if (page === "nutrition") html = viewNutrition();
  else if (page === "basket") html = viewBasket();
  else if (page === "community") html = viewCommunity();
  else if (page === "pro") html = viewPro();
  else if (page === "ops") html = viewOps(UI.opsTab);
  else if (page === "about") html = viewAbout();
  else {
    html = `<div class="panel">${emptyState("info", "That page does not exist", "Head back to your dashboard.", `<button class="btn btn-dark" data-action="go" data-page="dashboard">Go home</button>`)}</div>`;
  }
  const view = document.getElementById("view");
  view.innerHTML = html + appFooter();
  if (page === "scanner" && UI.scan && UI.scan.status === "camera") attachScanCamera();
  document.body.classList.remove("sidebar-open");
  view.scrollTop = 0;
  view.classList.remove("page-in");
  void view.offsetWidth;
  view.classList.add("page-in");
  animateCounters(view);
  updateChrome();
  updateScrollProgress();
  if (UI.justAddedPantry && page === "fridge") {
    const justId = UI.justAddedPantry;
    UI.justAddedPantry = null;
    revealPantryItem(justId);
  } else if (UI.justAddedPantry) {
    UI.justAddedPantry = null;
  }
}

/* Numbers that count up once when their panel appears. */
function animateCounters(root) {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    if (reduce || target === 0) { el.textContent = String(target); return; }
    const start = performance.now();
    const dur = 620;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function updateScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  const view = document.getElementById("view");
  if (!bar || !view) return;
  const max = view.scrollHeight - view.clientHeight;
  const pct = max > 40 ? Math.min(100, Math.max(0, (view.scrollTop / max) * 100)) : 0;
  bar.style.width = pct + "%";
}
document.addEventListener("scroll", updateScrollProgress, true);
window.addEventListener("resize", updateScrollProgress);

function updateChrome() {
  const { page } = routeParts();
  const meta = PAGE_META[page] || PAGE_META.dashboard;
  const crumb = document.getElementById("crumb-page");
  if (crumb) crumb.textContent = t(meta.label);
  document.title = `${t(meta.label)} · Smart Meal`;
  document.querySelectorAll(".nav-item[data-page]").forEach((el) => {
    el.classList.toggle("active", el.dataset.page === page);
  });

  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  setText("top-avatar", initials(S.user.name));
  setText("top-streak", S.streak.count);
  setText("side-name", S.user.name);
  setText("side-role", proAccess() ? (trialActive() ? "Member · Free hour" : "Member · Pro") : "Member");
  updateTrialChrome();
  setText("side-avatar", initials(S.user.name));

  const badge = document.getElementById("basket-badge");
  if (badge) {
    badge.textContent = basketCount();
    badge.classList.toggle("hidden", basketCount() === 0);
  }
  const dot = document.getElementById("notif-dot");
  if (dot) dot.classList.toggle("hidden", unreadNotifications() === 0);

  const promo = document.getElementById("side-promo-text");
  if (promo) {
    const ready = RECIPES.filter((r) => matchRecipe(r).ready).length;
    promo.textContent = ready
      ? `${ready} ${ready === 1 ? "recipe is" : "recipes are"} ready to cook right now.`
      : "Let's find dinner in what is already home.";
  }

  const notifPop = document.getElementById("notif-pop");
  if (notifPop) notifPop.innerHTML = notifPopHtml();
  const accountPop = document.getElementById("account-pop");
  if (accountPop) accountPop.innerHTML = accountPopHtml();
  renderLangMenu();
  applyLanguage(document.body);
}

function renderLangMenu() {
  const pop = document.getElementById("lang-pop");
  if (!pop) return;
  pop.innerHTML = `<div class="pop-head"><b>${t("Language")}</b><span class="pop-sub">${t("Choose your language")}</span></div>
    <div class="lang-list">
      ${LANGUAGES.map((l) => `<button class="lang-item ${l.code === currentLang() ? "active" : ""}" data-action="set-lang" data-lang="${l.code}">
        <span class="lang-native">${esc(l.native)}</span>
        <small>${esc(translateIn(l.label, currentLang()))}${hasRecipeVoice(l.code) ? " · " + esc(t("voice")) : ""}</small>
        ${l.code === currentLang() ? icon("check", 14) : ""}
      </button>`).join("")}
    </div>
    <p class="lang-note">Every screen, recipe, step and message switches language right away.</p>`;
}

function setLanguage(code) {
  const meta = LANGUAGES.find((l) => l.code === code);
  if (!meta) return;
  S.lang = code;
  save();
  document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
  // A modal or toast rendered in the old language would keep its words, so rebuild both.
  const modalRoot = document.getElementById("modal-root");
  const openRecipe = UI.openRecipe;
  const hadModal = modalRoot && modalRoot.classList.contains("open");
  if (hadModal) closeModal();
  const toastRoot = document.getElementById("toast-root");
  if (toastRoot) toastRoot.innerHTML = "";
  render();
  if (openRecipe && hadModal) openRecipeModal(openRecipe);
  toast(`${meta.native} · ${translateIn(meta.label, code)}`);
}

function notifPopHtml() {
  if (!S.notifications.length) return `<div class="pop-empty">Nothing new. Go cook something.</div>`;
  return `<div class="pop-head"><b>Notifications</b><button class="link-btn" data-action="mark-all-read">Mark all read</button></div>
    <div class="pop-list">
      ${S.notifications.slice(0, 5).map((n) => `<button class="notif-item ${n.read ? "" : "unread"}" data-action="read-notif" data-id="${n.id}">
        <span class="notif-dot"></span>
        <span><b>${esc(n.title)}</b><small>${esc(n.body)}</small><em>${esc(n.time)}</em></span>
      </button>`).join("")}
    </div>`;
}

function accountPopHtml() {
  const email = (S.account && S.account.email) || S.user.email || "";
  return `<div class="account-head">
      <span class="avatar lg">${esc(initials(S.user.name))}</span>
      <div><b>${esc(S.user.name)}</b><small>${esc(email || "Member")}</small></div>
    </div>
    <div class="account-plan">${trialActive()
      ? `${icon("spark", 14)} Free Pro hour · <b data-trial-clock>${mmss(trialLeft())}</b> left`
      : S.pro
        ? `${icon("check", 14)} Pro member · ${S.plan === "annual" ? "annual" : "monthly"} plan`
        : `${icon("leaf", 14)} Free plan · upgrade any time`}</div>
    <div class="account-menu">
      <button data-action="edit-profile">${icon("edit", 16)} Profile & allergies</button>
      <button data-action="go" data-page="pro">${icon("spark", 16)} ${proAccess() ? "Manage Pro" : "Try Pro free"}</button>
      <button data-action="install-app">${icon("download", 16)} Install app</button>
      <button data-action="go" data-page="about">${icon("info", 16)} About Smart Meal</button>
      <button data-action="reset-demo" class="danger">${icon("trash", 16)} Reset demo data</button>
      <button data-action="logout" class="danger">${icon("arrow", 16)} Log out</button>
    </div>
    <div class="account-foot">${socialLinks(true)}<span>v1.1 · Dec 2026</span></div>`;
}

/* ---------- modals ---------- */

/* ---------- sign in / sign up ---------- */

function authScreen() {
  const mode = UI.authMode === "login" ? "login" : "signup";
  const signup = mode === "signup";
  return `<div class="auth-brand">
    <div class="auth-brand-top">
      <span class="brand-mark">SM</span>
      <div><b>Smart Meal</b><small>Kitchen companion</small></div>
    </div>
    <div class="auth-hero">
      <div class="hero-kicker">THE 6 PM FRIDGE RESCUE</div>
      <h1>Dinner is already <em>in your kitchen.</em></h1>
      <p>Scan what you own, cook it in fifteen minutes, and buy only the bits you are actually missing. Built for hostel kitchens and first apartments.</p>
      <div class="auth-photo">
        <img src="assets/salad.webp" alt="A fresh bowl built from fridge ingredients">
        <div class="auth-float a"><b>15 min</b><span>fridge to plate</span></div>
        <div class="auth-float b"><b>Rs 35</b><span>per plate</span></div>
      </div>
      <div class="auth-quote">
        <span class="avatar sm">RK</span>
        <div><b>Built by The Ascent</b><span>Five founders · Chandigarh Tricity</span></div>
      </div>
    </div>
  </div>
  <div class="auth-panel">
    <div class="auth-card">
      <div class="auth-eyebrow">${signup ? "CREATE YOUR KITCHEN" : "WELCOME BACK"}</div>
      <h2>${signup ? "Start cooking what you already have." : "Pick up where dinner left off."}</h2>
      <p>${signup
        ? "Your name and email are all we need. No password, no verification email, nothing leaves this device."
        : "The same name and email you signed up with on this device."}</p>
      <div class="auth-tabs" role="tablist">
        <button type="button" class="${signup ? "active" : ""}" data-action="auth-tab" data-mode="signup">Create account</button>
        <button type="button" class="${signup ? "" : "active"}" data-action="auth-tab" data-mode="login">Log in</button>
      </div>
      <form class="auth-form" data-form="auth" novalidate>
        <input type="hidden" name="mode" value="${mode}">
        <label class="auth-field"><span>Your name</span>
          <input name="name" placeholder="e.g. Aditi Sharma" autocomplete="name" value="${!signup && S.account ? esc(S.account.name) : ""}" data-autofocus required>
          <small>This is how we greet you across the app.</small>
        </label>
        <label class="auth-field"><span>Email</span>
          <input name="email" type="email" inputmode="email" placeholder="you@college.edu" autocomplete="email" value="${!signup && S.account ? esc(S.account.email) : ""}" required>
        </label>
        <div class="auth-error" id="auth-error" role="alert"></div>
        <button class="btn btn-gold full lg" type="submit">${signup ? "Create my kitchen" : "Log in"} ${icon("arrow", 16)}</button>
        <p class="auth-legal">No password and no email is sent. Your details stay in this browser's storage.</p>
      </form>
      <div class="auth-trust">
        <span>${icon("lock", 13)} On-device only</span>
        <span>${icon("shield", 13)} Allergens flagged</span>
        <span>${icon("spark", 13)} Free Pro hour inside</span>
      </div>
    </div>
  </div>`;
}

function showAuth(mode) {
  const root = document.getElementById("auth-root");
  if (!root) return;
  UI.authMode = mode || (S.account ? "login" : "signup");
  root.innerHTML = authScreen();
  root.hidden = false;
  document.body.classList.add("auth-open");
  document.title = "Smart Meal · Cook from your fridge";
  closeModal();
  document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
  setTimeout(() => {
    const target = root.querySelector("[data-autofocus]");
    if (target) target.focus();
  }, 90);
}

function authError(message) {
  const el = document.getElementById("auth-error");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  el.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function startApp() {
  if (!S.onboarded) location.hash = "#/dashboard";
  const root = document.getElementById("auth-root");
  if (root) { root.hidden = true; root.innerHTML = ""; }
  document.body.classList.remove("auth-open");
  render();
  if (!S.onboarded) setTimeout(openOnboarding, 520);
  startTrialClock();
  updateScrollProgress();
}

function openOnboarding() {
  openModal(`<div class="onboard">
    <div class="onboard-art">
      <span class="onboard-mark">SM</span>
      <div>
        <div class="hero-kicker">WELCOME, ${esc(S.user.name.split(" ")[0].toUpperCase())}</div>
        <h2>Let's set up<br>your kitchen.</h2>
        <p>Three quick answers. You can change all of them later.</p>
      </div>
      <img src="assets/salad.webp" alt="">
    </div>
    <form class="onboard-form" data-form="onboarding">
      <div class="onboard-account">
        <span class="avatar sm">${esc(initials(S.user.name))}</span>
        <div><b>${esc(S.user.name)}</b><small>${esc((S.account && S.account.email) || S.user.email || "Signed in")}</small></div>
      </div>
      <div class="field">
        <span>How do you eat?</span>
        <div class="segmented">
          ${[["veg", "Vegetarian"], ["vegan", "Vegan"], ["non-veg", "Non-veg"]].map(([v, l]) => `<label><input type="radio" name="diet" value="${v}" ${S.user.diet === v ? "checked" : ""}><i>${l}</i></label>`).join("")}
        </div>
      </div>
      <div class="field">
        <span>What are you working on?</span>
        <div class="segmented">
          ${[["lose", "Eat lighter"], ["maintain", "Maintain"], ["gain", "Build muscle"]].map(([v, l]) => `<label><input type="radio" name="goal" value="${v}" ${S.user.goal === v ? "checked" : ""}><i>${l}</i></label>`).join("")}
        </div>
      </div>
      <div class="field">
        <span>Any allergies we should flag?</span>
        <div class="allergen-grid">
          ${ALLERGEN_CHOICES.map((a) => `<label class="allergen-opt">
            <input type="checkbox" name="allergy" value="${a.id}" ${allergyList().includes(a.id) ? "checked" : ""}>
            <span class="allergen-emoji">${a.emoji}</span>
            <span><b>${a.id}</b><small>${a.hint}</small></span>
          </label>`).join("")}
        </div>
        <label class="field custom-allergy-field">
          <span>${icon("plus", 12)} Add your own allergy or intolerance</span>
          <input name="customAllergy" value="${esc(customAllergyList().join(", "))}" placeholder="e.g. mushroom, mustard, lactose, sesame…" autocomplete="off">
          <small class="fine">Separate with commas. Every recipe is checked against these too.</small>
        </label>
      </div>
      <label class="field"><span>Usual budget per meal · <b id="budget-out">Rs ${S.user.budget}</b></span>
        <input type="range" name="budget" min="60" max="250" step="10" value="${S.user.budget}"
          oninput="document.getElementById('budget-out').textContent='Rs '+this.value">
      </label>
      <div class="onboard-actions">
        <button class="btn btn-gold full lg" type="submit">Start cooking ${icon("arrow", 16)}</button>
        <button class="link-btn" type="button" data-action="onboard-skip">Skip for now</button>
      </div>
    </form>
  </div>`, { wide: true });
}

function openRecipeModal(id) {
  const r = recipeById(id);
  if (!r) return;
  UI.openRecipe = id;
  const m = matchRecipe(r);
  const fav = S.favorites.includes(id);
  const allergens = recipeAllergens(r);
  const conflicts = recipeConflicts(r);
  openModal(`<div class="recipe-modal">
    <div class="rm-hero" style="background-image:linear-gradient(90deg, rgba(253,250,241,.97) 0%, rgba(253,250,241,.9) 52%, rgba(253,250,241,.35) 78%, rgba(253,250,241,.08) 100%), url('assets/recipes/${r.id}.jpg')">
      <button class="rm-close icon-btn" data-action="close-modal" aria-label="Close">${icon("x", 18)}</button>
      <div class="rm-hero-art" aria-hidden="true">${r.emoji}</div>
      <div class="rm-hero-copy">
        <div class="kicker">${esc(r.cuisine.toUpperCase())} · ${r.minutes} MIN · Rs ${r.cost}</div>
        <h2>${esc(recipeName(r))}</h2>
        <p>${esc(r.blurb)}</p>
        <div class="rm-pills">
          <span>${r.kcal} kcal</span><span>${r.protein} g protein</span>
          <span>${m.pct}% fridge match</span>
          ${r.diet.map((d) => `<span>${esc(d)}</span>`).join("")}
        </div>
      </div>
    </div>
    <div class="rm-video" id="rm-video">
      <video id="rm-video-el" src="assets/videos/${r.id}.mp4" poster="assets/recipes/${r.id}.jpg" preload="metadata" playsinline></video>
      <button class="rm-video-play" data-action="play-recipe-video" data-id="${id}">
        <span class="play-round">${icon("play", 22)}</span>
        <b>Watch the cook-along</b>
        <span>8 seconds · silent step captions</span>
      </button>
    </div>
    <div class="rm-body">
      <div class="rm-col">
        ${conflicts.length
          ? `<div class="rm-allergen warn">${icon("alert", 15)} <span><b>Contains your allergen: ${conflicts.join(", ")}.</b> Swap it or pick another recipe — we would rather you skip this one.</span></div>`
          : allergens.length
            ? `<div class="rm-allergen">${icon("info", 14)} <span>Contains ${allergens.join(" · ")}. Nothing on your allergy list.</span></div>`
            : `<div class="rm-allergen safe">${icon("check", 14)} <span>No common allergens in this recipe.</span></div>`}
        <div class="rm-section-head"><h3>Ingredients</h3><span>${m.have.length} of ${m.total} in your fridge</span></div>
        <div class="ing-list">
          ${r.ingredients.map((ing) => {
            const have = pantryQty(ing.id) > 0;
            const data = ingredientById(ing.id);
            return `<div class="ing-row ${have ? "have" : "miss"}">
              <span class="ing-state">${have ? icon("check", 13) : icon("plus", 13)}</span>
              <span class="ing-emoji">${data ? data.emoji : "•"}</span>
              <span class="ing-copy"><b>${esc(data ? data.name : ing.id)}</b><small>${esc(ing.qty)}</small></span>
              ${have ? `<span class="ing-have">in fridge</span>` : `<button class="btn btn-ghost xs" data-action="add-basket" data-id="${ing.id}">Add ${rs(data ? data.price : 0)}</button>`}
            </div>`;
          }).join("")}
        </div>
        ${m.missing.length ? `<button class="btn btn-gold full" data-action="add-missing" data-id="${id}">${icon("bag", 16)} Add ${m.missing.length} missing · ${rs(m.missing.reduce((s, x) => s + (ingredientById(x.id) || { price: 0 }).price, 0))}</button>` : `<div class="all-ready">${icon("check", 15)} Everything is already in your kitchen.</div>`}
        <div class="nutrition-mini-grid">
          <div><b>${r.protein}g</b><span>protein</span></div>
          <div><b>${r.carbs}g</b><span>carbs</span></div>
          <div><b>${r.fat}g</b><span>fat</span></div>
          <div><b>${r.kcal}</b><span>kcal</span></div>
        </div>
      </div>
      <div class="rm-col">
        <div class="rm-section-head"><h3>Method</h3><span>${r.minutes} minutes</span></div>
        <ol class="steps">${recipeSteps(r).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <div class="tip-card">${icon("spark", 16)} <span><b>Hostel hack.</b> ${esc(r.tip)}</span></div>
        <button class="btn btn-ghost full ${fav ? "saved" : ""}" data-action="toggle-fav-modal" data-id="${id}">${icon("heart", 16)} ${fav ? "Saved to favourites" : "Save this recipe"}</button>
      </div>
    </div>
    <div class="rm-actions">
      <button class="btn btn-dark lg" data-action="cook" data-id="${id}">${icon("flame", 16)} Cook this · log ${r.kcal} kcal</button>
      <button class="btn btn-gold lg" data-action="voice-open" data-id="${id}">${icon("speaker", 16)} Cook with voice</button>
      <span class="fine">Cooking adds it to today and keeps your streak alive.</span>
    </div>
  </div>`, { wide: true });
}

/* ---------- recipe video ---------- */

function toggleRecipeVideo() {
  const wrap = document.getElementById("rm-video");
  const video = document.getElementById("rm-video-el");
  if (!wrap || !video) return;
  if (video.paused) {
    video.play().then(() => {
      wrap.classList.add("playing");
      video.controls = false;
    }).catch(() => {
      if (typeof toast === "function") toast("This browser blocked the clip. Try the photo instead.", "warn");
    });
  } else {
    video.pause();
    wrap.classList.remove("playing");
  }
}

/* ---------- voice cooking guide ---------- */

function voiceRecipe() {
  return recipeById(UI.voice.recipeId);
}

function voiceLang() {
  return UI.voice.lang || currentLang();
}

function voiceAvailable() {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}

function voiceStepData(recipe, lang) {
  const code = lang || currentLang();
  const data = (typeof I18N_DATA !== "undefined" && I18N_DATA[code]) || {};
  const old = RECIPE_I18N[code] && RECIPE_I18N[code][recipe.id];
  const translatedSteps = recipe.steps.map((s) => data[s] || s);
  const hasNew = code !== "en" && translatedSteps.some((s, i) => s !== recipe.steps[i]);
  return {
    name: data[recipe.name] || (old && old.name) || recipe.name,
    steps: hasNew ? translatedSteps : ((old && old.steps) || recipe.steps),
    blurb: data[recipe.blurb] || (old && old.blurb) || recipe.blurb,
  };
}

function voiceSetStatus(text) {
  const el = document.getElementById("voice-status");
  if (el && el.textContent !== text) el.textContent = text;
}

function voiceClearTimers() {
  if (UI.voice.autoTimer) { clearTimeout(UI.voice.autoTimer); UI.voice.autoTimer = null; }
  if (UI.voice.fallbackTimer) { clearTimeout(UI.voice.fallbackTimer); UI.voice.fallbackTimer = null; }
  if (UI.voice.pendingTimer) { clearTimeout(UI.voice.pendingTimer); UI.voice.pendingTimer = null; }
}

/* Probe which speech engine voices are present; some browsers fill them in late. */
function voiceEngineLabel(lang) {
  if (!voiceAvailable()) return tr("Voice not supported here — tap through the steps");
  const meta = languageMeta(lang);
  const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
  if (!voices.length) return tr("Speech ready · follow the highlighted step");
  const exact = voices.find((v) => v.lang === meta.speech)
    || voices.find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(meta.speech.split("-")[0].toLowerCase()));
  return exact ? `${tr("Voice")}: ${exact.name}` : `${tr("Voice")}: ${meta.native} (${tr("device default")})`;
}

function openVoiceGuide(id) {
  const r = recipeById(id);
  if (!r) return;
  stopSpeaking();
  voiceClearTimers();
  UI.voice = {
    recipeId: id, step: 0, lang: currentLang(), listening: false, recognition: null,
    playing: false, paused: false, auto: true, autoTimer: null, fallbackTimer: null,
    speakToken: 0, reading: false, voiceWarned: false,
  };
  const lang = voiceLang();
  const data = voiceStepData(r, lang);
  const voiceFor = hasRecipeVoice(lang) ? lang : "en";
  const usingNative = voiceFor === "en" || voiceFor === lang;
  openModal(`<div class="voice-modal">
    ${modalHead("VOICE COOKING GUIDE", "Cook with voice", "Hands-free, step-by-step, read aloud in your language.")}
    <div class="voice-shell voice-shell-v2">
      <aside class="voice-recipe">
        <img class="voice-photo" src="assets/recipes/${r.id}.jpg" alt="${esc(recipeName(r))}">
        <div class="voice-recipe-copy">
          <div class="kicker">${esc(r.cuisine.toUpperCase())} · ${r.minutes} MIN · ${r.kcal} KCAL</div>
          <h3 id="voice-recipe-name">${esc(data.name)}</h3>
          <p id="voice-recipe-blurb">${esc(tr(r.blurb))}</p>
        </div>
        <div class="voice-lang-wrap">
          <label for="voice-lang">${icon("globe", 14)} ${t("Language")}</label>
          <select id="voice-lang" data-action="voice-lang-select" aria-label="Voice language">
            ${LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === lang ? "selected" : ""}>${esc(l.native)} · ${esc(translateIn(l.label, currentLang()))}</option>`).join("")}
          </select>
        </div>
        <div class="voice-engine" id="voice-speak-state">${icon("speaker", 14)} ${esc(voiceEngineLabel(voiceFor))}</div>
        <div class="voice-help">
          <span>${icon("mic", 14)} Say “next”, “back”, “repeat”, “pause”, “ingredients” or “stop”.</span>
          <span>${icon("lock", 14)} Voice is generated on your device. Nothing is recorded or uploaded.</span>
        </div>
      </aside>

      <div class="voice-main">
        <div class="voice-step-card">
          <div class="voice-step-top">
            <span>${t("Step")} <b id="voice-step-num">1 / ${data.steps.length}</b></span>
            <span class="voice-speak-state" id="voice-phase">${icon("play", 13)} ${esc(tr("Ready"))}</span>
          </div>
          <div class="voice-progress" aria-hidden="true"><i id="voice-progress-bar" style="width:${Math.round(100 / data.steps.length)}%"></i></div>
          <p class="voice-step-text" id="voice-step-text">${esc(data.steps[0])}</p>
          <div class="voice-dots" id="voice-dots">
            ${data.steps.map((_, i) => `<button class="voice-dot ${i === 0 ? "active" : ""}" data-action="voice-goto" data-step="${i}" aria-label="Step ${i + 1}"></button>`).join("")}
          </div>
          <div class="voice-actions">
            <button class="btn btn-ghost" data-action="voice-prev">${icon("chevron", 15, "flip")} ${t("Previous")}</button>
            <button class="btn btn-gold" data-action="voice-start" id="voice-play-btn">${icon("play", 15)} ${t("Start cooking")}</button>
            <button class="btn btn-ghost" data-action="voice-repeat">${icon("refresh", 15)} ${t("Repeat")}</button>
            <button class="btn btn-dark" data-action="voice-next">${t("Next step")} ${icon("arrow", 15)}</button>
          </div>
          <div class="voice-actions secondary">
            <button class="btn btn-ghost sm" data-action="voice-pause" id="voice-pause-btn">${icon("pause", 14)} ${t("Pause")}</button>
            <button class="btn btn-ghost sm" data-action="voice-ingredients">${icon("utensils", 15)} ${t("Read ingredients")}</button>
            <button class="btn btn-ghost sm" data-action="voice-listen" id="voice-listen-btn">${icon("mic", 15)} ${t("Voice commands")}</button>
            <button class="btn btn-ghost sm" data-action="voice-stop">${icon("stop", 14)} ${t("Stop")}</button>
          </div>
          <label class="voice-auto-row">
            <input type="checkbox" id="voice-auto-toggle" data-action="voice-auto" ${UI.voice.auto ? "checked" : ""}>
            <span>${icon("spark", 13)} ${esc(tr("Hands-free: read the next step automatically"))}</span>
          </label>
          <div class="voice-status" id="voice-status" aria-live="polite">${esc(tr("Tap Start cooking to hear step 1. The screen stays on your step list, so you can also follow along silently."))}</div>
        </div>
        <div class="voice-steps-wrap">
          <div class="voice-steps-head"><b>${t("All steps")}</b><small>${esc(tr("Tap any step to jump and hear it"))}</small></div>
          <ol class="voice-steps" id="voice-step-list">
            ${data.steps.map((s, i) => `<li><button class="voice-step-item ${i === 0 ? "active" : ""}" data-action="voice-goto" data-step="${i}">
              <span class="voice-step-badge">${i + 1}</span><span class="voice-step-copy">${esc(s)}</span>
            </button></li>`).join("")}
          </ol>
        </div>
      </div>
    </div>
  </div>`, { wide: true });
  voiceRender();
  if (!usingNative) voiceSetStatus(tr("Steps for this language are read in English for now."));
}

function voiceRender(message) {
  const r = voiceRecipe();
  if (!r) return;
  const lang = voiceLang();
  const data = voiceStepData(r, lang);
  const i = clamp(UI.voice.step, 0, data.steps.length - 1);
  UI.voice.step = i;
  const total = data.steps.length;
  const nameEl = document.getElementById("voice-recipe-name");
  if (nameEl) nameEl.textContent = data.name;
  const blurbEl = document.getElementById("voice-recipe-blurb");
  if (blurbEl) blurbEl.textContent = tr(data.blurb);
  const num = document.getElementById("voice-step-num");
  if (num) num.textContent = `${i + 1} / ${total}`;
  const text = document.getElementById("voice-step-text");
  if (text) text.textContent = data.steps[i];
  const bar = document.getElementById("voice-progress-bar");
  if (bar) bar.style.width = `${Math.round(((i + 1) / total) * 100)}%`;
  document.querySelectorAll("#voice-dots .voice-dot").forEach((dot, idx) => dot.classList.toggle("active", idx === i));
  document.querySelectorAll("#voice-step-list .voice-step-item").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === i);
    btn.classList.toggle("done", idx < i);
    if (idx === i) btn.setAttribute("aria-current", "step"); else btn.removeAttribute("aria-current");
  });
  const sel = document.getElementById("voice-lang");
  if (sel) sel.value = lang;
  const voiceFor = hasRecipeVoice(lang) ? lang : "en";
  const state = document.getElementById("voice-speak-state");
  if (state) state.innerHTML = `${icon("speaker", 14)} ${esc(voiceEngineLabel(voiceFor))}`;
  const playBtn = document.getElementById("voice-play-btn");
  const playing = Boolean(UI.voice.playing);
  const paused = Boolean(UI.voice.paused);
  if (playBtn) {
    playBtn.innerHTML = playing && !paused
      ? `${icon("pause", 15)} ${t("Pause")}`
      : paused ? `${icon("play", 15)} ${t("Resume")}` : `${icon("play", 15)} ${t("Start cooking")}`;
  }
  const pauseBtn = document.getElementById("voice-pause-btn");
  if (pauseBtn) pauseBtn.classList.toggle("hidden", !playing);
  const phase = document.getElementById("voice-phase");
  if (phase) {
    const label = playing && !paused ? tr("Speaking") : playing && paused ? tr("Paused") : tr("Ready");
    phase.innerHTML = `${icon(playing && !paused ? "speaker" : playing && paused ? "pause" : "play", 13)} ${esc(label)}`;
  }
  if (message !== undefined) voiceSetStatus(message);
}

function voiceArmFallback(token, spoken) {
  if (UI.voice.fallbackTimer) clearTimeout(UI.voice.fallbackTimer);
  const ms = Math.min(18000, Math.max(4500, String(spoken).split(/\s+/).length * 420 + 1600));
  UI.voice.fallbackTimer = setTimeout(() => {
    if (token === UI.voice.speakToken && UI.voice.playing && !UI.voice.paused) voiceOnSpeechEnd();
  }, ms);
}

function voiceSpeakCurrent(opts = {}) {
  const r = voiceRecipe();
  if (!r) return;
  const lang = voiceLang();
  const data = voiceStepData(r, lang);
  const i = clamp(UI.voice.step, 0, data.steps.length - 1);
  const voiceFor = hasRecipeVoice(lang) ? lang : "en";
  const spokenData = voiceStepData(r, voiceFor);
  const stepWord = (I18N[voiceFor] && I18N[voiceFor]["Step"]) || tr("Step");
  const spoken = opts.text || `${spokenData.name}. ${stepWord} ${i + 1}. ${spokenData.steps[i]}`;
  const token = ++UI.voice.speakToken;
  voiceClearTimers();
  UI.voice.playing = true;
  UI.voice.paused = false;
  UI.voice.reading = Boolean(opts.reading);
  voiceRender();
  voiceSetStatus(opts.status || tr(opts.reading ? "Reading ingredients…" : "Speaking…"));
  if (voiceAvailable()) {
    try {
      const meta = languageMeta(voiceFor);
      const utter = new SpeechSynthesisUtterance(spoken);
      utter.lang = meta.speech;
      utter.rate = opts.rate || 0.93;
      utter.pitch = 1;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const match = voices.find((v) => v.lang === meta.speech)
        || voices.find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(meta.speech.split("-")[0].toLowerCase()));
      if (match) utter.voice = match;
      utter.onend = () => { if (token === UI.voice.speakToken) voiceOnSpeechEnd(); };
      utter.onerror = () => {
        if (token !== UI.voice.speakToken) return;
        if (!UI.voice.voiceWarned) {
          UI.voice.voiceWarned = true;
          toast(tr("Voice audio is unavailable here — follow the highlighted steps."), "warn");
        }
        voiceOnSpeechEnd();
      };
      try { window.speechSynthesis.cancel(); } catch (e) {}
      // Wait one beat after cancel(): Chrome silently drops utterances queued in the same tick.
      UI.voice.pendingTimer = setTimeout(() => {
        if (token !== UI.voice.speakToken) return;
        UI.voice.pendingTimer = null;
        try {
          if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          window.speechSynthesis.speak(utter);
          // Some desktop voices load lazily; if nothing starts, fall through after the fallback.
        } catch (err) {
          voiceOnSpeechEnd();
        }
      }, 90);
    } catch (err) {
      voiceArmFallback(token, spoken);
    }
  }
  voiceArmFallback(token, spoken);
}

function voiceOnSpeechEnd() {
  if (UI.voice.fallbackTimer) { clearTimeout(UI.voice.fallbackTimer); UI.voice.fallbackTimer = null; }
  if (!UI.voice.playing) { voiceRender(); return; }
  if (UI.voice.paused) return;
  if (UI.voice.reading) {
    UI.voice.reading = false;
    UI.voice.playing = false;
    voiceClearTimers();
    voiceRender(tr("Ingredients done. Tap Start cooking or Next step to continue."));
    return;
  }
  const r = voiceRecipe();
  if (!r) return;
  const data = voiceStepData(r, voiceLang());
  if (!UI.voice.auto) {
    UI.voice.playing = false;
    voiceClearTimers();
    voiceRender(tr("Step done. Tap Next step when you are ready."));
    return;
  }
  if (UI.voice.step < data.steps.length - 1) {
    voiceSetStatus(tr("Nice. Next step coming up…"));
    UI.voice.autoTimer = setTimeout(() => {
      if (!UI.voice.playing || UI.voice.paused) return;
      UI.voice.step += 1;
      voiceRender();
      voiceSpeakCurrent();
    }, 1100);
  } else {
    UI.voice.playing = false;
    voiceClearTimers();
    voiceRender(tr("That was the last step. Dinner is ready!"));
    celebrate();
    toast(tr("Voice guide finished. Enjoy your meal!"));
  }
}

function voiceStart() {
  const r = voiceRecipe();
  if (!r) return;
  if (UI.voice.playing) { voiceTogglePause(); return; }
  UI.voice.step = 0;
  voiceRender();
  voiceSpeakCurrent();
}

function voiceTogglePause() {
  const r = voiceRecipe();
  if (!r) return;
  if (!UI.voice.playing) { voiceStart(); return; }
  if (UI.voice.paused) {
    UI.voice.paused = false;
    try { if (voiceAvailable() && window.speechSynthesis.paused) window.speechSynthesis.resume(); } catch (err) {}
    if (UI.voice.fallbackTimer) clearTimeout(UI.voice.fallbackTimer);
    voiceSetStatus(tr("Speaking…"));
    voiceRender();
    // Re-arm the silent fallback so guided steps keep moving even if audio is muted.
    const lang = voiceLang();
    const data = voiceStepData(r, lang);
    const i = clamp(UI.voice.step, 0, data.steps.length - 1);
    const voiceFor = hasRecipeVoice(lang) ? lang : "en";
    const sd = voiceStepData(r, voiceFor);
    voiceArmFallback(UI.voice.speakToken, `${sd.name}. ${sd.steps[i]}`);
  } else {
    UI.voice.paused = true;
    if (UI.voice.fallbackTimer) { clearTimeout(UI.voice.fallbackTimer); UI.voice.fallbackTimer = null; }
    try { if (voiceAvailable()) window.speechSynthesis.pause(); } catch (err) {}
    voiceRender(tr("Paused."));
  }
}

function voiceNext() {
  const r = voiceRecipe();
  if (!r) return;
  const data = voiceStepData(r, voiceLang());
  if (UI.voice.step >= data.steps.length - 1) {
    voiceStop();
    voiceSetStatus(tr("That was the last step. Dinner is ready!"));
    return;
  }
  UI.voice.step += 1;
  voiceRender();
  voiceSpeakCurrent();
}

function voicePrev() {
  if (!voiceRecipe()) return;
  if (UI.voice.step <= 0) { voiceSpeakCurrent(); return; }
  UI.voice.step -= 1;
  voiceRender();
  voiceSpeakCurrent();
}

function voiceGoto(step) {
  const r = voiceRecipe();
  if (!r) return;
  const data = voiceStepData(r, voiceLang());
  UI.voice.step = clamp(Number(step) || 0, 0, data.steps.length - 1);
  voiceRender();
  voiceSpeakCurrent();
}

function voiceReadIngredients() {
  const r = voiceRecipe();
  if (!r) return;
  const lang = voiceLang();
  const voiceFor = hasRecipeVoice(lang) ? lang : "en";
  const data = voiceStepData(r, voiceFor);
  const word = (I18N[voiceFor] && I18N[voiceFor]["Ingredients"]) || t("Ingredients") || "Ingredients";
  const items = r.ingredients.map((ing) => {
    const info = ingredientById(ing.id);
    const name = info ? translateIn(info.name, voiceFor) : ing.id;
    return `${name}, ${ing.qty}`;
  }).join(". ");
  const line = tr("You need") + ": " + items + ".";
  UI.voice.step = 0;
  voiceSpeakCurrent({ text: `${data.name}. ${word}. ${line}`, reading: true, status: tr("Reading ingredients…") });
}

function voiceStop() {
  voiceClearTimers();
  UI.voice.speakToken = (UI.voice.speakToken || 0) + 1;
  stopSpeaking();
  const rec = UI.voice.recognition;
  if (rec) { try { rec.stop(); } catch (err) {} UI.voice.recognition = null; }
  UI.voice.listening = false;
  UI.voice.playing = false;
  UI.voice.paused = false;
  UI.voice.reading = false;
  const btn = document.getElementById("voice-listen-btn");
  if (btn) btn.classList.remove("listening");
  voiceRender(tr("Stopped."));
}

function voiceListen() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast(tr("Voice commands need Chrome or Edge. The step buttons still work."), "warn");
    voiceSetStatus(tr("Voice commands need Chrome or Edge. The step buttons still work."));
    return;
  }
  if (UI.voice.listening) { voiceStop(); return; }
  const rec = new SR();
  rec.lang = languageMeta(voiceLang()).speech;
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.continuous = false;
  UI.voice.recognition = rec;
  UI.voice.listening = true;
  voiceSetStatus(t("Listening…"));
  const btn = document.getElementById("voice-listen-btn");
  if (btn) btn.classList.add("listening");
  rec.onresult = (event) => {
    const said = String(event.results[0][0].transcript || "").toLowerCase();
    if (/(next|forward|अगला|अगले|ਅਗਲਾ|पुढचा|পরের|அடுத்த|తదుపరి|આગળ|ಮುಂದಿನ|അടുത്ത|اگلا|siguiente)/.test(said)) voiceNext();
    else if (/(back|previous|पिछला|ਪਿਛਲਾ|मागचा|আগের|முந்தைய|గత|પાછળ|ಹಿಂದಿನ|മുൻപത്തെ|پچھلا|anterior)/.test(said)) voicePrev();
    else if (/(repeat|again|फिर|दोबारा|ਦੁਬਾਰਾ|पुन्हा|আবার|மீண்டும்|పునరావృతం|ફરી|ಪುನರಾವರ್ತಿಸಿ|ആവർത്തിക്കുക|دہرائیں|repetir)/.test(said)) voiceSpeakCurrent();
    else if (/(pause|रोक|रुको|ਰੋਕ|थांब|থাম|நிறுத்த|ఆపు|થોભો|ವಿರಾಮ|നിർത്ത|روکو|pausa)/.test(said)) voiceTogglePause();
    else if (/(stop|बंद|ਰੋਕੋ|थांबा|বন্ধ|நிறுத்து|నిలిపివేయి|બંધ|ನಿಲ್ಲಿಸಿ|അവസാനിപ്പിക്കുക|بند|detener)/.test(said)) voiceStop();
    else if (/(ingredient|सामग्री|ਸਮੱਗਰੀ|साहित्य|উপকরণ|பொருட்கள்|పదార్థాలు|સામગ્રી|ಪದಾರ್ಥ|ചേരുവ|اجزاء|ingredientes)/.test(said)) voiceReadIngredients();
    else if (/(start|शुरू|ਸ਼ੁਰੂ|सुरु|শুরু|தொடங்கு|ప్రారంభ|શરૂ|ಪ್ರಾರಂಭ|തുടങ്ങുക|شروع|empezar)/.test(said)) voiceStart();
    else voiceSetStatus(`${t("Heard")} “${said}”. ${tr("Try next, back, pause, repeat or stop.")}`);
  };
  rec.onerror = () => {
    UI.voice.listening = false;
    if (btn) btn.classList.remove("listening");
    voiceSetStatus(tr("Microphone permission was not granted."));
  };
  rec.onend = () => { UI.voice.listening = false; if (btn) btn.classList.remove("listening"); };
  try { rec.start(); } catch (err) { UI.voice.listening = false; voiceSetStatus(tr("Could not start the microphone.")); }
}

function stopVoiceGuide() {
  voiceClearTimers();
  if (UI.voice) {
    UI.voice.speakToken = (UI.voice.speakToken || 0) + 1;
    UI.voice.playing = false;
    UI.voice.paused = false;
    UI.voice.reading = false;
  }
  stopSpeaking();
  const rec = UI.voice && UI.voice.recognition;
  if (rec) { try { rec.stop(); } catch (err) {} }
  if (UI.voice) { UI.voice.recognition = null; UI.voice.listening = false; }
}

/* ---------- Pro kitchen report & grocery export ---------- */

function kitchenStats() {
  const week = weekKcal();
  const weekKcalTotal = week.reduce((s, w) => s + w.kcal, 0);
  const daysCooked = week.filter((w) => w.kcal > 0).length;
  const totals = macroTotals();
  const tg = targets();
  const counts = {};
  week.forEach((w) => {
    S.meals.filter((m) => m.date === w.date).forEach((m) => { counts[m.recipeId] = (counts[m.recipeId] || 0) + 1; });
  });
  const topId = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const topRecipe = topId ? (recipeById(topId) || { name: topId, emoji: "🍽" }) : null;
  const weekMeals = S.meals.filter((m) => week.some((w) => w.date === m.date));
  const avgCost = weekMeals.length ? Math.round(weekMeals.reduce((s, m) => s + ((recipeById(m.recipeId) || {}).cost || 45), 0) / weekMeals.length) : 0;
  const deliveryCost = 250;
  const saved = weekMeals.length ? Math.max(0, weekMeals.reduce((s, m) => s + Math.max(0, deliveryCost - ((recipeById(m.recipeId) || {}).cost || 45)), 0)) : 0;
  const avgKcal = Math.round(weekKcalTotal / 7);
  const avgProtein = Math.round(weekMeals.reduce((s, m) => s + (m.protein || 0), 0) / 7);
  const max = Math.max(2400, tg.kcal + 300, ...week.map((w) => w.kcal));
  const coverage = Math.round(RECIPES.reduce((s, r) => s + matchRecipe(r).pct, 0) / RECIPES.length);
  return { week, weekKcalTotal, daysCooked, totals, tg, topRecipe, weekMeals, avgCost, saved, avgKcal, avgProtein, max, coverage };
}

function groceryRows() {
  const lines = basketLines();
  if (lines.length) {
    return lines.map((l) => ({
      name: l.ing.name, qty: l.qty, unit: l.ing.unit || "portion",
      price: l.ing.price * l.qty, partner: partnerFor(l.ing.id), source: "Basket",
    }));
  }
  return missingFrequency().map(({ ing, count }) => ({
    name: ing.name, qty: 1, unit: ing.unit || "portion", price: ing.price, partner: partnerFor(ing.id), source: `Missing for ${count} recipes`,
  }));
}

function exportGroceryCsv() {
  if (!proAccess()) {
    toast("Grocery list export is a Pro feature.", "warn");
    navigate("pro");
    return;
  }
  const rows = groceryRows();
  if (!rows.length) { toast("Your fridge covers every recipe — nothing to shop for.", "ok"); return; }
  const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const header = ["Ingredient", "Quantity", "Unit", "Est. price (INR)", "Partner", "Why"];
  const csv = [header, ...rows.map((r) => [r.name, r.qty, r.unit, r.price, r.partner, r.source])]
    .map((line) => line.map(cell).join(",")).join("\r\n");
  try {
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smart-meal-grocery-list.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 400);
    toast(`Grocery list exported — ${rows.length} ${rows.length === 1 ? "item" : "items"}.`);
  } catch (err) {
    copyText(rows.map((r) => `${r.name} — ${r.qty} ${r.unit}`).join("\n"), "Grocery list copied to clipboard.");
  }
}

function openKitchenReport() {
  if (!proAccess()) {
    toast("The weekly kitchen report is a Pro feature.", "warn");
    navigate("pro");
    return;
  }
  const k = kitchenStats();
  const proteinPct = Math.min(100, Math.round((k.avgProtein / Math.max(1, k.tg.protein)) * 100));
  const kcalPct = Math.round((k.avgKcal / Math.max(1, k.tg.kcal)) * 100);
  openModal(`${modalHead("PRO · KITCHEN REPORT", "Your week in numbers", "Computed live from the meals, fridge and basket on this device.")}
    <div class="report-modal">
      <div class="report-kpis">
        <div><span>Avg kcal / day</span><b>${k.avgKcal}</b><small>${kcalPct}% of ${k.tg.kcal} target</small></div>
        <div><span>Avg protein / day</span><b>${k.avgProtein} g</b><small>${proteinPct}% of ${k.tg.protein} g target</small></div>
        <div><span>Days cooked</span><b>${k.daysCooked}/7</b><small>streak ${S.streak.count} days</small></div>
        <div><span>Est. saved vs delivery</span><b>${rs(k.saved)}</b><small>this week</small></div>
      </div>
      <section class="report-section">
        <div class="report-head"><b>Calories over 7 days</b><span>Target ${k.tg.kcal} kcal</span></div>
        <div class="week-chart compact">
          <div class="week-target" style="bottom:${Math.round((k.tg.kcal / k.max) * 100)}%"><span>${k.tg.kcal}</span></div>
          ${k.week.map((w) => `<div class="week-col">
            <div class="week-bar-wrap"><i class="${w.kcal > k.tg.kcal ? "over" : ""}" style="height:${clamp(Math.round((w.kcal / k.max) * 100), 3, 100)}%"></i></div>
            <span>${w.label}</span>
          </div>`).join("")}
        </div>
      </section>
      <section class="report-section report-two">
        <div class="report-tile"><span>Most cooked</span><b>${k.topRecipe ? `${k.topRecipe.emoji} ${esc(tr(k.topRecipe.name))}` : "Nothing yet"}</b><small>${k.weekMeals.length} meals logged this week</small></div>
        <div class="report-tile"><span>Fridge coverage</span><b>${k.coverage}%</b><small>average recipe match from your pantry</small></div>
        <div class="report-tile"><span>Avg plate cost</span><b>${k.weekMeals.length ? rs(k.avgCost) : "—"}</b><small>vs Rs 250 delivery</small></div>
        <div class="report-tile"><span>Pantry items</span><b>${S.pantry.length}</b><small>${S.pantry.filter((p) => (ingredientById(p.id) || {}).custom).length} custom</small></div>
      </section>
      <div class="report-actions">
        <button class="btn btn-gold" type="button" data-action="export-grocery">${icon("download", 16)} Export grocery list (CSV)</button>
        <button class="btn btn-ghost" type="button" data-action="edit-targets">${icon("spark", 15)} Edit macro targets</button>
        <button class="btn btn-ghost" type="button" data-action="close-modal">${t("Close")}</button>
      </div>
    </div>`);
}

function openMacroTargetsModal() {
  if (!proAccess()) {
    toast("Custom macro targets are part of Pro. Try the free hour.", "warn");
    navigate("pro");
    return;
  }
  const t0 = targets();
  openModal(`${modalHead("PRO · NUTRITION", "Your macro targets", "Set your own daily numbers. Every ring, bar and report follows them.")}
    <form data-form="macro-targets" class="stack">
      <div class="two-col">
        <label class="field"><span>Calories (kcal)</span><input type="number" name="kcal" min="800" max="5000" step="10" value="${t0.kcal}" required data-autofocus></label>
        <label class="field"><span>Protein (g)</span><input type="number" name="protein" min="20" max="400" step="1" value="${t0.protein}" required></label>
        <label class="field"><span>Carbs (g)</span><input type="number" name="carbs" min="30" max="700" step="1" value="${t0.carbs}" required></label>
        <label class="field"><span>Fat (g)</span><input type="number" name="fat" min="10" max="250" step="1" value="${t0.fat}" required></label>
      </div>
      <p class="fine">${icon("info", 13)} These are your own targets, not medical advice. Leave goal-based numbers by resetting.</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-action="reset-targets">Reset to goal</button>
        <button class="btn btn-ghost" type="button" data-action="close-modal">${t("Cancel")}</button>
        <button class="btn btn-dark" type="submit">Save targets</button>
      </div>
    </form>`);
}

/* ---------- checkout ---------- */

function checkoutPrice(billing) { return billing === "annual" ? 899 : 99; }
function checkoutRenewal(billing) {
  const d = new Date();
  if (billing === "annual") d.setFullYear(d.getFullYear() + 1);
  else d.setMonth(d.getMonth() + 1);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function cardBrand(number) {
  const n = String(number).replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^5[1-5]/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "Amex";
  if (/^6/.test(n)) return "RuPay";
  return "Card";
}
function savedPaymentMethod() {
  return S.paymentMethods.find((m) => m.default) || S.paymentMethods[0] || null;
}

function openUpgradeModal(billing = "monthly", startStep = "plan") {
  const saved = savedPaymentMethod();
  UI.checkout = {
    billing,
    step: startStep,
    method: saved ? saved.type : "upi",
    draft: startStep === "pay" && saved ? saved : null,
    invoice: null,
  };
  renderCheckoutModal();
}

function checkoutStepper(step) {
  const idx = step === "plan" ? 0 : step === "method" ? 1 : 2;
  return `<div class="checkout-steps">
    ${[["Plan", "Choose a plan"], ["Payment", "Add a method"], ["Review", "Confirm"]].map(([label, sub], i) => `
      <div class="checkout-step ${i === idx ? "current" : ""} ${i < idx ? "done" : ""}">
        <span>${i < idx ? icon("check", 12) : i + 1}</span>
        <div><b>${label}</b><small>${sub}</small></div>
      </div>`).join("")}
  </div>`;
}

function checkoutSummary(billing, method) {
  return `<div class="checkout-summary">
    <div><span>Smart Meal Pro · ${billing === "annual" ? "annual" : "monthly"}</span><b>${rs(checkoutPrice(billing))}</b></div>
    <div><span>Taxes</span><b>Included</b></div>
    ${method ? `<div><span>Paying with</span><b>${esc(paymentLabel(method))}</b></div>` : ""}
    <div class="checkout-total"><span>Due today</span><b>${rs(checkoutPrice(billing))}</b></div>
  </div>`;
}

function upiFields() {
  const app = UI.checkout.upiApp || "gpay";
  return `<div class="pay-block">
    <span class="pay-label">Choose your UPI app</span>
    <div class="upi-apps">
      ${UPI_APPS.map((a) => `<label class="upi-app ${app === a.id ? "active" : ""}">
        <input type="radio" name="upiApp" value="${a.id}" ${app === a.id ? "checked" : ""}>
        <span class="upi-logo upi-${a.tone}">${esc(a.short)}</span>
        <span>${esc(a.name)}</span>
      </label>`).join("")}
    </div>
    <label class="field"><span>UPI ID</span>
      <input name="vpa" placeholder="yourname@okhdfcbank" autocomplete="off" spellcheck="false" data-autofocus>
    </label>
    <p class="pay-hint">${icon("shield", 13)} A collect request will appear in your UPI app. Approve it to activate Pro.</p>
  </div>`;
}

function cardFields() {
  return `<div class="pay-block">
    <label class="field"><span>Card number</span>
      <input name="cardNumber" inputmode="numeric" placeholder="4111 1111 1111 1111" maxlength="19" autocomplete="cc-number" data-autofocus>
    </label>
    <div class="two-col">
      <label class="field"><span>Expiry</span>
        <input name="expiry" inputmode="numeric" placeholder="MM/YY" maxlength="5" autocomplete="cc-exp">
      </label>
      <label class="field"><span>CVV</span>
        <input name="cvv" inputmode="numeric" placeholder="123" maxlength="4" autocomplete="cc-csc" type="password">
      </label>
    </div>
    <label class="field"><span>Name on card</span>
      <input name="cardName" placeholder="${esc(S.user.name)}" autocomplete="cc-name">
    </label>
    <p class="pay-hint">${icon("lock", 13)} Card details are tokenised. Smart Meal never stores the full number.</p>
  </div>`;
}

function netbankingFields() {
  return `<div class="pay-block">
    <label class="field"><span>Choose your bank</span>
      <select name="bank" data-autofocus>
        <option value="">Select a bank</option>
        ${BANKS.map((b) => `<option>${esc(b)}</option>`).join("")}
      </select>
    </label>
    <p class="pay-hint">${icon("bank", 13)} You will be redirected to your bank to approve a one-time mandate.</p>
  </div>`;
}

function renderCheckoutModal() {
  const c = UI.checkout;
  if (!c) return;
  const price = checkoutPrice(c.billing);
  const saved = savedPaymentMethod();
  let body = "";

  if (c.step === "plan") {
    body = `${modalHead("SMART MEAL PRO", "Pick your plan.", "Unlimited rescues, full nutrition and priority support.")}
      ${checkoutStepper(c.step)}
      <div class="checkout-body">
        <div class="checkout-plans">
          ${[["monthly", "Monthly", 99, "Cancel anytime", "Flexible"], ["annual", "Annual", 899, "Save 24% · Rs 75/month", "Best value"]].map(([id, name, amt, note, tag]) => `
            <button class="checkout-plan ${c.billing === id ? "active" : ""}" data-action="checkout-billing" data-billing="${id}">
              <span class="checkout-plan-top"><b>${name}</b><em>${tag}</em></span>
              <strong>Rs ${amt}<small>/${id === "annual" ? "year" : "month"}</small></strong>
              <span class="checkout-plan-note">${note}</span>
              <span class="checkout-radio">${c.billing === id ? icon("check", 12) : ""}</span>
            </button>`).join("")}
        </div>
        <div class="checkout-perks">
          ${[["♾️", "Unlimited fridge rescues"], ["📊", "Macros + nutritionist notes"], ["🛒", "Free partner delivery"], ["⚡", "Priority support under 45 min"]].map(([e, t]) => `<span><i>${e}</i>${t}</span>`).join("")}
        </div>
        ${checkoutSummary(c.billing)}
        <p class="pay-hint">${icon("refresh", 13)} Renews ${esc(checkoutRenewal(c.billing))}. Cancel in one tap before renewal.</p>
        <div class="checkout-actions">
          <button class="btn btn-gold full lg" data-action="checkout-next">Continue to payment ${icon("arrow", 16)}</button>
          <button class="btn btn-ghost full" data-action="close-modal">Not now</button>
        </div>
      </div>`;
  }

  if (c.step === "method") {
    body = `${modalHead("PAYMENT", "How would you like to pay?", `${rs(price)} for Smart Meal Pro · ${c.billing === "annual" ? "annual" : "monthly"} plan`)}
      ${checkoutStepper(c.step)}
      <div class="checkout-body">
        <div class="pay-tabs">
          ${[["upi", "UPI", "upi"], ["card", "Card", "card"], ["netbanking", "Net banking", "bank"]].map(([id, label, ic]) => `
            <button class="${c.method === id ? "active" : ""}" data-action="checkout-method" data-method="${id}">${icon(ic, 16)} ${label}</button>`).join("")}
        </div>
        ${saved && c.method === saved.type ? `<div class="saved-method">
          <span>${icon(paymentIconName(saved), 16)}</span>
          <div><b>Use saved method</b><small>${esc(paymentLabel(saved))}</small></div>
          <button class="btn btn-ghost sm" type="button" data-action="checkout-use-saved">Use</button>
        </div>` : ""}
        <form data-form="checkout-method">
          ${c.method === "upi" ? upiFields() : c.method === "card" ? cardFields() : netbankingFields()}
          ${checkoutSummary(c.billing)}
          <div class="checkout-actions">
            <button class="btn btn-gold full lg" type="submit">Continue to review ${icon("arrow", 16)}</button>
            <button class="btn btn-ghost full" type="button" data-action="checkout-back">Back to plans</button>
          </div>
        </form>
        <p class="pay-hint center">${icon("lock", 13)} 256-bit encrypted · PCI-DSS compliant · No hidden charges</p>
      </div>`;
  }

  if (c.step === "pay") {
    body = `${modalHead("REVIEW & PAY", "One last look.", "Confirm the plan and payment method below.")}
      ${checkoutStepper(c.step)}
      <div class="checkout-body">
        ${checkoutSummary(c.billing, c.draft)}
        <div class="review-lines">
          <div><span>Renews on</span><b>${esc(checkoutRenewal(c.billing))}</b></div>
          <div><span>Method</span><b>${esc(paymentLabel(c.draft))}</b></div>
          <div><span>Invoice to</span><b>${esc(S.user.name)}</b></div>
        </div>
        <div class="checkout-actions">
          <button class="btn btn-gold full lg" data-action="checkout-pay">${icon("lock", 16)} Pay ${rs(price)} securely</button>
          <button class="btn btn-ghost full" data-action="checkout-back">Change payment method</button>
        </div>
        <p class="pay-hint center">${icon("shield", 13)} You can cancel anytime from the Pro page.</p>
      </div>`;
  }

  if (c.step === "processing") {
    body = `${checkoutStepper(c.step)}
      <div class="checkout-body">
        <div class="checkout-processing">
          <div class="pay-spinner"></div>
          <h3>Confirming your payment…</h3>
          <p>${c.draft && c.draft.type === "upi" ? `Approve the collect request in ${esc(c.draft.provider)}.` : "Talking to your bank. Do not close this window."}</p>
          <div class="pay-progress"><i></i></div>
          <div class="processing-steps">
            <span>${icon("check", 12)} Payment method verified</span>
            <span>${icon("check", 12)} Amount authorised</span>
            <span class="pending">${icon("refresh", 12)} Activating Pro</span>
          </div>
        </div>
      </div>`;
  }

  if (c.step === "done") {
    const inv = c.invoice || {};
    body = `${modalHead("PAYMENT SUCCESSFUL", "You're on Pro.", "Unlimited rescues are live right now.")}
      <div class="checkout-body">
        <div class="checkout-success">
          <span class="checkout-success-icon">${icon("check", 32)}</span>
          <div class="receipt">
            <div class="receipt-top"><span>SMART MEAL PRO</span><b>PAID</b></div>
            <div class="receipt-row"><span>Invoice</span><b>${esc(inv.id || "")}</b></div>
            <div class="receipt-row"><span>Plan</span><b>${c.billing === "annual" ? "Annual · Rs 899" : "Monthly · Rs 99"}</b></div>
            <div class="receipt-row"><span>Method</span><b>${esc(paymentLabel(c.draft))}</b></div>
            <div class="receipt-row"><span>Date</span><b>${esc(inv.date || "")}</b></div>
            <div class="receipt-total"><span>Total paid</span><b>${rs(inv.amount || price)}</b></div>
          </div>
          <div class="checkout-actions">
            <button class="btn btn-gold full lg" data-action="checkout-finish">Start cooking ${icon("arrow", 16)}</button>
            <button class="btn btn-ghost full" data-action="checkout-view-pro">View my membership</button>
          </div>
          <p class="pay-hint center">A receipt has been added to your Pro page.</p>
        </div>
      </div>`;
  }

  openModal(`<div class="checkout-modal">${body}</div>`, { wide: true });
}

function validateCheckoutMethod(data) {
  const c = UI.checkout;
  if (c.method === "upi") {
    const vpa = String(data.get("vpa") || "").trim().toLowerCase();
    if (!/^[a-z0-9._-]{2,}@[a-z]{2,}$/.test(vpa)) return { error: "Enter a valid UPI ID, like raman@okhdfcbank." };
    const app = UPI_APPS.find((a) => a.id === String(data.get("upiApp"))) || UPI_APPS[0];
    return { method: { type: "upi", provider: app.name, app: app.id, vpa } };
  }
  if (c.method === "card") {
    const digits = String(data.get("cardNumber") || "").replace(/\D/g, "");
    if (digits.length < 15 || digits.length > 16) return { error: "Enter a valid 16-digit card number." };
    const expiry = String(data.get("expiry") || "").trim();
    const match = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!match) return { error: "Expiry should be MM/YY." };
    const now = new Date();
    const exp = new Date(2000 + Number(match[2]), Number(match[1]), 1);
    if (exp < new Date(now.getFullYear(), now.getMonth(), 1)) return { error: "That card has expired." };
    const cvv = String(data.get("cvv") || "").trim();
    if (!/^\d{3,4}$/.test(cvv)) return { error: "CVV should be 3 or 4 digits." };
    const name = String(data.get("cardName") || "").trim();
    if (name.length < 2) return { error: "Add the name printed on the card." };
    return { method: { type: "card", brand: cardBrand(digits), last4: digits.slice(-4), name } };
  }
  const bank = String(data.get("bank") || "").trim();
  if (!bank) return { error: "Choose your bank to continue." };
  return { method: { type: "netbanking", bank } };
}

function finishCheckout() {
  const c = UI.checkout;
  if (!c || c.step !== "processing") return;
  const amount = checkoutPrice(c.billing);
  const method = { ...c.draft, id: uid("PM"), default: true };
  S.paymentMethods.forEach((m) => { m.default = false; });
  const signature = paymentLabel(method);
  const existing = S.paymentMethods.find((m) => paymentLabel(m) === signature);
  if (existing) {
    existing.default = true;
  } else {
    S.paymentMethods.unshift(method);
  }
  const invoice = {
    id: uid("INV"), date: prettyDate(), amount,
    plan: c.billing, method: signature, status: "Paid",
  };
  S.invoices.push(invoice);
  S.pro = true;
  S.plan = c.billing;
  notify("Welcome to Pro", `${c.billing === "annual" ? "Annual" : "Monthly"} plan · ${rs(amount)} paid via ${signature}`, "spark");
  save();
  c.step = "done";
  c.invoice = invoice;
  c.draft = method;
  renderCheckoutModal();
  celebrate();
  toast("Pro unlocked. Unlimited rescues are live.");
}

/* ---------- kitchen concierge ---------- */

function conciergeReply(text) {
  const t = text.toLowerCase();
  const best = topMatches(1)[0];
  const ready = RECIPES.filter((r) => matchRecipe(r).ready).length;
  if (/paneer/.test(t)) {
    return "Paneer Bhurji Bowl is your quickest win: 15 minutes, Rs 70, and you already have paneer, onion and tomato. Want me to open it?";
  }
  if (/pro|subscription|worth|price/.test(t)) {
    return "Pro is Rs 99/month or Rs 899/year. It covers unlimited rescues, macros and nutritionist notes, free partner delivery and replies under 45 minutes. Most students recover it after one skipped delivery.";
  }
  if (/deliver|basket|order|missing/.test(t)) {
    return "The Basket only carries what is missing from a recipe, grouped by GroceryGo or VeggieDirect. Delivery is free above Rs 299; below that it is Rs 29. Smart Meal never handles cash.";
  }
  if (/scan|camera|photo|fridge/.test(t)) {
    return "Open Food Scanner and try a demo shelf or upload a photo. Confirm the items, and every recipe re-ranks instantly. Barcode lookup works too.";
  }
  if (/nutrition|calorie|protein|macro/.test(t)) {
    return "Nutrition tracks kcal, protein, carbs, fat and water against your goal. Cook any recipe and it logs automatically. You can change the goal from Nutrition → Edit goal.";
  }
  if (/vegan|veg|non-veg|diet|allerg/.test(t)) {
    return "Set your diet in the profile and every recipe card respects it. Allergens such as dairy, gluten and peanuts are flagged on each recipe sheet.";
  }
  if (/hi|hello|hey|help/.test(t) && t.length < 18) {
    return `Hi ${S.user.name.split(" ")[0]} — ask me what to cook, how delivery works, or whether Pro is worth it.`;
  }
  if (best) {
    return `Right now ${best.name} is your best match at ${best.match.pct}% and ${best.minutes} minutes. You have ${ready} ${ready === 1 ? "recipe" : "recipes"} ready to cook. Ask me for a swap if you want something lighter.`;
  }
  return "I can help with recipes, delivery, scanning or Pro. Try “What can I cook tonight?”";
}

function renderConcierge() {
  const thread = UI.chat.map((m) => `<div class="chat-msg ${m.from}">
    <span class="chat-avatar">${m.from === "bot" ? "SM" : esc(initials(S.user.name))}</span>
    <div class="chat-bubble">${esc(m.text)}</div>
  </div>`).join("");
  openModal(`<div class="chat-modal">
    ${modalHead("KITCHEN CONCIERGE", "Ask the kitchen.", "Recipes, delivery, scanning or Pro — answered in plain language.")}
    <div class="chat-body">
      <div class="chat-status">
        <span class="chat-live"></span>
        ${proAccess() ? "Pro priority · replies under 45 minutes" : "Free plan · replies same day, 9am–9pm"}
        <span class="chat-channel">${icon("message", 13)} WhatsApp · Instagram DM</span>
      </div>
      <div class="chat-thread" id="chat-thread">${thread}</div>
      <div class="chat-chips">
        ${["What can I cook tonight?", "Is Pro worth it?", "How does delivery work?"].map((q) => `<button data-action="chat-prompt" data-text="${esc(q)}">${esc(q)}</button>`).join("")}
      </div>
      <form class="chat-form" data-form="chat">
        <input name="message" placeholder="Ask about a recipe, ingredient or order…" autocomplete="off" required data-autofocus>
        <button class="btn btn-dark sm" type="submit">Send ${icon("arrow", 14)}</button>
      </form>
      <div class="chat-foot"><a href="mailto:${SOCIALS.email}">${icon("mail", 13)} ${SOCIALS.email}</a><span>${SOCIALS.handle}</span></div>
    </div>
  </div>`);
  setTimeout(() => { const t = document.getElementById("chat-thread"); if (t) t.scrollTop = t.scrollHeight; }, 30);
}

function openConcierge() {
  if (!UI.chat.length) {
    UI.chat.push({ from: "bot", text: `Hi ${S.user.name.split(" ")[0]} — I am the Smart Meal kitchen desk. Ask me what to cook, how the basket works, or whether Pro is worth it.` });
  }
  renderConcierge();
}

function sendConcierge(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  UI.chat.push({ from: "user", text: clean });
  renderConcierge();
  setTimeout(() => {
    UI.chat.push({ from: "bot", text: conciergeReply(clean) });
    if (document.getElementById("chat-thread")) renderConcierge();
  }, 650);
}

function openCampusPoster() {
  openModal(`<div class="poster-modal">
    ${modalHead("CAMPUS KIT", "QR poster", "A print-ready A4 poster for hostel noticeboards and common rooms.")}
    <div class="poster-wrap">
      <div class="poster-preview">
        <div class="poster-kicker">SMART MEAL · CAMPUS KITCHEN</div>
        <h3>Dinner is already<br>in your fridge.</h3>
        <p>Scan, snap your shelf, and get a 15-minute recipe from what you already own — plus a one-tap basket for anything missing.</p>
        <div class="poster-row">
          <img class="poster-qr" src="assets/campus-qr.svg" alt="QR code to Smart Meal on Instagram">
          <div class="poster-side">
            <span>SCAN TO JOIN</span>
            <b>${esc(SOCIALS.handle)}</b>
            <small>Referral code · ${esc(S.referral)}</small>
            <small>${esc(SOCIALS.email)}</small>
          </div>
        </div>
        <div class="poster-foot">Chandigarh Tricity · Free to start · No card needed</div>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" data-action="copy-referral">Copy referral code</button>
      <button class="btn btn-dark" data-action="print-poster">${icon("download", 16)} Print poster</button>
    </div>
  </div>`, { wide: true });
}

function printCampusPoster() {
  const poster = document.querySelector(".poster-preview");
  if (!poster) return;
  const win = window.open("", "_blank");
  if (!win) { toast("Allow pop-ups to open the print view.", "warn"); return; }
  const qr = new URL("assets/campus-qr.svg", location.href).href;
  const html = poster.outerHTML.replace(/src="[^"]*campus-qr\.svg"/, `src="${qr}"`);
  win.document.write(`<!doctype html><html><head><title>Smart Meal campus poster</title>
    <style>
      @page { size: A4; margin: 0; }
      body { margin: 0; font-family: Georgia, "Times New Roman", serif; background: #F7F2E6; color: #172A20; }
      .poster-preview { width: 210mm; min-height: 297mm; box-sizing: border-box; padding: 26mm 22mm; display: flex; flex-direction: column; justify-content: space-between; background: radial-gradient(90% 60% at 100% 0%, #F0E3C4, transparent 60%), #FDFAF1; }
      .poster-kicker { font-family: Arial, sans-serif; font-size: 10pt; letter-spacing: .18em; color: #B8892F; font-weight: 700; }
      .poster-preview h3 { font-size: 42pt; line-height: .98; margin: 10mm 0 6mm; letter-spacing: -.02em; }
      .poster-preview p { font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.5; color: #5D665D; max-width: 135mm; }
      .poster-row { display: flex; align-items: center; gap: 10mm; margin-top: 12mm; }
      .poster-qr { width: 62mm; height: 62mm; background: #FDFAF1; border: 1mm solid #0F2E22; border-radius: 3mm; padding: 3mm; }
      .poster-side { display: grid; gap: 2mm; }
      .poster-side span { font-family: Arial, sans-serif; font-size: 9pt; letter-spacing: .16em; color: #B8892F; font-weight: 700; }
      .poster-side b { font-family: Arial, sans-serif; font-size: 22pt; color: #0F2E22; }
      .poster-side small { font-family: Arial, sans-serif; font-size: 10pt; color: #6D776C; }
      .poster-foot { font-family: Arial, sans-serif; font-size: 9pt; letter-spacing: .08em; text-transform: uppercase; color: #6D776C; border-top: 1px solid rgba(15,46,34,.15); padding-top: 5mm; }
    </style></head><body>${html}</body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 400);
}

function openMetricsModal() {
  const m = S.metrics;
  const fields = [
    ["capacity", "Capacity / day"], ["peak", "Peak day demand"], ["response", "First response (min)"],
    ["rework", "Rework %"], ["repeat", "Repeat rate %"], ["beta", "Beta users"],
    ["wau", "Weekly active %"], ["revenue", "Revenue / month (Rs)"], ["csat", "CSAT / 5"], ["readiness", "Readiness / 5"],
  ];
  openModal(`${modalHead("OPERATIONS", "Update the numbers", "These feed every KPI, goal and readiness bar.")}
    <form data-form="metrics" class="metric-form">
      <div class="metric-grid">
        ${fields.map(([id, label]) => `<label class="field"><span>${label}</span><input type="number" step="0.1" name="${id}" value="${m[id]}" required></label>`).join("")}
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Save metrics</button></div>
    </form>`);
}

function openIssueModal() {
  openModal(`${modalHead("QUALITY", "Log an issue", "Every issue gets an owner and a stage.")}
    <form data-form="issue" class="stack">
      <label class="field"><span>Issue</span><input name="title" required data-autofocus placeholder="e.g. Allergen mismatch on free-text input"></label>
      <label class="field"><span>Root cause</span><input name="root" required placeholder="Why did it happen?"></label>
      <div class="two-col">
        <label class="field"><span>Priority</span><select name="priority"><option>P1</option><option selected>P2</option><option>P3</option></select></label>
        <label class="field"><span>Owner</span><select name="owner">${["Sakshi", "Prabhnoor", "Anantbir", "Payal", "Ramandeep"].map((x) => `<option>${x}</option>`).join("")}</select></label>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Open issue</button></div>
    </form>`);
}

function openFeedbackModal() {
  openModal(`${modalHead("FEEDBACK LOOP", "Log feedback", "One line is enough. It can become an issue in one tap.")}
    <form data-form="feedback" class="stack">
      <div class="two-col">
        <label class="field"><span>Student name</span><input name="author" required placeholder="e.g. Ananya"></label>
        <label class="field"><span>Channel</span><select name="channel"><option>In-app</option><option>WhatsApp</option><option>Form</option></select></label>
      </div>
      <label class="field"><span>What did they say?</span><textarea name="text" rows="3" required data-autofocus placeholder="Paste the feedback…"></textarea></label>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Add to inbox</button></div>
    </form>`);
}

function openOutreachModal() {
  openModal(`${modalHead("PARTNERSHIPS", "Add a partner", "Outreach is tracked like a pipeline, not a favour.")}
    <form data-form="outreach" class="stack">
      <div class="two-col">
        <label class="field"><span>Partner</span><input name="partner" required data-autofocus placeholder="e.g. GroceryGo"></label>
        <label class="field"><span>Category</span><input name="category" required placeholder="Quick commerce"></label>
      </div>
      <div class="two-col">
        <label class="field"><span>Contact</span><input name="contact" required placeholder="Ops head"></label>
        <label class="field"><span>Next action</span><input name="next" required placeholder="Send terms"></label>
      </div>
      <label class="field"><span>Status</span><select name="status">${["Intro call", "Meeting done", "Proposal sent", "LOI signed", "Partner live"].map((x) => `<option>${x}</option>`).join("")}</select></label>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Add to pipeline</button></div>
    </form>`);
}

function openPartnerModal() {
  openModal(`${modalHead("WORK WITH US", "Start a conversation", "Three intros are all we are asking for.")}
    <form data-form="partner" class="stack">
      <div class="two-col">
        <label class="field"><span>Your name</span><input name="name" required data-autofocus placeholder="Name"></label>
        <label class="field"><span>Organisation</span><input name="org" required placeholder="Company / hostel / club"></label>
      </div>
      <div class="two-col">
        <label class="field"><span>Type</span><select name="type"><option>Grocery / quick commerce</option><option>PG / hostel chain</option><option>Campus club</option><option>Mentor / advisor</option><option>Other</option></select></label>
        <label class="field"><span>Email</span><input type="email" name="email" required placeholder="you@example.com"></label>
      </div>
      <label class="field"><span>What did you have in mind?</span><textarea name="note" rows="3" placeholder="A 15-minute call, a pilot, an intro…"></textarea></label>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-gold" type="submit">Send intro request</button></div>
      <p class="fine center">This demo stores the request in the outreach pipeline.</p>
    </form>`);
}

function openCommentModal(postId) {
  const p = S.posts.find((x) => x.id === postId);
  if (!p) return;
  const comments = S.comments[postId] || [];
  openModal(`${modalHead("COMMUNITY", p.author + "'s post", p.text)}
    <div class="comment-list">
      ${comments.length ? comments.map((c) => `<div class="comment-row"><span class="avatar xs">${esc(initials(c.author))}</span><div><b>${esc(c.author)}</b><p>${esc(c.text)}</p><small>${esc(c.time)}</small></div></div>`).join("") : `<p class="muted">No comments yet. Be the first.</p>`}
    </div>
    <form data-form="comment" data-id="${postId}" class="comment-form">
      <input name="comment" placeholder="Add a comment…" required data-autofocus>
      <button class="btn btn-dark sm" type="submit">Reply</button>
    </form>`);
}

function openGoalModal() {
  openModal(`${modalHead("NUTRITION", "Your targets", "We use this to set calories, macros and water.")}
    <form data-form="goal" class="stack">
      <div class="field"><span>Goal</span><div class="segmented">
        ${[["lose", "Eat lighter"], ["maintain", "Maintain"], ["gain", "Build muscle"]].map(([v, l]) => `<label><input type="radio" name="goal" value="${v}" ${S.user.goal === v ? "checked" : ""}><i>${l}</i></label>`).join("")}
      </div></div>
      <div class="field"><span>Diet</span><div class="segmented">
        ${[["veg", "Vegetarian"], ["vegan", "Vegan"], ["non-veg", "Non-veg"]].map(([v, l]) => `<label><input type="radio" name="diet" value="${v}" ${S.user.diet === v ? "checked" : ""}><i>${l}</i></label>`).join("")}
      </div></div>
      <label class="field"><span>Budget per meal · <b id="goal-budget-out">Rs ${S.user.budget}</b></span>
        <input type="range" name="budget" min="60" max="250" step="10" value="${S.user.budget}" oninput="document.getElementById('goal-budget-out').textContent='Rs '+this.value">
      </label>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Save</button></div>
    </form>`);
}

function openProfileModal() {
  openModal(`${modalHead("ACCOUNT", "Profile & allergies", "Your name, diet and allergies appear across the app.")}
    <form data-form="profile" class="stack">
      <div class="profile-account">
        <span class="avatar lg">${esc(initials(S.user.name))}</span>
        <div><b>${esc(S.user.name)}</b><small>${esc((S.account && S.account.email) || S.user.email || "Member")}</small></div>
      </div>
      <div class="two-col">
        <label class="field"><span>Name</span><input name="name" value="${esc(S.user.name)}" required data-autofocus></label>
        <label class="field"><span>Email</span><input name="email" type="email" value="${esc((S.account && S.account.email) || S.user.email || "")}" placeholder="you@college.edu"></label>
      </div>
      <div class="two-col">
        <label class="field"><span>Diet</span><select name="diet">${[["veg", "Vegetarian"], ["vegan", "Vegan"], ["non-veg", "Non-veg"]].map(([v, l]) => `<option value="${v}" ${S.user.diet === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="field"><span>Goal</span><select name="goal">${[["lose", "Eat lighter"], ["maintain", "Maintain"], ["gain", "Build muscle"]].map(([v, l]) => `<option value="${v}" ${S.user.goal === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      </div>
      <div class="field">
        <span>Allergies & intolerances</span>
        <div class="allergen-grid">
          ${ALLERGEN_CHOICES.map((a) => `<label class="allergen-opt">
            <input type="checkbox" name="allergy" value="${a.id}" ${allergyList().includes(a.id) ? "checked" : ""}>
            <span class="allergen-emoji">${a.emoji}</span>
            <span><b>${a.id}</b><small>${a.hint}</small></span>
          </label>`).join("")}
        </div>
        <small class="fine">Every recipe card and recipe sheet is checked against these. We show "Contains" on cards so nothing is hidden.</small>
      </div>
      <label class="field custom-allergy-field"><span>${icon("plus", 12)} Add your own allergy or intolerance</span>
        <input name="customAllergy" value="${esc(customAllergyList().join(", "))}" placeholder="e.g. mushroom, mustard, lactose, sesame…" autocomplete="off">
        <small class="fine">Separate with commas. We match these against recipe ingredients as well as the list above.</small>
      </label>
      ${customAllergyList().length ? `<div class="custom-allergy-chips">${customAllergyList().map((a) => `<span class="chip chip-allergy chip-custom">${esc(a)}</span>`).join("")}</div>` : ""}
      <label class="field"><span>Anything else we should know?</span><input name="allergyNote" value="${esc(S.user.allergyNote || "")}" placeholder="e.g. mild lactose intolerance, no peanuts at all"></label>
      <div class="hint-row">${icon("shield", 14)} Saved on this device only. Not medical advice.</div>
      <div class="modal-actions"><button class="btn btn-ghost" type="button" data-action="close-modal">Cancel</button><button class="btn btn-dark" type="submit">Save profile</button></div>
    </form>`);
}

function openSearch() {
  openModal(`<div class="search-shell">
    <div class="search-input-row">
      ${icon("search", 19)}
      <input id="global-search" data-autofocus placeholder="Search recipes, ingredients, pages…" autocomplete="off">
      <kbd>esc</kbd>
    </div>
    <div id="search-results" class="search-results">${searchResults("")}</div>
    <div class="search-foot"><span><kbd>↵</kbd> open first</span><span><kbd>⌘K</kbd> anywhere</span><span>${RECIPES.length} recipes · ${INGREDIENTS.length} ingredients</span></div>
  </div>`);
}

function searchResults(q) {
  const query = q.trim().toLowerCase();
  const pages = Object.entries(PAGE_META).filter(([id, m]) => !query || (m.label + " " + m.kicker).toLowerCase().includes(query));
  const recipes = RECIPES.filter((r) => !query || (r.name + " " + r.cuisine + " " + r.diet.join(" ")).toLowerCase().includes(query)).slice(0, query ? 5 : 3);
  const ings = INGREDIENTS.filter((i) => (!query || i.name.toLowerCase().includes(query)) && pantryQty(i.id) === 0).slice(0, query ? 4 : 0);

  if (!query) {
    return `<div class="search-group"><span class="search-label">Quick links</span>
      ${Object.entries(PAGE_META).slice(0, 5).map(([id, m]) => `<button class="search-result" data-action="search-go" data-page="${id}"><span class="sr-icon">${icon(navIcon(id), 17)}</span><span><b>${m.label}</b><small>${m.kicker}</small></span>${icon("arrow", 14)}</button>`).join("")}
    </div>
    <div class="search-group"><span class="search-label">Trending recipes</span>
      ${recipes.map((r) => `<button class="search-result" data-action="search-go" data-recipe="${r.id}"><span class="sr-emoji">${r.emoji}</span><span><b>${esc(r.name)}</b><small>${r.minutes} min · ${r.kcal} kcal · Rs ${r.cost}</small></span>${icon("arrow", 14)}</button>`).join("")}
    </div>`;
  }

  const rows = [];
  pages.forEach(([id, m]) => rows.push(`<button class="search-result" data-action="search-go" data-page="${id}"><span class="sr-icon">${icon(navIcon(id), 17)}</span><span><b>${m.label}</b><small>${m.kicker}</small></span>${icon("arrow", 14)}</button>`));
  recipes.forEach((r) => rows.push(`<button class="search-result" data-action="search-go" data-recipe="${r.id}"><span class="sr-emoji">${r.emoji}</span><span><b>${esc(r.name)}</b><small>${r.minutes} min · ${r.kcal} kcal · ${r.protein} g protein</small></span>${icon("arrow", 14)}</button>`));
  ings.forEach((i) => rows.push(`<button class="search-result" data-action="search-go" data-ingredient="${i.id}"><span class="sr-emoji">${i.emoji}</span><span><b>Add ${esc(i.name)} to fridge</b><small>${esc(i.cat)} · ${rs(i.price)}</small></span>${icon("plus", 14)}</button>`));

  return rows.length ? rows.join("") : `<div class="search-empty">No results for “${esc(q)}”. Try tomato, paneer or nutrition.</div>`;
}

function navIcon(id) {
  const map = { dashboard: "grid", fridge: "fridge", recipes: "book", scanner: "camera", nutrition: "activity", basket: "bag", community: "users", pro: "spark", ops: "briefcase", about: "info" };
  return map[id] || "grid";
}

/* ---------- food scanner ---------- */

function stopScanStream() {
  lensStop();
  if (UI.scan && UI.scan.stream) {
    UI.scan.stream.getTracks().forEach((t) => t.stop());
    UI.scan.stream = null;
  }
}

/* ---------- Lens-style live scanning ---------- */
function lensStop() {
  if (UI.scan && UI.scan.lensTimer) {
    clearInterval(UI.scan.lensTimer);
    UI.scan.lensTimer = null;
  }
}

function updateLensLive(found) {
  const nameEl = document.getElementById("lens-live-name");
  const confEl = document.getElementById("lens-live-conf");
  const card = document.getElementById("lens-live-card");
  const hint = document.getElementById("lens-live-hint");
  if (!nameEl || !card) return;
  if (!found || !found.length) {
    card.classList.remove("has-match");
    nameEl.textContent = t("Scanning frame…");
    if (confEl) confEl.textContent = "";
    if (hint) hint.textContent = t("Move closer, add light, or centre one ingredient.");
    return;
  }
  const top = found[0];
  const ing = ingredientById(top.id);
  card.classList.add("has-match");
  nameEl.textContent = ing ? t(ing.name) : top.id;
  if (confEl) confEl.textContent = top.confidence + "%";
  if (hint) {
    const others = found.slice(1, 3).map((f) => {
      const o = ingredientById(f.id);
      return o ? t(o.name) : f.id;
    });
    hint.textContent = others.length
      ? t("Also seeing") + ": " + others.join(", ")
      : t("Looks clear. Tap Scan this item to lock it in.");
  }
}

function lensStart() {
  lensStop();
  const token = UI.scan.token;
  UI.scan.lensTimer = setInterval(() => {
    if (!UI.scan || UI.scan.status !== "camera" || UI.scan.token !== token) { lensStop(); return; }
    const video = document.getElementById("scan-video");
    if (!video || !video.videoWidth) return;
    const w = 320;
    const h = Math.max(1, Math.round((w * video.videoHeight) / video.videoWidth));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(video, 0, 0, w, h);
    let found = [];
    try { found = detectProduce(c); } catch (err) { found = []; }
    UI.scan.live = found;
    updateLensLive(found);
  }, 900);
}

function recordScan(mode, label, items) {
  S.scanHistory.unshift({
    id: uid("SCAN"), mode, label, items: items.length,
    date: "Today", at: new Date().toISOString(),
  });
  S.scanHistory = S.scanHistory.slice(0, 12);
  save();
}

function runScan(kind, preview = "", label = "Fridge shelf", preset = null) {
  stopScanStream();
  UI.scan.status = "scanning";
  UI.scan.preview = preview;
  UI.scan.label = label;
  UI.scan.results = [];
  UI.scan.live = [];
  render();
  setTimeout(() => {
    const source = preset || (kind === "packet" ? SCAN_SAMPLES[1].items : SCAN_SAMPLES[0].items);
    UI.scan.results = source.map((x) => ({ ...x }));
    UI.scan.status = "results";
    UI.scan.label = label;
    recordScan(kind, label, UI.scan.results);
    render();
    toast(UI.scan.results.length ? "Scan complete — confirm what is actually there." : "No ingredients recognised. Try better light, or add them manually.");
  }, 1500);
}

function startScanCamera() {
  const token = uid("scan");
  UI.scan.status = "requesting";
  UI.scan.preview = "";
  UI.scan.results = [];
  UI.scan.error = "";
  UI.scan.token = token;
  render();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    UI.scan.status = "unavailable";
    UI.scan.error = "This browser cannot open the camera. Upload a photo or try a demo shelf.";
    render();
    toast("This browser cannot open the camera. Upload a photo or try a demo shelf.", "warn");
    return;
  }
  const timer = setTimeout(() => {
    if (UI.scan.token !== token || UI.scan.status !== "requesting") return;
    UI.scan.status = "unavailable";
    UI.scan.error = "No answer from the camera yet. Check the browser permission prompt and try again, or upload a photo instead.";
    render();
    toast("Camera is taking too long. Upload a photo or use the demo shelf.", "warn");
  }, 9000);
  navigator.mediaDevices.getUserMedia({
    video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } },
    audio: false,
  })
    .then((stream) => {
      clearTimeout(timer);
      if (UI.scan.token !== token) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      if (UI.scan.status !== "requesting") {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      UI.scan.stream = stream;
      UI.scan.status = "camera";
      UI.scan.live = [];
      render();
      attachScanCamera();
      lensStart();
      toast("Lens is live. Point at one ingredient, then tap Scan this item.");
    })
    .catch((err) => {
      clearTimeout(timer);
      if (UI.scan.token !== token) return;
      const denied = err && (err.name === "NotAllowedError" || err.name === "SecurityError");
      UI.scan.status = denied ? "denied" : "unavailable";
      UI.scan.error = denied
        ? "Camera permission was blocked. Allow camera access in your browser's site settings, then try again."
        : "The camera could not start. Upload a photo or try a demo shelf.";
      render();
      toast(denied ? "Camera permission was not granted. Demo shelves still work." : "Camera unavailable. Try an upload or demo shelf.", "warn");
    });
}

function attachScanCamera() {
  const video = document.getElementById("scan-video");
  if (!video) return;
  if (UI.scan.stream) {
    video.srcObject = UI.scan.stream;
    video.play().catch(() => {});
  }
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

const PRODUCE_PROFILES = [
  { id: "tomato", hue: [[0, 14], [346, 360]], sat: [0.42, 0.98], light: [0.16, 0.64] },
  { id: "carrot", hue: [[18, 42]], sat: [0.45, 0.98], light: [0.28, 0.7] },
  { id: "lemon", hue: [[45, 68]], sat: [0.38, 0.98], light: [0.36, 0.8] },
  { id: "spinach", hue: [[78, 165]], sat: [0.22, 0.9], light: [0.13, 0.56] },
  { id: "capsicum", hue: [[68, 155]], sat: [0.4, 0.95], light: [0.24, 0.62] },
  { id: "cucumber", hue: [[70, 155]], sat: [0.12, 0.55], light: [0.36, 0.78] },
  { id: "onion", hue: [[268, 338]], sat: [0.13, 0.72], light: [0.16, 0.7] },
  { id: "garlic", hue: [[0, 360]], sat: [0, 0.16], light: [0.68, 0.99] },
  { id: "potato", hue: [[22, 52]], sat: [0.1, 0.42], light: [0.33, 0.72] },
  { id: "ginger", hue: [[26, 50]], sat: [0.2, 0.55], light: [0.38, 0.72] },
  { id: "mushroom", hue: [[15, 55]], sat: [0.03, 0.3], light: [0.2, 0.68] },
  { id: "banana", hue: [[42, 66]], sat: [0.3, 0.8], light: [0.45, 0.86] },
  { id: "chili", hue: [[4, 20]], sat: [0.55, 0.98], light: [0.18, 0.55] },
];

function detectProduce(canvas) {
  const w = Math.min(720, canvas.width);
  const h = Math.min(720, canvas.height);
  const small = document.createElement("canvas");
  small.width = w; small.height = h;
  const ctx = small.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(canvas, 0, 0, w, h);
  let data;
  try { data = ctx.getImageData(0, 0, w, h).data; } catch (err) { return []; }
  const counts = Object.fromEntries(PRODUCE_PROFILES.map((p) => [p.id, 0]));
  let sampled = 0;
  const step = 4;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const [hue, sat, light] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
      if (sat < 0.04 && light > 0.94) continue;
      sampled += 1;
      for (const p of PRODUCE_PROFILES) {
        const hueOk = p.hue.some(([a, b]) => hue >= a && hue <= b);
        if (!hueOk) continue;
        if (sat < p.sat[0] || sat > p.sat[1]) continue;
        if (light < p.light[0] || light > p.light[1]) continue;
        counts[p.id] += 1;
      }
    }
  }
  if (!sampled) return [];
  const scored = PRODUCE_PROFILES.map((p) => {
    const share = counts[p.id] / sampled;
    return { id: p.id, share, confidence: clamp(Math.round(54 + share * 360), 54, 97) };
  })
    .filter((x) => x.share >= 0.028)
    .sort((a, b) => b.share - a.share);

  // Avoid near-duplicate greens taking over the whole result list.
  const picked = [];
  for (const item of scored) {
    if (picked.some((p) => p.id === item.id)) continue;
    if (picked.length >= 4) break;
    if (picked.length && picked[0].share > item.share * 2.4 && picked.length >= 2) break;
    picked.push(item);
  }
  return picked.map((x) => ({ id: x.id, qty: 1, confidence: x.confidence }));
}

function analyseImageElement(img, label, mode) {
  const max = 720;
  const scale = Math.min(1, max / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
  canvas.height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  const detected = detectProduce(canvas);
  const results = detected.length ? detected : [];
  runScan(mode, mode === "upload" ? img.src : "", label, results);
}

function scanUploadedImage(dataUrl, label) {
  const img = new Image();
  img.onload = () => analyseImageElement(img, label, "upload");
  img.onerror = () => runScan("upload", dataUrl, label);
  img.src = dataUrl;
}

function captureScan() {
  const video = document.getElementById("scan-video");
  if (!video || !video.videoWidth) {
    toast("Camera is still starting. Give it a second.", "warn");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
  let preview = "";
  try { preview = canvas.toDataURL("image/jpeg", 0.72); } catch (err) { preview = ""; }
  const detected = detectProduce(canvas);
  const results = detected.length ? detected : [];
  stopScanStream();
  runScan("camera", preview, "Camera shelf", results);
}

function resetScan(keepMode = true) {
  const mode = keepMode && UI.scan ? UI.scan.mode : "photo";
  stopScanStream();
  UI.scan = {
    mode, status: "idle", sample: "shelf", results: [], live: [], label: "", preview: "", barcode: "", error: "",
  };
  render();
}

function scanBarcode(code) {
  const clean = String(code || "").replace(/\D/g, "");
  if (clean.length < 8) {
    toast("Enter the 12–13 digit barcode from the packet.", "warn");
    return;
  }
  let product = BARCODE_PRODUCTS[clean];
  if (!product) {
    const keys = Object.keys(BARCODE_PRODUCTS);
    product = BARCODE_PRODUCTS[keys[Number(clean.slice(-1)) % keys.length]];
  }
  UI.scan.mode = "barcode";
  UI.scan.status = "results";
  UI.scan.preview = "";
  UI.scan.label = `Barcode ${clean.slice(-4)}`;
  UI.scan.results = [{ id: product.id, qty: product.qty, confidence: product.confidence }];
  recordScan("barcode", UI.scan.label, UI.scan.results);
  render();
  toast(`${product.name} recognised — confirm to add it.`);
}

function completeScanAdd(form) {
  const checked = new FormData(form).getAll("item");
  if (!checked.length) {
    toast("Tick at least one ingredient to add.", "warn");
    return;
  }
  checked.forEach((id) => {
    const found = UI.scan.results.find((x) => x.id === id);
    addPantry(id, found ? found.qty || 1 : 1);
  });
  save();
  const count = checked.length;
  const ready = RECIPES.filter((r) => matchRecipe(r).ready).length;
  UI.scan = { mode: UI.scan.mode, status: "idle", sample: "shelf", results: [], live: [], label: "", preview: "", barcode: "", error: "" };
  render();
  toast(`${count} ${count === 1 ? "ingredient" : "ingredients"} added to your fridge.`);
  if (ready) setTimeout(() => toast(`${ready} ${ready === 1 ? "recipe is" : "recipes are"} ready to cook now.`, "ok"), 700);
}

/* ---------- actions ---------- */

function handleAction(action, el) {
  const id = el.dataset.id;
  const page = el.dataset.page;
  switch (action) {
    case "stop": return;
    case "close-modal": closeModal(); return;
    case "go": if (page) navigate(page); return;
    case "go-ops": navigateOps(el.dataset.tab || "overview"); return;
    case "open-sidebar": document.body.classList.add("sidebar-open"); return;
    case "close-sidebar": document.body.classList.remove("sidebar-open"); return;
    case "toggle-theme": toggleTheme(); return;
    case "edit-targets": openMacroTargetsModal(); return;
    case "reset-targets":
      S.user.macroTargets = null;
      save(); closeModal(); render();
      toast("Back to goal-based macro targets.");
      return;
    case "kitchen-report": openKitchenReport(); return;
    case "export-grocery": exportGroceryCsv(); return;

    case "cook-fridge":
      UI.recipeSort = "match";
      navigate("recipes");
      toast("Ranked by what is already in your fridge.");
      return;

    case "add-ingredient-modal":
      openModal(`${modalHead("MY KITCHEN", "Add an ingredient", "It will instantly change your recipe matches.")}
        <form data-form="add-ingredient-modal" class="add-row modal-add">
          <div class="typeahead">${icon("search", 17)}<input name="ingredient" list="modal-ing-options" placeholder="Type an ingredient or your own…" required data-autofocus autocomplete="off"></div>
          <button class="btn btn-dark" type="submit">${icon("plus", 16)} Add</button>
        </form>
        <datalist id="modal-ing-options">${INGREDIENTS.map((i) => `<option value="${esc(i.name)}"></option>`).join("")}</datalist>
        <p class="fine">Tip: add “paneer”, “spinach”, “oats” — or anything from your own kitchen like “besan”. It lands under “My items”.</p>`);
      return;

    case "scan-mode":
      stopScanStream();
      UI.scan.mode = el.dataset.mode;
      UI.scan.status = "idle";
      UI.scan.results = [];
      UI.scan.live = [];
      UI.scan.preview = "";
      UI.scan.error = "";
      render();
      return;
    case "scan-camera": startScanCamera(); return;
    case "scan-capture": captureScan(); return;
    case "scan-demo": runScan("demo", "", "Demo shelf"); return;
    case "scan-quick-add": {
      const ing = ingredientById(id);
      if (!ing) return;
      addPantry(ing.id, 1);
      render();
      toast(`${ing.name} added to your fridge.`);
      return;
    }
    case "scan-reset": resetScan(); return;
    case "scan-barcode-sample": scanBarcode(el.dataset.code); return;

    case "quick-pack": {
      const pack = QUICK_PACKS[el.dataset.pack] || [];
      pack.forEach((x) => { if (pantryQty(x) === 0) addPantry(x, 1); });
      save(); render();
      toast("Starter pack added.");
      return;
    }

    case "pantry-inc": addPantry(id, 1); render(); return;
    case "pantry-dec": setPantryQty(id, pantryQty(id) - 1); render(); return;
    case "pantry-remove": removePantry(id); render(); toast("Removed from fridge."); return;

    case "open-recipe": openRecipeModal(id); return;
    case "voice-open": openVoiceGuide(id); return;
    case "voice-start": voiceStart(); return;
    case "voice-pause": voiceTogglePause(); return;
    case "voice-auto": UI.voice.auto = Boolean(el.checked); return;
    case "voice-next": voiceNext(); return;
    case "voice-prev": voicePrev(); return;
    case "voice-repeat": voiceSpeakCurrent(); return;
    case "voice-goto": voiceGoto(el.dataset.step); return;
    case "voice-ingredients": voiceReadIngredients(); return;
    case "voice-listen": voiceListen(); return;
    case "voice-stop": voiceStop(); return;
    case "toggle-fav": {
      S.favorites = S.favorites.includes(id) ? S.favorites.filter((x) => x !== id) : [...S.favorites, id];
      save(); render();
      toast(S.favorites.includes(id) ? "Saved to favourites." : "Removed from favourites.");
      return;
    }
    case "toggle-fav-modal": {
      S.favorites = S.favorites.includes(id) ? S.favorites.filter((x) => x !== id) : [...S.favorites, id];
      save(); openRecipeModal(id);
      return;
    }
    case "recipe-time": UI.recipeTime = el.dataset.value; render(); return;
    case "recipe-diet": UI.recipeDiet = el.dataset.value; render(); return;
    case "clear-recipe-search": UI.recipeQuery = ""; render(); return;
    case "reset-recipe-filters": UI.recipeQuery = ""; UI.recipeTime = "all"; UI.recipeDiet = "all"; UI.recipeSort = "match"; render(); return;

    case "water": {
      S.water = { date: dateKey(), glasses: Number(el.dataset.index) };
      save(); render();
      return;
    }

    case "remove-meal": {
      S.meals = S.meals.filter((m) => m.id !== id);
      save(); render(); toast("Meal removed.");
      return;
    }

    case "edit-goal": openGoalModal(); return;

    case "add-basket":
      addToBasket(id, 1);
      updateChrome();
      toast("Added to your partner basket.");
      return;

    case "basket-inc": setBasketQty(id, (S.basket[id] || 0) + 1); render(); return;
    case "basket-dec": setBasketQty(id, (S.basket[id] || 0) - 1); render(); return;
    case "basket-remove": setBasketQty(id, 0); render(); return;

    case "add-missing": {
      const r = recipeById(id);
      if (!r) return;
      const missing = matchRecipe(r).missing;
      missing.forEach((m) => addToBasket(m.id, 1));
      save(); updateChrome();
      openRecipeModal(id);
      toast(`${missing.length} missing ${missing.length === 1 ? "ingredient" : "ingredients"} added to the basket.`);
      return;
    }

    case "usual-basket":
      ["paneer", "tomato", "onion", "yogurt"].forEach((x) => addToBasket(x, 1));
      save(); render(); toast("Usual basket added.");
      return;

    case "place-order": {
      const lines = basketLines();
      if (!lines.length) { toast("Your basket is empty.", "warn"); return; }
      const partners = [...new Set(lines.map((l) => partnerFor(l.ing.id)))];
      const order = {
        id: "SM-" + Math.floor(1000 + Math.random() * 9000),
        date: prettyDate(), items: lines.map((l) => ({ id: l.ing.id, name: l.ing.name, qty: l.qty, price: l.ing.price })),
        total: basketTotal(), partners, status: "Preparing",
      };
      S.orders.push(order);
      S.basket = {};
      notify("Order placed", `${order.id} · ${rs(order.total)} · ${partners.join(" + ")}`, "bag");
      save(); celebrate(); render();
      openModal(`<div class="success-modal">
        <div class="success-icon">${icon("check", 30)}</div>
        <div class="kicker">ORDER CONFIRMED</div>
        <h2>${esc(order.id)}</h2>
        <p>${partners.join(" + ")} will pick, pack and deliver. Typical ETA 20–40 minutes.</p>
        <div class="success-lines"><div><span>Items</span><b>${lines.length}</b></div><div><span>Total</span><b>${rs(order.total)}</b></div><div><span>Status</span><b class="green">Preparing</b></div></div>
        <button class="btn btn-dark full" data-action="go" data-page="basket">Back to basket</button>
        <button class="link-btn" data-action="close-modal">Keep cooking</button>
      </div>`);
      return;
    }

    case "cook": {
      const result = cookRecipe(id);
      if (!result) return;
      save(); closeModal(); celebrate(); render();
      toast(`${result.recipe.name} logged · ${result.streak}-day streak.`);
      if (S.challenge.joined) {
        const ch = challengeProgress();
        if (ch.done >= 7 && !S.challenge.claimed) {
          S.challenge.claimed = true;
          notify("Challenge complete", "7-Day Fridge Rescue unlocked a week of Pro.", "trophy");
          save();
          setTimeout(() => toast("7-Day challenge complete — a week of Pro is on us.", "ok"), 700);
          updateChrome();
        }
      }
      return;
    }

    case "like-post": {
      const wasLiked = S.likes.includes(id);
      S.likes = wasLiked ? S.likes.filter((x) => x !== id) : [...S.likes, id];
      const post = S.posts.find((p) => p.id === id);
      if (post) post.likes += wasLiked ? -1 : 1;
      save(); render();
      return;
    }
    case "comment-post": openCommentModal(id); return;
    case "share-post": {
      const post = S.posts.find((p) => p.id === id);
      shareText(post ? `“${post.text}” — ${post.author} on Smart Meal` : "Smart Meal");
      return;
    }

    case "join-challenge": S.challenge.joined = true; save(); render(); toast("You are in. Cook once today to start."); return;
    case "share-referral": shareText(`Cook from your fridge with me on Smart Meal. Use code ${S.referral} for a free week of Pro.`); return;
    case "copy-referral": copyText(S.referral, "Referral code copied."); return;

    case "billing": UI.billing = el.dataset.value; render(); return;
    case "upgrade": openUpgradeModal(el.dataset.billing || UI.billing || "monthly"); return;
    case "change-payment": openUpgradeModal(S.plan === "annual" ? "annual" : "monthly", S.paymentMethods.length ? "method" : "plan"); return;
    case "checkout-billing": UI.checkout.billing = el.dataset.billing; renderCheckoutModal(); return;
    case "checkout-next": UI.checkout.step = "method"; renderCheckoutModal(); return;
    case "checkout-method": UI.checkout.method = el.dataset.method; renderCheckoutModal(); return;
    case "checkout-back": UI.checkout.step = UI.checkout.step === "pay" ? "method" : "plan"; renderCheckoutModal(); return;
    case "checkout-use-saved": {
      const saved = savedPaymentMethod();
      if (!saved) return;
      UI.checkout.draft = saved;
      UI.checkout.step = "pay";
      renderCheckoutModal();
      return;
    }
    case "checkout-pay": UI.checkout.step = "processing"; renderCheckoutModal(); setTimeout(finishCheckout, 1900); return;
    case "checkout-finish":
      closeModal();
      UI.checkout = null;
      navigate("dashboard");
      return;
    case "checkout-view-pro":
      closeModal();
      UI.checkout = null;
      render();
      return;
    case "cancel-pro": {
      openModal(`${modalHead("MEMBERSHIP", "Cancel Pro?", "You keep access until the end of the period.")}
        <p class="modal-copy">You will lose unlimited rescues, nutritionist notes and priority support. The free plan keeps your fridge, recipes and community.</p>
        <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Keep Pro</button><button class="btn btn-dark" data-action="confirm-cancel">Cancel membership</button></div>`);
      return;
    }
    case "confirm-cancel":
      S.pro = false; S.plan = "free"; save(); closeModal(); render();
      toast("Pro cancelled. You are on the free plan.");
      return;

    case "ops-tab": navigateOps(el.dataset.tab); return;
    case "campus-poster": openCampusPoster(); return;
    case "print-poster": printCampusPoster(); return;
    case "open-concierge": openConcierge(); return;
    case "chat-prompt": UI.chat.push({ from: "user", text: el.dataset.text });
      renderConcierge();
      setTimeout(() => { UI.chat.push({ from: "bot", text: conciergeReply(el.dataset.text) }); if (document.getElementById("chat-thread")) renderConcierge(); }, 500);
      return;
    case "update-metrics": openMetricsModal(); return;
    case "toggle-check": {
      S.quality.checks[id] = !S.quality.checks[id];
      save(); render();
      return;
    }
    case "add-issue": openIssueModal(); return;
    case "add-feedback": openFeedbackModal(); return;
    case "feedback-to-issue": {
      const fb = S.feedback.find((f) => f.id === id);
      if (!fb) return;
      fb.opened = true;
      S.issues.unshift({ id: uid("ISS"), title: fb.text.slice(0, 64), root: "From customer feedback", priority: "P3", stage: 0, owner: "Sakshi", age: "now" });
      save(); render(); toast("Feedback turned into an issue.");
      return;
    }
    case "advance-issue": {
      const issue = S.issues.find((i) => i.id === id);
      if (!issue || issue.stage >= 5) return;
      issue.stage += 1;
      save(); render();
      toast(issue.stage >= 5 ? `${issue.id} resolved.` : `${issue.id} moved to ${ISSUE_STAGES[issue.stage]}.`);
      return;
    }
    case "add-outreach": openOutreachModal(); return;
    case "advance-outreach": {
      const o = S.outreach.find((x) => x.id === id);
      if (!o) return;
      if (o.status === "Awaiting reply") o.status = "Intro call";
      else {
        const idx = OUTREACH_STATUSES.indexOf(o.status);
        o.status = OUTREACH_STATUSES[Math.min(OUTREACH_STATUSES.length - 1, idx + 1)];
      }
      save(); render();
      toast(`${o.partner} → ${o.status}.`);
      return;
    }
    case "calendar-day": {
      const day = Number(el.dataset.day);
      const theme = CALENDAR_THEMES[Math.min(3, Math.floor((day - 1) / 7))];
      openModal(`${modalHead(`DAY ${day} · ${theme.name.toUpperCase()}`, CALENDAR_LABELS[day], "Part of the 30-day engagement calendar.")}
        <div class="calendar-detail">
          <div class="cal-badge" style="background:${theme.bg};color:${theme.ink}">${day}</div>
          <ul class="mini-checks">
            <li>Publish the activity in the WhatsApp inner circle</li>
            <li>Track replies, saves and referrals for the day</li>
            <li>Log one qualitative comment from the community</li>
          </ul>
        </div>
        <div class="modal-actions"><button class="btn btn-dark" data-action="close-modal">Done</button></div>`);
      return;
    }

    case "search-open": openSearch(); return;
    case "search-go": {
      closeModal();
      if (el.dataset.recipe) { openRecipeModal(el.dataset.recipe); return; }
      if (el.dataset.page) { navigate(el.dataset.page); return; }
      if (el.dataset.ingredient) {
        addPantry(el.dataset.ingredient, 1);
        navigate("fridge");
        toast("Added to your fridge.");
      }
      return;
    }

    case "toggle-notif": {
      const pop = document.getElementById("notif-pop");
      const acc = document.getElementById("account-pop");
      const lang = document.getElementById("lang-pop");
      if (acc) acc.hidden = true;
      if (lang) lang.hidden = true;
      if (pop) pop.hidden = !pop.hidden;
      return;
    }
    case "toggle-account": {
      const pop = document.getElementById("notif-pop");
      const acc = document.getElementById("account-pop");
      const lang = document.getElementById("lang-pop");
      if (pop) pop.hidden = true;
      if (lang) lang.hidden = true;
      if (acc) acc.hidden = !acc.hidden;
      return;
    }
    case "toggle-lang": {
      const pop = document.getElementById("notif-pop");
      const acc = document.getElementById("account-pop");
      const lang = document.getElementById("lang-pop");
      if (pop) pop.hidden = true;
      if (acc) acc.hidden = true;
      if (lang) lang.hidden = !lang.hidden;
      return;
    }
    case "set-lang": setLanguage(el.dataset.lang); return;
    case "mark-all-read": S.notifications.forEach((n) => { n.read = true; }); save(); updateChrome(); return;
    case "read-notif": {
      const n = S.notifications.find((x) => x.id === id);
      if (n) n.read = true;
      save(); updateChrome();
      return;
    }

    case "edit-profile": openProfileModal(); return;
    case "auth-tab": showAuth(el.dataset.mode); return;
    case "logout": {
      document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
      S.signedIn = false;
      save();
      UI.authMode = "login";
      showAuth("login");
      toast("Logged out. Your kitchen is still here when you come back.");
      return;
    }
    case "play-recipe-video": toggleRecipeVideo(); return;
    case "start-trial": {
      if (trialActive()) { toast("Your free hour is already running."); return; }
      if (S.trial.used) { toast("The free hour has already been used on this device.", "warn"); return; }
      S.trial.used = true;
      S.trial.started = Date.now();
      S.trial.ends = Date.now() + TRIAL_MS;
      S.plan = "trial";
      save();
      navigate("pro");
      if (location.hash === "#/pro") render();
      startTrialClock();
      celebrate();
      toast("Pro unlocked for the next 60 minutes.");
      return;
    }
    case "suggest-next": {
      const wrap = el.closest(".premium-card-wrap") || document;
      const items = Array.from(wrap.querySelectorAll(".suggest-item"));
      if (!items.length) return;
      const current = Math.max(0, items.findIndex((i) => i.classList.contains("active")));
      items.forEach((i) => i.classList.remove("active"));
      const next = (current + 1) % items.length;
      items[next].classList.add("active");
      items[next].animate(
        [{ transform: "translateX(6px)", opacity: .4 }, { transform: "none", opacity: 1 }],
        { duration: 260, easing: "ease-out" }
      );
      toast("Here is another idea from your kitchen.");
      return;
    }
    case "toggle-hide-allergens":
      UI.hideAllergens = !UI.hideAllergens;
      render();
      toast(UI.hideAllergens
        ? "Recipes with your allergens are hidden."
        : "Showing every recipe again, allergens marked.");
      return;
    case "install-app": installApp(); return;
    case "reset-demo": {
      openModal(`${modalHead("DEMO DATA", "Reset everything?", "Your pantry, meals, posts and ops changes will go back to the seeded demo.")}
        <p class="modal-copy">This cannot be undone. It is useful before a presentation.</p>
        <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Keep my changes</button><button class="btn btn-dark" data-action="confirm-reset">Reset demo</button></div>`);
      return;
    }
    case "confirm-reset": resetState(); closeModal(); render(); toast("Demo restored."); return;

    case "partner-modal": openPartnerModal(); return;
    case "onboard-skip": S.onboarded = true; save(); closeModal(); render(); return;

    default: return;
  }
}

/* ---------- forms ---------- */

function handleSubmit(form) {
  const kind = form.dataset.form;
  const data = new FormData(form);

  if (kind === "auth") {
    const mode = String(data.get("mode") || "signup") === "login" ? "login" : "signup";
    const name = String(data.get("name") || "").trim().replace(/\s+/g, " ");
    const email = String(data.get("email") || "").trim().toLowerCase();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (name.length < 2) {
      authError("Please enter your name — at least two characters.");
      return;
    }
    if (!validEmail) {
      authError("That email does not look right. Try something like you@college.edu.");
      return;
    }

    const existing = S.account && S.account.email ? S.account : null;

    if (mode === "login") {
      if (!existing) {
        authError("No account is saved on this device yet. Create one — it takes a second.");
        return;
      }
      if (existing.email.toLowerCase() !== email) {
        authError(`The account on this device uses ${existing.email}. Use that email, or create a new account.`);
        return;
      }
      S.user.name = name || existing.name || S.user.name;
    } else {
      // Signing up with a different email on a device with data should not wipe the kitchen.
      S.user.name = name;
      if (!S.user.name || S.user.name === "Guest") S.user.name = name;
      S.account = {
        name,
        email,
        joined: existing && existing.joined ? existing.joined : Date.now(),
      };
      if (!existing) S.onboarded = false;
      if (existing && existing.email && existing.email.toLowerCase() !== email) {
        toast("New account created on this device. Your pantry came along.");
      }
    }

    S.user.email = email;
    S.signedIn = true;
    S.user.name = S.user.name === "Guest" ? name : S.user.name;
    if (mode === "login" && (!S.user.name || S.user.name === "Guest")) S.user.name = name || "Member";
    save();
    UI.authMode = mode;
    startApp();
    if (mode === "signup") {
      setTimeout(() => toast(`Welcome, ${S.user.name.split(" ")[0]}. Let's set up your kitchen.`), 600);
    } else {
      toast(`Welcome back, ${S.user.name.split(" ")[0]}.`);
    }
    return;
  }

  if (kind === "add-ingredient" || kind === "add-ingredient-modal") {
    const raw = String(data.get("ingredient") || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!raw) { toast("Type an ingredient first.", "warn"); return; }
    let found = INGREDIENTS.find((i) => i.name.toLowerCase() === raw || i.id === raw)
      || INGREDIENTS.find((i) => i.name.toLowerCase().includes(raw) && raw.length > 2);
    let isCustom = false;
    if (!found) {
      if (raw.length < 2) { toast("Type at least two letters.", "warn"); return; }
      found = findCustomFood(raw);
      isCustom = true;
    }
    if (!found) { toast("Could not add that ingredient. Try a shorter name.", "warn"); return; }
    const alreadyHave = pantryQty(found.id) > 0;
    addPantry(found.id, 1);
    if (kind === "add-ingredient-modal") closeModal();
    render();
    if (isCustom && !alreadyHave) toast(`${found.name} added under “My items”.`);
    else if (alreadyHave) toast(`${found.name} quantity updated to ${pantryQty(found.id)}.`);
    else toast(`${found.name} added to your fridge.`);
    return;
  }

  if (kind === "onboarding") {
    S.user.diet = String(data.get("diet") || "veg");
    S.user.goal = String(data.get("goal") || "maintain");
    S.user.budget = Number(data.get("budget") || 150);
    S.user.allergies = data.getAll("allergy").map(String).filter(Boolean);
    S.user.customAllergies = parseCustomAllergies(data.get("customAllergy"));
    S.onboarded = true;
    save(); closeModal(); render();
    const flagged = S.user.allergies.length + S.user.customAllergies.length;
    toast(`Welcome, ${S.user.name.split(" ")[0]}. ${flagged ? flagged + " allergen" + (flagged === 1 ? "" : "s") + " flagged on every recipe." : "Your kitchen is ready."}`);
    return;
  }

  if (kind === "profile") {
    const nextName = String(data.get("name") || S.user.name).trim();
    const nextEmail = String(data.get("email") || "").trim().toLowerCase();
    if (nextName.length >= 2) S.user.name = nextName;
    if (nextEmail) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nextEmail)) { toast("That email does not look right.", "warn"); return; }
      S.user.email = nextEmail;
      S.account = Object.assign({ joined: Date.now() }, S.account, { name: S.user.name, email: nextEmail });
    }
    if (S.account) S.account.name = S.user.name;
    S.user.role = "Member";
    S.user.diet = String(data.get("diet") || S.user.diet);
    S.user.goal = String(data.get("goal") || S.user.goal);
    S.user.allergies = data.getAll("allergy").map(String).filter(Boolean);
    S.user.customAllergies = parseCustomAllergies(data.get("customAllergy"));
    S.user.allergyNote = String(data.get("allergyNote") || "").trim();
    save(); closeModal(); render();
    const flagged = S.user.allergies.length + S.user.customAllergies.length;
    toast(flagged
      ? `Saved. ${RECIPES.filter(hasAllergyConflict).length} recipes now carry a warning for you.`
      : "Profile updated.");
    return;
  }

  if (kind === "macro-targets") {
    const next = {};
    ["kcal", "protein", "carbs", "fat"].forEach((key) => {
      const v = Number(data.get(key));
      if (Number.isFinite(v) && v > 0) next[key] = Math.round(v);
    });
    if (!next.kcal) { toast("Enter a daily calorie target first.", "warn"); return; }
    S.user.macroTargets = next;
    save(); closeModal(); render();
    toast("Macro targets saved. Your rings now follow them.");
    return;
  }

  if (kind === "goal") {
    S.user.goal = String(data.get("goal") || S.user.goal);
    S.user.diet = String(data.get("diet") || S.user.diet);
    S.user.budget = Number(data.get("budget") || S.user.budget);
    save(); closeModal(); render(); toast("Targets updated.");
    return;
  }

  if (kind === "post") {
    const text = String(data.get("post") || "").trim();
    if (!text) { toast("Write something first.", "warn"); return; }
    S.posts.unshift({
      id: uid("c"), author: S.user.name.split(" ")[0], initials: initials(S.user.name),
      time: "now", tag: String(data.get("tag") || "Fridge win"), text, likes: 0,
    });
    save(); render(); toast("Posted to the community.");
    return;
  }

  if (kind === "comment") {
    const text = String(data.get("comment") || "").trim();
    if (!text) return;
    const postId = form.dataset.id;
    if (!S.comments[postId]) S.comments[postId] = [];
    S.comments[postId].push({ author: S.user.name.split(" ")[0], text, time: "now" });
    save(); openCommentModal(postId); toast("Comment added.");
    return;
  }

  if (kind === "checkout-method") {
    if (!UI.checkout) return;
    const result = validateCheckoutMethod(data);
    if (result.error) { toast(result.error, "warn"); return; }
    UI.checkout.draft = result.method;
    UI.checkout.step = "pay";
    renderCheckoutModal();
    return;
  }

  if (kind === "chat") {
    sendConcierge(data.get("message"));
    return;
  }

  if (kind === "scan-add") {
    completeScanAdd(form);
    return;
  }

  if (kind === "scan-barcode") {
    scanBarcode(data.get("barcode"));
    return;
  }

  if (kind === "metrics") {
    const fields = ["capacity", "peak", "response", "rework", "repeat", "beta", "wau", "revenue", "csat", "readiness"];
    fields.forEach((f) => { S.metrics[f] = Number(data.get(f) || 0); });
    save(); closeModal(); render(); toast("Metrics updated across the app.");
    return;
  }

  if (kind === "issue") {
    S.issues.unshift({
      id: uid("ISS"), title: String(data.get("title") || "").trim(), root: String(data.get("root") || "").trim(),
      priority: String(data.get("priority") || "P2"), stage: 0, owner: String(data.get("owner") || "Sakshi"), age: "now",
    });
    save(); closeModal(); render(); toast("Issue opened at Identify.");
    return;
  }

  if (kind === "feedback") {
    S.feedback.unshift({
      id: uid("FB"), author: String(data.get("author") || "Student").trim(),
      channel: String(data.get("channel") || "In-app"), text: String(data.get("text") || "").trim(), age: "now", opened: false,
    });
    save(); closeModal(); render(); toast("Feedback added to the inbox.");
    return;
  }

  if (kind === "outreach") {
    S.outreach.push({
      id: uid("P"), partner: String(data.get("partner") || "").trim(), category: String(data.get("category") || "").trim(),
      contact: String(data.get("contact") || "").trim(), date: "Today",
      status: String(data.get("status") || "Intro call"), next: String(data.get("next") || "Follow up").trim(),
    });
    save(); closeModal(); render(); toast("Partner added to the pipeline.");
    return;
  }

  if (kind === "partner") {
    const org = String(data.get("org") || "").trim();
    S.outreach.push({
      id: uid("P"), partner: org, category: String(data.get("type") || "Inbound"),
      contact: String(data.get("name") || "").trim(), date: "Today", status: "Intro call", next: "Reply to intro",
    });
    S.messages.push({ name: String(data.get("name") || ""), org, email: String(data.get("email") || ""), note: String(data.get("note") || ""), date: dateKey() });
    notify("New intro request", `${org} · ${data.get("type")}`, "users");
    save(); closeModal(); render();
    openModal(`<div class="success-modal">
      <div class="success-icon">${icon("check", 30)}</div>
      <div class="kicker">REQUEST SAVED</div>
      <h2>Thank you.</h2>
      <p>Your intro is now in the Smart Meal outreach pipeline. We reply within one working day.</p>
      <div class="success-lines"><div><span>Partner</span><b>${esc(org)}</b></div><div><span>Route</span><b>Intro call</b></div></div>
      <button class="btn btn-dark full" data-action="close-modal">Done</button>
    </div>`);
    return;
  }
}

/* ---------- formatting-only events ---------- */

function copyText(text, message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(message)).catch(() => toast(text));
  } else {
    toast(text);
  }
}
function shareText(text) {
  if (navigator.share) {
    navigator.share({ title: "Smart Meal", text, url: location.href }).catch(() => {});
  } else {
    copyText(text, "Copied to clipboard.");
  }
}

/* ---------- install ---------- */

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  toast("Smart Meal can be installed as a desktop app.", "ok");
});

function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.finally(() => { deferredPrompt = null; });
    return;
  }
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  openModal(`${modalHead("DESKTOP APP", standalone ? "Already installed" : "Install Smart Meal", "It runs like a native app, offline too.")}
    <div class="install-steps">
      <div><b>Chrome / Edge</b><p>Open the browser menu → <em>Install Smart Meal</em> or click the install icon in the address bar.</p></div>
      <div><b>Safari on macOS</b><p>File → <em>Add to Dock</em>. It opens in its own window and keeps your data locally.</p></div>
      <div><b>iPhone / iPad</b><p>Share → <em>Add to Home Screen</em>.</p></div>
    </div>
    <div class="modal-actions"><button class="btn btn-dark" data-action="close-modal">Got it</button></div>`);
}

/* ---------- wiring ---------- */

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) {
    document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
    return;
  }
  if (el.dataset.action !== "toggle-notif" && el.dataset.action !== "toggle-account" && el.dataset.action !== "toggle-lang") {
    const insidePop = el.closest(".popover");
    if (!insidePop) document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
  }
  if (el.classList.contains("modal-backdrop") && e.target !== el) {
    // clicks inside the modal itself are handled by the modal's stop action
    return;
  }
  handleAction(el.dataset.action, el);
});

document.addEventListener("submit", (e) => {
  const form = e.target.closest("form[data-form]");
  if (!form) return;
  e.preventDefault();
  handleSubmit(form);
});

document.addEventListener("input", (e) => {
  if (e.target.name === "cardNumber" && UI.checkout) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = digits.replace(/(.{4})/g, "$1 ").trim();
    return;
  }
  if (e.target.name === "expiry" && UI.checkout) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    return;
  }
  if (e.target.name === "vpa" && UI.checkout) {
    e.target.value = e.target.value.replace(/\s/g, "").toLowerCase();
    return;
  }
  if (e.target.id === "global-search") {
    const box = document.getElementById("search-results");
    if (box) box.innerHTML = searchResults(e.target.value);
    return;
  }
  if (e.target.id === "recipe-search") {
    UI.recipeQuery = e.target.value;
    const q = UI.recipeQuery.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll("#recipe-grid .recipe-card").forEach((card) => {
      const hit = !q || card.textContent.toLowerCase().includes(q);
      card.style.display = hit ? "" : "none";
      if (hit) visible += 1;
    });
    const count = document.getElementById("recipe-count");
    if (count) count.textContent = visible;
    const empty = document.getElementById("recipe-empty");
    if (empty) empty.classList.toggle("hidden", visible > 0);
    const clear = document.querySelector(".clear-search");
    if (clear) clear.classList.toggle("hidden", !q);
  }
});

document.addEventListener("change", (e) => {
  if (e.target.matches('[data-action="scan-correct"]')) {
    const index = Number(e.target.dataset.index);
    const item = UI.scan.results[index];
    if (!item) return;
    const next = INGREDIENTS.find((x) => x.id === e.target.value);
    if (!next) return;
    item.id = next.id;
    item.confidence = Math.max(item.confidence, 88);
    const row = e.target.closest(".scan-found-row");
    if (row) {
      const checkbox = row.querySelector('input[name="item"]');
      if (checkbox) checkbox.value = next.id;
      const emoji = row.querySelector(".scan-found-emoji");
      if (emoji) emoji.textContent = next.emoji;
      const name = row.querySelector(".scan-found-copy b");
      if (name) name.textContent = next.name;
      const unit = row.querySelector(".scan-found-unit");
      if (unit) unit.textContent = next.unit;
    }
    toast(`Corrected to ${next.name}.`);
    return;
  }
  if (e.target.matches('[data-action="voice-lang-select"]')) {
    UI.voice.lang = e.target.value;
    UI.voice.step = 0;
    const wasPlaying = UI.voice.playing;
    voiceClearTimers();
    UI.voice.speakToken = (UI.voice.speakToken || 0) + 1;
    stopSpeaking();
    UI.voice.playing = false;
    UI.voice.paused = false;
    voiceRender();
    if (wasPlaying) voiceSpeakCurrent();
    else voiceSetStatus(hasRecipeVoice(UI.voice.lang)
      ? tr("Voice language changed. Tap Start cooking to hear it.")
      : tr("Steps for this language are read in English for now."));
    return;
  }
  if (e.target.matches('[data-action="recipe-sort"]')) {
    UI.recipeSort = e.target.value;
    render();
    return;
  }
  if (e.target.id === "scan-file") {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast("Choose a photo file to scan.", "warn");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      UI.scan.status = "scanning";
      UI.scan.preview = String(reader.result);
      UI.scan.results = [];
      render();
      scanUploadedImage(String(reader.result), file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 28) || "Uploaded shelf");
    };
    reader.readAsDataURL(file);
  }
});

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openSearch();
    return;
  }
  if (e.key === "Escape") {
    closeModal();
    document.body.classList.remove("sidebar-open");
    document.querySelectorAll(".popover").forEach((p) => { p.hidden = true; });
    return;
  }
  if (e.key === "Enter" && e.target.id === "global-search") {
    const first = document.querySelector("#search-results [data-action='search-go']");
    if (first) first.click();
    return;
  }
  if (e.key === "Enter" && e.target.matches(".recipe-card[data-action='open-recipe']")) {
    e.preventDefault();
    openRecipeModal(e.target.dataset.id);
  }
});

window.addEventListener("hashchange", render);

/* The static shell is in index.html; this starts the app. */
/* ---------- trial clock ---------- */

function updateTrialChrome() {
  const active = trialActive();
  document.querySelectorAll("[data-trial-clock]").forEach((el) => {
    el.textContent = active ? mmss(trialLeft()) : "00:00";
    el.classList.toggle("urgent", active && trialLeft() < 5 * 60 * 1000);
  });
  const chip = document.getElementById("trial-chip");
  if (chip) chip.classList.toggle("hidden", !active);
}

function startTrialClock() {
  if (UI.trialTimer) { clearInterval(UI.trialTimer); UI.trialTimer = null; }
  if (S.plan === "trial" && !trialActive()) { S.plan = "free"; save(); }
  updateTrialChrome();
  if (!trialActive()) return;
  UI.trialTimer = setInterval(() => {
    if (!trialActive()) {
      clearInterval(UI.trialTimer);
      UI.trialTimer = null;
      if (S.plan === "trial") { S.plan = "free"; save(); }
      updateTrialChrome();
      render();
      toast("Your free Pro hour has ended. Everything you logged is still yours.", "warn");
      return;
    }
    updateTrialChrome();
  }, 1000);
}

function boot() {
  applyTheme(S.theme);
  document.querySelectorAll(".nav-ic[data-ic]").forEach((el) => {
    el.innerHTML = icon(el.dataset.ic, 18);
  });
  // Voices load asynchronously in Chrome; refresh the voice modal label when they arrive.
  if (voiceAvailable() && "onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      if (UI.voice && UI.voice.recipeId && document.getElementById("voice-speak-state")) voiceRender();
    };
  }

  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { updateTrialChrome(); updateScrollProgress(); }
  });

  if (!S.account || !S.signedIn) {
    showAuth(S.account ? "login" : "signup");
    updateTrialChrome();
    return;
  }

  render();
  if (!S.onboarded) setTimeout(openOnboarding, 620);
  startTrialClock();
  updateScrollProgress();
}

boot();
