/* Smart Meal — page renderers. */

/* ---------- shared bits ---------- */

function pageHead(kicker, title, sub, actions = "") {
  return `<div class="page-head">
    <div class="page-head-copy">
      <div class="kicker">${esc(kicker)}</div>
      <h1>${title}</h1>
      ${sub ? `<p class="page-sub">${sub}</p>` : ""}
    </div>
    ${actions ? `<div class="page-actions">${actions}</div>` : ""}
  </div>`;
}

function sectionHead(kicker, title, action = "") {
  return `<div class="section-head">
    <div>
      ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
      <h2>${esc(title)}</h2>
    </div>
    ${action || ""}
  </div>`;
}

function pill(text, tone = "sage") {
  return `<span class="pill pill-${tone}">${esc(text)}</span>`;
}

function emptyState(iconName, title, sub, action = "") {
  return `<div class="empty">
    <div class="empty-icon">${icon(iconName, 26)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(sub)}</p>
    ${action}
  </div>`;
}

function ringSvg(pct, size = 84, stroke = 8, tone = "green") {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - clamp(pct, 0, 100) / 100);
  return `<svg class="ring ring-${tone}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-track" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fill" stroke-width="${stroke}"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
  </svg>`;
}

function macroBar(label, value, target, tone) {
  const pct = clamp(Math.round((value / target) * 100), 0, 100);
  return `<div class="macro-row">
    <div class="macro-label"><span>${esc(label)}</span><span><b>${Math.round(value)}</b> / ${target} g</span></div>
    <div class="bar"><i class="bar-fill bar-${tone}" style="width:${pct}%"></i></div>
  </div>`;
}

function recipeCard(r) {
  const m = r.match || matchRecipe(r);
  const fav = S.favorites.includes(r.id);
  const missing = m.missing.length;
  const allergens = recipeAllergens(r);
  const conflicts = recipeConflicts(r);
  const allergenLine = conflicts.length
    ? `<div class="recipe-allergens warn">${icon("alert", 12)} Contains your allergen: ${conflicts.join(", ")}</div>`
    : allergens.length
      ? `<div class="recipe-allergens">Contains ${allergens.join(" · ")}</div>`
      : `<div class="recipe-allergens none">No common allergens</div>`;
  return `<article class="recipe-card ${conflicts.length ? "has-allergen" : ""}" data-action="open-recipe" data-id="${r.id}" tabindex="0" role="button" aria-label="Open ${esc(recipeName(r))}">
    <div class="recipe-art" style="background:linear-gradient(145deg, ${r.tone[0]}, ${r.tone[1]})">
      <img class="recipe-photo" src="assets/recipes/${r.id}.jpg" alt="${esc(recipeName(r))}" loading="lazy" onerror="this.classList.add('missing')">
      <span class="recipe-emoji">${r.emoji}</span>
      <span class="recipe-video-flag">${icon("play", 10)} Video</span>
      <button class="fav-btn ${fav ? "on" : ""}" data-action="toggle-fav" data-id="${r.id}" aria-label="Save recipe">${icon("heart", 17)}</button>
      <span class="recipe-match ${m.ready ? "ready" : ""}">${m.ready ? "Ready to cook" : m.pct + "% match"}</span>
    </div>
    <div class="recipe-body">
      <div class="recipe-title-row">
        <h3>${esc(recipeName(r))}</h3>
        <span class="recipe-rating">★ ${r.rating}</span>
      </div>
      <p class="recipe-blurb">${esc(r.blurb)}</p>
      ${allergenLine}
      <div class="recipe-meta">
        <span>${icon("clock", 14)} ${r.minutes} min</span>
        <span>${icon("wallet", 14)} Rs ${r.cost}</span>
        <span>${r.kcal} kcal</span>
      </div>
      <div class="recipe-tags">${r.diet.slice(0, 2).map((d) => `<span class="tag">${esc(d)}</span>`).join("")}<span class="tag tag-ghost">${missing ? missing + " missing" : "0 missing"}</span></div>
    </div>
  </article>`;
}

function miniRecipe(r, index) {
  const m = matchRecipe(r);
  const conflicts = recipeConflicts(r);
  return `<button class="mini-recipe ${conflicts.length ? "has-allergen" : ""}" data-action="open-recipe" data-id="${r.id}">
    <span class="mini-index">${String(index + 1).padStart(2, "0")}</span>
    <span class="mini-art" style="background:linear-gradient(145deg, ${r.tone[0]}, ${r.tone[1]})"><img src="assets/recipes/${r.id}.jpg" alt="" loading="lazy" onerror="this.classList.add('missing')"><i>${r.emoji}</i></span>
    <span class="mini-copy">
      <b>${esc(recipeName(r))}</b>
      <small>${r.minutes} min · Rs ${r.cost} · ${m.pct}% match</small>
      ${conflicts.length ? `<small class="mini-allergen">${icon("alert", 10)} Contains ${conflicts.join(" · ")}</small>` : ""}
    </span>
    <span class="mini-arrow">${icon("arrow", 16)}</span>
  </button>`;
}


/* ---------- trials, allergies and premium ---------- */

function trialBanner() {
  return `<section class="trial-banner">
    <div class="trial-banner-copy">
      <span class="pill pill-gold">${icon("spark", 13)} Premium hour</span>
      <div><b>Your free Pro hour is running.</b><span>Full diet plan, live intake and endless recipe ideas are unlocked.</span></div>
    </div>
    <div class="trial-banner-side">
      <span class="trial-clock" data-trial-clock>${mmss(trialLeft())}</span>
      <button class="btn btn-dark sm" data-action="go" data-page="pro">Open premium ${icon("arrow", 13)}</button>
    </div>
  </section>`;
}

function allergyBar() {
  const mine = allergyList();
  const customs = customAllergyList();
  const any = mine.length + customs.length;
  const conflicts = RECIPES.filter(hasAllergyConflict).length;
  return `<div class="allergy-bar panel">
    <div class="allergy-bar-main">
      <span class="allergy-icon">${icon("shield", 17)}</span>
      <div>
        <b>Allergies & intolerances</b>
        <small>${any ? `${any} flagged · ${conflicts} of ${RECIPES.length} recipes contain them` : "Not set yet. Add yours and every recipe gets checked before you cook."}</small>
      </div>
    </div>
    <div class="allergy-chips">
      ${mine.map((a) => `<span class="chip chip-allergy">${esc(a)}</span>`).join("")}
      ${customs.map((a) => `<span class="chip chip-allergy chip-custom">${esc(a)}</span>`).join("")}
      <button class="btn btn-ghost xs" data-action="edit-profile">${icon("edit", 13)} ${any ? "Edit allergies" : "Add allergies"}</button>
    </div>
    ${any ? `<label class="switch-row"><input type="checkbox" data-action="toggle-hide-allergens" ${UI.hideAllergens ? "checked" : ""}> Hide the ${conflicts} recipes that contain my allergens</label>` : ""}
  </div>`;
}

function premiumPlan() {
  const pool = recipesForDiet(S.user.diet);
  const safe = pool.filter((r) => !hasAllergyConflict(r));
  const list = safe.length >= 3 ? safe : pool;
  const days = Array.from({ length: 7 }, (_, i) => weekdayShort(new Date(2024, 0, 1 + i), "short"));
  return days.map((day, i) => ({
    day,
    breakfast: list[i % list.length],
    lunch: list[(i + 4) % list.length],
    dinner: list[(i + 8) % list.length],
  }));
}

function premiumSuggestions() {
  const pool = recipesForDiet(S.user.diet).filter((r) => !hasAllergyConflict(r));
  const readyFirst = pool.slice().sort((a, b) => Number(matchRecipe(b).ready) - Number(matchRecipe(a).ready));
  return readyFirst.slice(0, 5);
}

function premiumHourSection() {
  const plan = premiumPlan();
  const totals = macroTotals();
  const tg = targets();
  const suggestions = premiumSuggestions();
  const meals = todayMeals();
  return `<section class="premium-hour panel" id="premium-hour">
    <div class="premium-hour-head">
      <div>
        <div class="kicker">YOUR FREE HOUR</div>
        <h2>Everything Pro does, for 60 minutes.</h2>
        <p>No card, no renewal. The hour ends by itself — keep it only if it earns it.</p>
      </div>
      <div class="premium-clock">
        <span>Ends in</span>
        <b data-trial-clock>${mmss(trialLeft())}</b>
        <button class="btn btn-gold sm" data-action="upgrade" data-billing="monthly">Keep Pro — Rs 99</button>
      </div>
    </div>

    <div class="premium-grid">
      <div class="premium-card plan-card">
        <div class="premium-card-head"><h3>A week of meals</h3><span class="pill pill-sage">${S.user.diet === "non-veg" ? "Everything" : S.user.diet === "vegan" ? "Vegan" : "Vegetarian"}</span></div>
        <div class="diet-plan">
          ${plan.map((d) => `<div class="diet-row">
            <span class="diet-day">${d.day}</span>
            <span><b>${esc(recipeName(d.breakfast))}</b><small>breakfast</small></span>
            <span><b>${esc(recipeName(d.lunch))}</b><small>lunch</small></span>
            <span><b>${esc(recipeName(d.dinner))}</b><small>dinner</small></span>
          </div>`).join("")}
        </div>
        <p class="fine">Built from ${recipesForDiet(S.user.diet).length} recipes that fit your diet and avoid your allergies.</p>
      </div>

      <div class="premium-card intake-card">
        <div class="premium-card-head"><h3>Today's intake</h3><span class="pill pill-gold">${totals.kcal} / ${tg.kcal} kcal</span></div>
        <div class="intake-bars">
          ${macroBar("Protein", totals.protein, tg.protein, "green")}
          ${macroBar("Carbs", totals.carbs, tg.carbs, "gold")}
          ${macroBar("Fat", totals.fat, tg.fat, "terra")}
        </div>
        <div class="intake-facts">
          <div><b>${meals.length}</b><span>meals logged</span></div>
          <div><b>${Math.max(0, tg.kcal - totals.kcal)}</b><span>kcal left</span></div>
          <div><b>${waterToday()}/8</b><span>glasses of water</span></div>
        </div>
        <button class="btn btn-ghost sm full" data-action="go" data-page="nutrition">Log something ${icon("arrow", 13)}</button>
      </div>
    </div>

    <div class="premium-card suggest-card-wrap">
      <div class="premium-card-head">
        <h3>Ideas that keep coming</h3>
        <button class="btn btn-ghost xs" data-action="suggest-next">${icon("refresh", 13)} Another idea</button>
      </div>
      <div class="suggest-list" id="suggest-list">
        ${suggestions.map((r, i) => {
          const m = matchRecipe(r);
          return `<button class="suggest-item ${i === 0 ? "active" : ""}" data-action="open-recipe" data-id="${r.id}">
            <img src="assets/recipes/${r.id}.jpg" alt="" loading="lazy">
            <span class="suggest-copy"><b>${esc(recipeName(r))}</b><small>${r.minutes} min · Rs ${r.cost} · ${m.ready ? "ready now" : m.pct + "% match"}</small></span>
            <span class="suggest-arrow">${icon("arrow", 15)}</span>
          </button>`;
        }).join("")}
      </div>
    </div>
  </section>`;
}

function socialLinks(compact = false) {
  return `<div class="socials ${compact ? "socials-compact" : ""}">
    <a href="${SOCIALS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram", 16)}</a>
    <a href="mailto:${SOCIALS.email}" aria-label="Email">${icon("mail", 16)}</a>
  </div>`;
}

function appFooter() {
  return `<footer class="app-footer">
    <div class="footer-brand"><img class="footer-logo" src="assets/logo.svg" alt="" width="26" height="26"><span>Smart Meal · The Ascent</span></div>
    <div class="footer-mid">${SOCIALS.handle} · ${SOCIALS.city} · December 2026</div>
    <div class="footer-right">${socialLinks(true)}<a class="footer-mail" href="mailto:${SOCIALS.email}">${SOCIALS.email}</a></div>
  </footer>`;
}

/* ---------- dashboard ---------- */

function viewDashboard() {
  const totals = macroTotals();
  const tg = targets();
  const ready = RECIPES.filter((r) => matchRecipe(r).ready).length;
  const matches = topMatches(3);
  const challenge = challengeProgress();
  const lastPost = S.posts[0];
  const week = weekKcal();
  const weekMax = Math.max(2400, ...week.map((w) => w.kcal));
  const cookedThisWeek = week.reduce((n, w) => n + (w.kcal > 0 ? 1 : 0), 0);
  const kcalPct = Math.round((totals.kcal / tg.kcal) * 100);

  return `
  ${pageHead(
    prettyDate().toUpperCase() + " · " + tr(S.user.role).toUpperCase(),
    `${t(greeting())}, ${esc(S.user.name.split(" ")[0])}.`,
    `${S.pantry.length} ingredients in your kitchen · ${ready} ${ready === 1 ? "recipe is" : "recipes are"} ready to cook right now.`,
    `<button class="btn btn-ghost" data-action="go" data-page="scanner">${icon("camera", 16)} Scan fridge</button>
     <button class="btn btn-dark" data-action="cook-fridge">${icon("spark", 16)} Cook from my fridge</button>`
  )}

  ${trialActive() ? trialBanner() : ""}
  <section class="hero-panel">
    <div class="hero-copy">
      <div class="hero-kicker">THE 6 PM FRIDGE RESCUE</div>
      <h2>Dinner is already<br>in your kitchen.</h2>
      <p>Smart Meal turns what is already in your kitchen into a 15-minute meal — then routes only the missing bits to a partner.</p>
      <div class="hero-actions">
        <button class="btn btn-gold" data-action="cook-fridge">Find my dinner ${icon("arrow", 15)}</button>
        <button class="btn btn-ghost-light" data-action="go" data-page="fridge">Open my fridge</button>
      </div>
      <div class="hero-meta">
        <span>${icon("flame", 15)} ${S.streak.count}-day streak</span>
        <span>${icon("clock", 15)} avg 12 min</span>
        <span>${proAccess() ? (trialActive() ? "Premium hour" : "Pro member") : "Free plan"}</span>
      </div>
    </div>
    <div class="hero-art">
      <img src="assets/salad.webp" alt="A bowl of fresh salad" loading="eager">
      <div class="hero-float hero-float-a"><b>${matches[0] ? matches[0].match.pct : 0}%</b><span>fridge match</span></div>
      <div class="hero-float hero-float-b"><b>Rs ${matches[0] ? matches[0].cost : 0}</b><span>per plate</span></div>
    </div>
  </section>

  <div class="stat-row">
    <div class="stat-card"><span class="stat-icon sage">${icon("fridge", 18)}</span><div><b data-count="${S.pantry.length}">0</b><span>pantry items</span></div></div>
    <div class="stat-card"><span class="stat-icon green">${icon("spark", 18)}</span><div><b data-count="${ready}">0</b><span>ready to cook</span></div></div>
    <div class="stat-card"><span class="stat-icon gold">${icon("activity", 18)}</span><div><b data-count="${totals.kcal}">0</b><span>kcal today</span></div></div>
    <div class="stat-card"><span class="stat-icon terra">${icon("flame", 18)}</span><div><b data-count="${S.streak.count}">0</b><span>day streak</span></div></div>
  </div>

  <div class="impact-strip">
    <span>${icon("leaf", 17)} <b>12 kg</b> food rescued this month</span>
    <span>${icon("wallet", 17)} <b>Rs 1,840</b> saved by cooking at home</span>
    <span>${icon("bag", 17)} <b>38</b> delivery orders avoided</span>
    <span class="impact-tag">ZERO-WASTE KITCHEN</span>
  </div>

  <div class="dash-grid">
    <div class="dash-main">
      <section class="panel">
        ${sectionHead("BEST MATCHES", "Ready to cook", `<button class="link-btn" data-action="go" data-page="recipes">All recipes ${icon("arrow", 14)}</button>`)}
        <div class="mini-list">${matches.map(miniRecipe).join("")}</div>
      </section>

      <section class="panel week-panel">
        ${sectionHead("YOUR WEEK", "Cooking rhythm", `<button class="link-btn" data-action="go" data-page="nutrition">Open nutrition ${icon("arrow", 14)}</button>`)}
        <div class="week-chart compact">
          <div class="week-target" style="bottom:${Math.round((tg.kcal / weekMax) * 100)}%"><span>${tg.kcal}</span></div>
          ${week.map((w) => `<div class="week-col">
            <div class="week-bar-wrap"><i class="${w.kcal > tg.kcal ? "over" : ""}" style="height:${clamp(Math.round((w.kcal / weekMax) * 100), 3, 100)}%"></i></div>
            <span>${w.label}</span>
          </div>`).join("")}
        </div>
        <div class="week-facts">
          <div><b>${cookedThisWeek}/7</b><span>days cooked at home</span></div>
          <div><b>${Math.round(week.reduce((s, w) => s + w.kcal, 0) / 7)}</b><span>avg kcal a day</span></div>
          <div><b>Rs ${Math.max(0, Math.round(week.reduce((s, w) => s + w.kcal, 0) / 7 / 12))}</b><span>avg spend a day</span></div>
        </div>
      </section>
    </div>

    <aside class="dash-side">
      <section class="panel today-panel">
        <div class="section-head tight"><div><div class="kicker">TODAY</div><h2>Your plate</h2></div><button class="icon-btn" data-action="go" data-page="nutrition" aria-label="Open nutrition">${icon("arrow", 16)}</button></div>
        <div class="today-ring">
          <div class="ring-wrap">${ringSvg(clamp(kcalPct, 0, 100), 108, 9)}<div class="ring-center"><b>${totals.kcal}</b><span>of ${tg.kcal} kcal</span></div></div>
          <div class="today-macros">
            ${macroBar("Protein", totals.protein, tg.protein, "green")}
            ${macroBar("Carbs", totals.carbs, tg.carbs, "gold")}
            ${macroBar("Fat", totals.fat, tg.fat, "terra")}
          </div>
        </div>
        <div class="water-row">
          <span>${icon("drop", 15)} Water</span>
          <div class="water-dots">${Array.from({ length: 8 }, (_, i) => `<button class="water-dot ${i < waterToday() ? "on" : ""}" data-action="water" data-index="${i + 1}" aria-label="Set water to ${i + 1} glasses"></button>`).join("")}</div>
          <b>${waterToday()}/8</b>
        </div>
        <div class="meal-mini">
          ${todayMeals().slice(-2).map((m) => `<div><span>${m.emoji}</span><b>${esc(m.name)}</b><small>${m.kcal} kcal</small></div>`).join("") || `<p class="muted small">Nothing logged yet. Cook something.</p>`}
        </div>
      </section>

      <section class="panel challenge-mini">
        <div class="kicker">7-DAY CHALLENGE</div>
        <h2>Fridge Rescue Streak</h2>
        <p>Cook three meals from home stock in seven days and unlock a week of Pro.</p>
        <div class="streak-dots">${challenge.days.map((d) => `<span class="${d.done ? "done" : ""}" title="${d.date}"></span>`).join("")}</div>
        <div class="challenge-foot"><b>${challenge.done} / 7 days</b><button class="link-btn" data-action="go" data-page="community">Open challenge ${icon("arrow", 13)}</button></div>
      </section>

      <section class="panel community-mini">
        <div class="kicker">FROM THE COMMUNITY</div>
        <div class="mini-post">
          <span class="avatar sm">${esc(lastPost.initials)}</span>
          <div><b>${esc(lastPost.author)}</b><p>${esc(lastPost.text)}</p><small>${lastPost.time} · ${lastPost.likes} likes</small></div>
        </div>
        <button class="btn btn-ghost full" data-action="go" data-page="community">Open community</button>
      </section>
    </aside>
  </div>`;
}

/* ---------- fridge ---------- */

const QUICK_PACKS = {
  hostel: ["rice", "eggs", "onion", "tomato", "potato", "bread", "milk", "oil", "salt", "turmeric", "chili"],
  veg: ["spinach", "capsicum", "carrot", "cucumber", "peas", "coriander", "lemon", "garlic"],
  protein: ["paneer", "chickpeas", "lentils", "soya", "yogurt", "eggs"],
  breakfast: ["oats", "banana", "peanut", "honey", "bread", "milk"],
};

function viewFridge() {
  const matches = topMatches(3);
  const missed = missingFrequency();
  const cats = ING_CATS.map((cat) => ({
    cat,
    items: S.pantry
      .filter((p) => (ingredientById(p.id) || {}).cat === cat)
      .map((p) => ({ ...p, ing: ingredientById(p.id) }))
      .filter((p) => p.ing),
  }));
  const others = S.pantry
    .filter((p) => {
      const ing = ingredientById(p.id);
      return ing && !ING_CATS.includes(ing.cat);
    })
    .map((p) => ({ ...p, ing: ingredientById(p.id) }));
  if (others.length) cats.push({ cat: "My items", items: others });

  return `
  ${pageHead(
    "MY KITCHEN",
    "The fridge, digitised.",
    "Scan a shelf or add what you already have. Smart Meal only suggests what you can actually cook.",
    `<button class="btn btn-ghost" data-action="go" data-page="scanner">${icon("camera", 16)} Scan shelf</button>
     <button class="btn btn-dark" data-action="add-ingredient-modal">${icon("plus", 16)} Add ingredient</button>`
  )}

  <div class="fridge-grid">
    <div class="fridge-main">
      <section class="panel add-panel">
        <div class="add-head">
          <div>
            <div class="kicker">QUICK ADD</div>
            <h2>What is in your kitchen?</h2>
          </div>
          <span class="pill pill-sage">${S.pantry.length} items</span>
        </div>
        <form class="add-row" data-form="add-ingredient">
          <div class="typeahead">
            ${icon("search", 17)}
            <input name="ingredient" list="ingredient-options" placeholder="Type any ingredient — tomato, paneer, or your own (e.g. besan)…" autocomplete="off" aria-label="Add an ingredient">
          </div>
          <button class="btn btn-dark" type="submit">${icon("plus", 16)} Add</button>
        </form>
        <datalist id="ingredient-options">${INGREDIENTS.map((i) => `<option value="${esc(i.name)}"></option>`).join("")}</datalist>
        <div class="quick-packs">
          <span class="quick-label">Starter packs</span>
          <button data-action="quick-pack" data-pack="hostel">Hostel starter</button>
          <button data-action="quick-pack" data-pack="veg">Veggie top-up</button>
          <button data-action="quick-pack" data-pack="protein">Protein pack</button>
          <button data-action="quick-pack" data-pack="breakfast">Breakfast pack</button>
        </div>
      </section>

      <div class="cat-grid">
        ${cats.map(({ cat, items }) => `
          <section class="panel cat-panel">
            <div class="cat-head"><h3>${esc(cat)}</h3><span>${items.length}</span></div>
            ${items.length ? `<div class="pantry-list">
              ${items.map((p) => `<div class="pantry-item ${UI.justAddedPantry === p.id ? "just-added" : ""}" id="pantry-${esc(p.id)}">
                <span class="pantry-emoji">${p.ing.emoji}</span>
                <div class="pantry-copy"><b>${esc(p.ing.name)}</b><small>${p.qty} × ${esc(p.ing.unit || "portion")}</small></div>
                <div class="stepper">
                  <button data-action="pantry-dec" data-id="${p.id}" aria-label="Decrease">${icon("minus", 13)}</button>
                  <span>${p.qty}</span>
                  <button data-action="pantry-inc" data-id="${p.id}" aria-label="Increase">${icon("plus", 13)}</button>
                </div>
                <button class="row-x" data-action="pantry-remove" data-id="${p.id}" aria-label="Remove">${icon("x", 14)}</button>
              </div>`).join("")}
            </div>` : `<p class="muted small pad">Nothing here yet — add it above and it shows up here right away.</p>`}
          </section>`).join("")}
      </div>
    </div>

    <aside class="fridge-side">
      <section class="panel sticky-panel">
        ${sectionHead("COOK NOW", "Best matches")}
        <div class="mini-list">${matches.map(miniRecipe).join("")}</div>
        <button class="btn btn-gold full" data-action="cook-fridge">${icon("spark", 16)} See all matches</button>
      </section>

      <section class="panel">
        ${sectionHead("SHOPPING GAP", "Most missed")}
        <p class="muted small">Ingredients that block the most recipes in your kitchen.</p>
        <div class="miss-list">
          ${missed.map(({ ing, count }) => `<div class="miss-item">
            <span>${ing.emoji}</span>
            <div><b>${esc(ing.name)}</b><small>blocks ${count} recipes</small></div>
            <button class="icon-btn" data-action="add-basket" data-id="${ing.id}" aria-label="Add to basket">${icon("plus", 15)}</button>
          </div>`).join("")}
        </div>
        <button class="btn btn-ghost full" data-action="go" data-page="basket">Review basket</button>
      </section>
    </aside>
  </div>`;
}

/* ---------- food scanner ---------- */

function scanShelfArt() {
  const items = ["tomato", "onion", "spinach", "paneer", "yogurt", "lemon"];
  return `<div class="scan-shelf" aria-hidden="true">
    ${items.map((id) => {
      const ing = ingredientById(id);
      return `<span class="scan-shelf-item"><i>${ing ? ing.emoji : "•"}</i><small>${ing ? ing.name : ""}</small></span>`;
    }).join("")}
  </div>`;
}

function scanResultsHtml() {
  const st = UI.scan;
  if (st.status !== "results") return "";
  if (!st.results.length) {
    return `<div class="scan-found empty">
      <div class="scan-found-head">
        <div><div class="kicker">NO MATCH</div><h3>Nothing recognised this time</h3></div>
        <span class="pill">Try again</span>
      </div>
      <p class="muted small">Better light, one ingredient per frame, or a plain background usually fixes it. You can also add what you see by hand.</p>
      <div class="scan-found-actions">
        <button class="btn btn-gold" type="button" data-action="scan-reset">${icon("refresh", 15)} Try another photo</button>
        <button class="btn btn-ghost" type="button" data-action="add-ingredient-modal">${icon("plus", 15)} Add manually</button>
      </div>
      ${scanQuickHtml()}
    </div>`;
  }
  const avg = Math.round(st.results.reduce((s, x) => s + x.confidence, 0) / st.results.length);
  return `<div class="scan-found">
    <div class="scan-found-head">
      <div><div class="kicker">RECOGNISED</div><h3>${st.results.length === 1 ? "This looks like " + esc((ingredientById(st.results[0].id) || {}).name || "an ingredient") + "" : st.results.length + " ingredients found"}</h3></div>
      <span class="pill pill-sage">${avg}% avg confidence</span>
    </div>
    <form data-form="scan-add">
      <div class="scan-found-list">
        ${st.results.map((item, index) => {
          const ing = ingredientById(item.id);
          if (!ing) return "";
          return `<div class="scan-found-row" data-scan-row="${index}">
            <label class="scan-found-check">
              <input type="checkbox" name="item" value="${esc(item.id)}" checked aria-label="Add ${esc(ing.name)}">
              <span class="scan-found-emoji">${ing.emoji}</span>
            </label>
            <span class="scan-found-copy">
              <b>${esc(ing.name)}</b>
              <small><span class="scan-found-unit">${esc(ing.unit)}</span> · ${item.confidence}% confident</small>
              <select class="scan-correct" data-action="scan-correct" data-index="${index}" aria-label="Correct detected ingredient">
                ${INGREDIENTS.map((x) => `<option value="${x.id}" ${x.id === item.id ? "selected" : ""}>${x.emoji} ${esc(x.name)}</option>`).join("")}
              </select>
            </span>
            <span class="scan-conf ${item.confidence < 85 ? "low" : ""}">${item.confidence}%</span>
          </div>`;
        }).join("")}
      </div>
      <div class="scan-found-actions">
        <button class="btn btn-gold" type="submit">${icon("plus", 16)} Add selected to my fridge</button>
        <button class="btn btn-ghost" type="button" data-action="add-ingredient-modal">${icon("plus", 15)} Add something missing</button>
        <button class="btn btn-ghost" type="button" data-action="scan-reset">${icon("refresh", 15)} Scan again</button>
      </div>
    </form>
    <p class="fine">Recognition runs on your device. Use the dropdown to correct a wrong pick, untick anything that is not there, and add anything we missed.</p>
    ${scanQuickHtml()}
  </div>`;
}

function scanQuickHtml() {
  return `<div class="scan-quick">
    <span>Common picks</span>
    ${["onion", "tomato", "ginger", "lemon", "garlic", "potato", "spinach", "curd"].map((id) => {
      const ing = ingredientById(id);
      if (!ing) return "";
      return `<button type="button" data-action="scan-quick-add" data-id="${ing.id}">${ing.emoji} ${esc(ing.name)}</button>`;
    }).join("")}
  </div>`;
}

function viewScanner() {
  const st = UI.scan;
  const history = S.scanHistory.slice(0, 5);
  const mode = st.mode;
  return `
  ${pageHead(
    "SCAN STUDIO",
    "See it. Scan it. Cook it.",
    "Just point your camera at an ingredient — like a visual search for your kitchen. No typing.",
    `<button class="btn btn-ghost" data-action="add-ingredient-modal">${icon("plus", 16)} Add manually</button>
     <button class="btn btn-dark" data-action="go" data-page="fridge">${icon("fridge", 16)} Open my fridge</button>`
  )}

  <div class="scan-grid">
    <div class="scan-main">
      <section class="panel scan-panel">
        <div class="scan-mode-tabs">
          ${[["photo", "Photo scan", "camera"], ["barcode", "Barcode", "barcode"], ["manual", "Manual", "edit"]].map(([id, label, ic]) =>
            `<button class="${mode === id ? "active" : ""}" data-action="scan-mode" data-mode="${id}">${icon(ic, 15)} ${label}</button>`).join("")}
        </div>

        ${mode === "photo" ? `
          <div class="lens-view ${st.status}">
            <div class="scan-stage ${st.status}">
              ${st.status === "camera" ? `<video id="scan-video" autoplay playsinline muted></video>` :
                (st.preview ? `<img src="${st.preview}" alt="Shelf being scanned">` : st.status === "requesting" ? `<div class="scan-permission"><div class="scan-permission-art">${icon("camera", 38)}</div><b>Waiting for camera permission…</b><p>Tap <strong>Allow</strong> in the browser prompt so we can scan your shelf.</p></div>` :
                st.status === "denied" ? `<div class="scan-permission denied"><div class="scan-permission-art">${icon("lock", 34)}</div><b>${t("Camera blocked")}</b><p>${esc(st.error || "Allow camera access in your browser's site settings, then try again.")}</p></div>` :
                st.status === "unavailable" ? `<div class="scan-permission denied"><div class="scan-permission-art">${icon("image", 34)}</div><b>Camera unavailable</b><p>${esc(st.error || "This device could not open a camera. Upload a photo or use a demo shelf instead.")}</p></div>` :
                st.status === "idle" ? `<div class="scan-consent" id="scan-consent">
                  <div class="scan-consent-art">${icon("camera", 34)}</div>
                  <b>Can we use your camera?</b>
                  <p>Hold up a vegetable, a packet or your fridge shelf. Just like a visual search, point at one ingredient and we tell you what it is.</p>
                  <ul class="scan-consent-list">
                    <li>${icon("lock", 13)} Frames stay on your device</li>
                    <li>${icon("scan", 13)} One item fills the frame best</li>
                    <li>${icon("refresh", 13)} Fix any guess in one tap</li>
                  </ul>
                </div>` : scanShelfArt())}
              <span class="scan-corner tl"></span><span class="scan-corner tr"></span>
              <span class="scan-corner bl"></span><span class="scan-corner br"></span>
              ${st.status === "scanning" ? `<span class="scan-line"></span><div class="scan-reading">${icon("scan", 18)} Reading ingredients…</div>` : ""}
              ${st.status === "camera" ? `
                <div class="lens-top"><span class="lens-live-dot"></span><span>Visual scan · point at one ingredient</span></div>
                <span class="lens-sweep"></span>
                <div class="lens-live-card" id="lens-live-card" aria-live="polite">
                  <span class="lens-live-icon">${icon("spark", 15)}</span>
                  <span class="lens-live-copy">
                    <small>${t("Detected ingredient")}</small>
                    <b id="lens-live-name">Looking…</b>
                  </span>
                  <span class="lens-live-conf" id="lens-live-conf"></span>
                </div>
                <div class="lens-hint" id="lens-live-hint">${icon("refresh", 12)} Checking the frame every second…</div>
              ` : ""}
              ${st.status === "requesting" ? `<div class="scan-reading"><span class="spinner"></span> Requesting camera…</div>` : ""}
            </div>
            <div class="scan-controls">
              ${st.status === "idle" ? `
                <button class="btn btn-gold" data-action="scan-camera">${icon("camera", 16)} Allow camera & scan</button>
                <label class="btn btn-ghost scan-upload">${icon("image", 16)} Upload photo<input type="file" accept="image/*" id="scan-file" hidden></label>
                <button class="btn btn-ghost" data-action="scan-demo">${icon("spark", 16)} Try a demo shelf</button>
              ` : st.status === "camera" ? `
                <button class="btn btn-gold lens-shutter" data-action="scan-capture">${icon("scan", 16)} Scan this item</button>
                <button class="btn btn-ghost" data-action="scan-reset">Cancel</button>
              ` : st.status === "requesting" ? `
                <span class="scan-working"><span class="spinner"></span> Waiting for permission…</span>
                <button class="btn btn-ghost" data-action="scan-reset">Cancel</button>
              ` : st.status === "denied" || st.status === "unavailable" ? `
                <button class="btn btn-gold" data-action="scan-camera">${icon("camera", 16)} Try camera again</button>
                <label class="btn btn-ghost scan-upload">${icon("image", 16)} Upload photo<input type="file" accept="image/*" id="scan-file" hidden></label>
                <button class="btn btn-ghost" data-action="scan-demo">${icon("spark", 16)} Try a demo shelf</button>
              ` : st.status === "scanning" ? `
                <span class="scan-working"><span class="spinner"></span> Analysing photo…</span>
              ` : `
                <button class="btn btn-ghost" data-action="scan-reset">${icon("refresh", 15)} Scan another photo</button>
              `}
            </div>
          </div>
        ` : mode === "barcode" ? `
          <div class="scan-stage barcode-stage">
            <div class="barcode-art">${icon("barcode", 64)}</div>
            <p>Point the camera at the packet barcode, or type the number printed under it.</p>
          </div>
          <form class="scan-barcode-form" data-form="scan-barcode">
            <label class="field"><span>Barcode number</span>
              <input name="barcode" inputmode="numeric" placeholder="e.g. 8901234567890" autocomplete="off" data-autofocus>
            </label>
            <button class="btn btn-gold" type="submit">${icon("scan", 16)} Look up product</button>
          </form>
          <div class="scan-samples">
            <span>Try a sample</span>
            ${["8901234567890", "8901234567891", "8901234567892"].map((code) => `<button data-action="scan-barcode-sample" data-code="${code}">${code}</button>`).join("")}
          </div>
        ` : `
          <div class="scan-stage manual-stage">
            <div class="manual-art">${icon("edit", 44)}</div>
            <p>No camera? Add ingredients by hand and Smart Meal will do the matching.</p>
            <div class="manual-actions">
              <button class="btn btn-gold" data-action="add-ingredient-modal">${icon("plus", 16)} Add an ingredient</button>
              <button class="btn btn-ghost" data-action="go" data-page="fridge">Review my fridge</button>
            </div>
          </div>
        `}

        ${scanResultsHtml()}
      </section>

      <section class="panel scan-tips">
        ${sectionHead("BETTER SCANS", "Small habits, fewer misses")}
        <div class="scan-tip-grid">
          <div><span>${icon("spark", 18)}</span><b>Light it up</b><p>Open the fridge light or scan near a window. Low light is the biggest cause of misses.</p></div>
          <div><span>${icon("scan", 18)}</span><b>One shelf at a time</b><p>Six items per frame is the sweet spot. Packets and labels should face the lens.</p></div>
          <div><span>${icon("edit", 18)}</span><b>Correct, don't retry forever</b><p>If something is wrong, add it manually. Every correction makes your kitchen more accurate.</p></div>
        </div>
      </section>
    </div>

    <aside class="scan-side">
      <section class="panel">
        ${sectionHead("HOW IT WORKS", "Three seconds to a full fridge")}
        <div class="scan-steps">
          <div><b>1</b><span><b>Point</b><small>Camera, upload or a demo shelf.</small></span></div>
          <div><b>2</b><span><b>See what it is</b><small>The lens names it live with a confidence score.</small></span></div>
          <div><b>3</b><span><b>Confirm & cook</b><small>Add it to your fridge; recipes re-rank instantly.</small></span></div>
        </div>
        <div class="scan-privacy">${icon("lock", 14)} Photos stay on your device in this demo.</div>
      </section>

      <section class="panel">
        ${sectionHead("RECENT SCANS", "Scan history")}
        ${history.length ? `<div class="scan-history">
          ${history.map((s) => `<div class="scan-history-row">
            <span class="scan-history-icon">${icon(s.mode === "barcode" ? "barcode" : s.mode === "upload" ? "image" : "camera", 16)}</span>
            <div><b>${esc(s.label)}</b><small>${esc(s.date)} · ${s.items} item${s.items === 1 ? "" : "s"}</small></div>
          </div>`).join("")}
        </div>` : `<p class="muted small">No scans yet. Try a demo shelf to see how it works.</p>`}
      </section>

      <section class="panel scan-fallback">
        <div class="kicker">MANUAL FALLBACK</div>
        <h3>Camera shy?</h3>
        <p>Type an ingredient or use a starter pack. You get the same recipe matches.</p>
        <button class="btn btn-ghost full" data-action="go" data-page="fridge">${icon("fridge", 15)} Go to My Fridge</button>
      </section>
    </aside>
  </div>`;
}

/* ---------- recipes ---------- */

function viewRecipes() {
  const list = filteredRecipes();
  return `
  ${pageHead(
    "RECIPE STUDIO",
    "15 minutes. Hostel budget.",
    `${RECIPES.length} recipes, ranked by what is already in your kitchen.`,
    `<button class="btn btn-ghost" data-action="go" data-page="fridge">${icon("fridge", 16)} Edit fridge</button>`
  )}

  <div class="toolbar panel">
    <div class="toolbar-search">
      ${icon("search", 17)}
      <input id="recipe-search" value="${esc(UI.recipeQuery)}" placeholder="Search recipes, cuisines, diets…" aria-label="Search recipes">
      <button class="clear-search ${UI.recipeQuery ? "" : "hidden"}" data-action="clear-recipe-search" aria-label="Clear search">${icon("x", 14)}</button>
    </div>
    <div class="filter-group">
      <span class="filter-label">Time</span>
      ${[["all", "Any"], ["10", "≤ 10 min"], ["15", "≤ 15 min"], ["20", "≤ 20 min"]].map(([v, l]) => `<button class="chip ${UI.recipeTime === v ? "active" : ""}" data-action="recipe-time" data-value="${v}">${l}</button>`).join("")}
    </div>
    <div class="filter-group">
      <span class="filter-label">Diet</span>
      ${[["all", "All"], ["veg", "Veg"], ["vegan", "Vegan"], ["high-protein", "High protein"], ["gluten-free", "Gluten-free"]].map(([v, l]) => `<button class="chip ${UI.recipeDiet === v ? "active" : ""}" data-action="recipe-diet" data-value="${v}">${l}</button>`).join("")}
    </div>
    <label class="sort-wrap">Sort
      <select data-action="recipe-sort">
        <option value="match" ${UI.recipeSort === "match" ? "selected" : ""}>Best match</option>
        <option value="quick" ${UI.recipeSort === "quick" ? "selected" : ""}>Quickest</option>
        <option value="cheap" ${UI.recipeSort === "cheap" ? "selected" : ""}>Cheapest</option>
        <option value="protein" ${UI.recipeSort === "protein" ? "selected" : ""}>Highest protein</option>
      </select>
    </label>
  </div>

  ${allergyBar()}

  <div class="result-line"><b id="recipe-count">${list.length}</b> recipes · ranked against ${S.pantry.length} pantry items</div>

  <div class="recipe-grid" id="recipe-grid">
    ${list.map(recipeCard).join("")}
  </div>
  <div id="recipe-empty" class="${list.length ? "hidden" : ""}">${emptyState("search", "No recipes match that", "Try clearing a filter or adding one ingredient to your fridge.", `<button class="btn btn-dark" data-action="reset-recipe-filters">Reset filters</button>`)}</div>`;
}

/* ---------- nutrition ---------- */

function viewNutrition() {
  const totals = macroTotals();
  const t = targets();
  const meals = todayMeals();
  const week = weekKcal();
  const max = Math.max(2400, ...week.map((w) => w.kcal));
  const kcalPct = clamp(Math.round((totals.kcal / t.kcal) * 100), 0, 100);
  const proteinGap = Math.max(0, t.protein - Math.round(totals.protein));
  const water = waterToday();

  const insight = proteinGap > 20
    ? { icon: "🍳", title: "Protein is the gap", text: `You are ${proteinGap} g short. A paneer bowl or two eggs closes it for under Rs 50.`, action: "paneer-bowl" }
    : { icon: "✅", title: "Protein is on track", text: `You are within ${Math.max(0, proteinGap)} g of your target. Keep dinner simple.`, action: "spinach-dal" };

  return `
  ${pageHead(
    "NUTRITION",
    "Eating well, without a food diary.",
    `${prettyDate()} · ${S.user.goal === "lose" ? "cutting" : S.user.goal === "gain" ? "bulking" : "maintaining"} · ${S.user.diet} preference`,
    `<button class="btn btn-ghost" data-action="edit-targets">${icon("target", 15)} ${proAccess() ? "Macro targets" : "Macro targets · Pro"}</button>
     <button class="btn btn-ghost" data-action="edit-goal">${icon("edit", 15)} Edit goal</button>
     <button class="btn btn-dark" data-action="go" data-page="recipes">${icon("plus", 16)} Log a meal</button>`
  )}

  <div class="nutrition-grid">
    <section class="panel nutrition-main">
      <div class="nutrition-top">
        <div class="ring-wrap big">${ringSvg(kcalPct, 190, 13)}<div class="ring-center"><b>${totals.kcal}</b><span>of ${t.kcal} kcal</span><small>${Math.max(0, t.kcal - totals.kcal)} left</small></div></div>
        <div class="nutrition-macros">
          ${macroBar("Protein", totals.protein, t.protein, "green")}
          ${macroBar("Carbs", totals.carbs, t.carbs, "gold")}
          ${macroBar("Fat", totals.fat, t.fat, "terra")}
          <div class="nutrition-note">${icon("info", 14)} ${customTargetsActive()
            ? `Using your custom macro targets · <button class="link-btn" data-action="edit-targets">Edit</button>`
            : `Targets follow your ${esc(S.user.goal)} goal and ${esc(S.user.diet)} preference.${proAccess() ? ` <button class="link-btn" data-action="edit-targets">Set your own</button>` : ""}`}</div>
        </div>
      </div>

      <div class="water-card">
        <div><b>${icon("drop", 17)} Water</b><span>${water} of 8 glasses · ${Math.round(water * 250)} ml</span></div>
        <div class="water-dots large">${Array.from({ length: 8 }, (_, i) => `<button class="water-dot ${i < water ? "on" : ""}" data-action="water" data-index="${i + 1}" aria-label="Set water to ${i + 1} glasses"></button>`).join("")}</div>
      </div>

      <div class="micro-panel">
        <div class="micro-head">
          <div class="kicker">MICRONUTRIENTS · TODAY</div>
          <span class="pill ${proAccess() ? "pill-green" : "pill-gold"}">${proAccess() ? (trialActive() ? "Free hour" : "Pro unlocked") : "2 of 4 free"}</span>
        </div>
        <div class="micro-grid">
          ${[["Iron", 62, "mg"], ["Fibre", 48, "g"], ["Calcium", 54, "mg"], ["Vitamin C", 71, "mg"]].map(([label, pct, unit], i) => {
            const locked = !proAccess() && i > 1;
            return `<div class="micro-cell ${locked ? "locked" : ""}">
              <span>${label}</span>
              <b>${locked ? "Pro" : pct + "%"}</b>
              <div class="bar"><i class="bar-fill bar-green" style="width:${locked ? 0 : pct}%"></i></div>
              <small>${locked ? "Unlock with Pro" : "of daily target"}</small>
            </div>`;
          }).join("")}
        </div>
        ${!proAccess() ? `<button class="link-btn" data-action="go" data-page="pro">Unlock the full micronutrient panel ${icon("arrow", 13)}</button>` : ""}
      </div>

      <div class="section-head tight"><div><div class="kicker">TODAY</div><h2>Meals logged</h2></div><span class="pill pill-sage">${meals.length} ${meals.length === 1 ? "meal" : "meals"}</span></div>
      <div class="meal-list">
        ${meals.length ? meals.map((m) => `<div class="meal-row">
          <span class="meal-emoji">${m.emoji}</span>
          <div class="meal-copy"><b>${esc(m.name)}</b><small>${m.time} · P ${m.protein}g · C ${m.carbs}g · F ${m.fat}g</small></div>
          <span class="meal-kcal">${m.kcal} kcal</span>
          <button class="row-x" data-action="remove-meal" data-id="${m.id}" aria-label="Remove meal">${icon("x", 14)}</button>
        </div>`).join("") : `<p class="muted pad">No meals logged today. Cook something from your fridge.</p>`}
      </div>
    </section>

    <aside class="nutrition-side">
      <section class="panel">
        ${sectionHead("LAST 7 DAYS", "Calories")}
        <div class="week-chart">
          <div class="week-target" style="bottom:${Math.round((t.kcal / max) * 100)}%"><span>${t.kcal}</span></div>
          ${week.map((w) => `<div class="week-col">
            <div class="week-bar-wrap"><i class="${w.kcal > t.kcal ? "over" : ""}" style="height:${clamp(Math.round((w.kcal / max) * 100), 3, 100)}%"></i></div>
            <span>${w.label}</span>
          </div>`).join("")}
        </div>
        <div class="chart-foot"><span>Average <b>${Math.round(week.reduce((s, w) => s + w.kcal, 0) / 7)}</b> kcal</span><span>Target <b>${t.kcal}</b></span></div>
      </section>

      <section class="panel insight-card">
        <div class="insight-emoji">${insight.icon}</div>
        <h3>${esc(insight.title)}</h3>
        <p>${esc(insight.text)}</p>
        <button class="link-btn" data-action="open-recipe" data-id="${insight.action}">Open a fix ${icon("arrow", 13)}</button>
      </section>

      <section class="panel allergy-panel">
        <div class="kicker">ALLERGENS</div>
        <h3>Your safety sheet</h3>
        ${(allergyList().length + customAllergyList().length) ? `<div class="allergy-chips">${allergyList().map((a) => `<span class="chip chip-allergy">${esc(a)}</span>`).join("")}${customAllergyList().map((a) => `<span class="chip chip-allergy chip-custom">${esc(a)}</span>`).join("")}</div>
          <p class="small muted">Every recipe card and recipe sheet is checked against these. ${RECIPES.filter(hasAllergyConflict).length} of ${RECIPES.length} recipes are flagged for you.</p>` : `<p class="small muted">No allergies saved yet. Add them once and we will flag every recipe before you cook.</p>`}
        <button class="btn btn-ghost sm full" data-action="edit-profile">${icon("shield", 14)} ${(allergyList().length + customAllergyList().length) ? "Update allergies" : "Add my allergies"}</button>
      </section>

      ${proAccess() ? `<section class="panel pro-note">
        <div class="kicker">PRO NUTRITIONIST NOTE</div>
        <p>“Your fibre is coming mostly from dal and chickpeas — good. Add one fruit at breakfast and keep dinner under 600 kcal on office days.”</p>
        <small>— reviewed weekly by the Smart Meal team</small>
      </section>` : `<section class="panel locked-card">
        <div class="lock-badge">${icon("spark", 18)}</div>
        <h3>Nutritionist notes are a Pro feature</h3>
        <p>Unlock weekly notes, micronutrients and unlimited rescues for Rs 99/month.</p>
        <button class="btn btn-gold full" data-action="go" data-page="pro">See Pro</button>
      </section>`}
    </aside>
  </div>`;
}

/* ---------- basket ---------- */

function viewBasket() {
  const groups = basketGroups();
  const sub = basketSubtotal();
  const fee = deliveryFee();
  const suggestions = RECIPES.map((r) => ({ r, m: matchRecipe(r) }))
    .filter((x) => x.m.missing.length > 0 && x.m.missing.length <= 3)
    .slice(0, 3);

  return `
  ${pageHead(
    "PARTNER BASKET",
    "Only the missing bits.",
    "Your basket is grouped by the partner who can actually deliver it.",
    `<button class="btn btn-ghost" data-action="go" data-page="recipes">${icon("book", 16)} Browse recipes</button>`
  )}

  ${groups.length ? `<div class="basket-grid">
    <div class="basket-main">
      ${groups.map((g) => `<section class="panel basket-group">
        <div class="basket-partner">
          <span class="partner-logo">${esc(g.partner[0])}</span>
          <div><b>${esc(g.partner)}</b><small>${g.partner === "VeggieDirect" ? "Fresh produce · morning slots" : "Quick commerce · 20–40 min"}</small></div>
          <span class="pill pill-sage">${g.lines.length} items</span>
          <b class="partner-sub">${rs(g.subtotal)}</b>
        </div>
        <div class="basket-lines">
          ${g.lines.map((l) => `<div class="basket-line">
            <span class="basket-emoji">${l.ing.emoji}</span>
            <div class="basket-copy"><b>${esc(l.ing.name)}</b><small>${esc(l.ing.unit)} · ${rs(l.ing.price)}</small></div>
            <div class="stepper">
              <button data-action="basket-dec" data-id="${l.ing.id}" aria-label="Decrease">${icon("minus", 13)}</button>
              <span>${l.qty}</span>
              <button data-action="basket-inc" data-id="${l.ing.id}" aria-label="Increase">${icon("plus", 13)}</button>
            </div>
            <b class="line-total">${rs(l.ing.price * l.qty)}</b>
            <button class="row-x" data-action="basket-remove" data-id="${l.ing.id}" aria-label="Remove">${icon("x", 14)}</button>
          </div>`).join("")}
        </div>
      </section>`).join("")}

      ${suggestions.length ? `<section class="panel">
        ${sectionHead("ONE-TAP ADD", "Complete a recipe")}
        <div class="suggest-list">
          ${suggestions.map(({ r, m }) => `<div class="suggest-row">
            <span class="mini-art" style="background:linear-gradient(145deg, ${r.tone[0]}, ${r.tone[1]})"><img src="assets/recipes/${r.id}.jpg" alt="" loading="lazy" onerror="this.classList.add('missing')"><i>${r.emoji}</i></span>
            <div><b>${esc(r.name)}</b><small>Missing ${m.missing.map((x) => (ingredientById(x.id) || {}).name).join(", ")}</small></div>
            <button class="btn btn-ghost sm" data-action="add-missing" data-id="${r.id}">Add ${m.missing.length}</button>
          </div>`).join("")}
        </div>
      </section>` : ""}
    </div>

    <aside class="basket-side">
      <section class="panel summary-card">
        <div class="kicker">ORDER SUMMARY</div>
        <h2>${rs(sub + fee)}</h2>
        <div class="summary-lines">
          <div><span>Subtotal</span><b>${rs(sub)}</b></div>
          <div><span>Delivery</span><b>${fee === 0 ? "Free" : rs(fee)}</b></div>
          <div><span>Partner commission</span><b class="green">8%</b></div>
        </div>
        ${fee > 0 ? `<p class="summary-hint">Add ${rs(299 - sub)} more for free delivery.</p>` : `<p class="summary-hint green">Free delivery unlocked.</p>`}
        <button class="btn btn-gold full lg" data-action="place-order">${icon("bag", 17)} Place order</button>
        <p class="fine">Fulfilled by ${groups.map((g) => g.partner).join(" + ")}. Smart Meal never handles cash or delivery.</p>
        <div class="affiliate-note">${icon("info", 14)} Smart Meal earns an 8% affiliate commission. Your price does not change.</div>
      </section>

      <section class="panel repeat-card">
        <div class="kicker">BUY AGAIN</div>
        <h3>Your usual basket</h3>
        <p>Paneer, tomato, onion, curd — 4 items, Rs 170.</p>
        <button class="btn btn-ghost full" data-action="usual-basket">Add usual basket</button>
      </section>
    </aside>
  </div>` : `<div class="panel">${emptyState(
    "bag", "Your basket is empty",
    "Missing ingredients from any recipe can be added here. We group them by partner so one delivery covers dinner.",
    `<div class="empty-actions"><button class="btn btn-dark" data-action="go" data-page="recipes">Find a recipe</button><button class="btn btn-ghost" data-action="usual-basket">Add usual basket</button></div>`
  )}</div>`}

  ${S.orders.length ? `<section class="panel orders-panel">
    ${sectionHead("HISTORY", "Recent orders")}
    <div class="order-list">
      ${S.orders.slice().reverse().map((o) => `<div class="order-row">
        <span class="order-icon">${icon("bag", 16)}</span>
        <div><b>${esc(o.id)}</b><small>${o.date} · ${o.items.length} items · ${esc(o.partners.join(" + "))}</small></div>
        <span class="pill pill-green">${esc(o.status)}</span>
        <b>${rs(o.total)}</b>
      </div>`).join("")}
    </div>
  </section>` : ""}`;
}

/* ---------- community ---------- */

function viewCommunity() {
  const ch = challengeProgress();
  const board = LEADERBOARD.map((p) => (p.you ? { ...p, streak: S.streak.count } : p))
    .sort((a, b) => b.streak - a.streak);

  return `
  ${pageHead(
    "COMMUNITY",
    "Cook together, complain together.",
    "A 500-person WhatsApp inner circle, now with a home.",
    `<button class="btn btn-ghost" data-action="share-referral">${icon("share", 16)} Invite a friend</button>`
  )}

  <div class="community-grid">
    <div class="community-main">
      <section class="challenge-hero">
        <div>
          <div class="hero-kicker">7-DAY CHALLENGE · LIVE</div>
          <h2>Fridge Rescue Streak</h2>
          <p>Cook three meals from what is already at home in seven days. Unlock a week of Pro — no grocery run, no delivery fee.</p>
          <div class="streak-dots large">${ch.days.map((d) => `<span class="${d.done ? "done" : ""}" title="${d.date}"></span>`).join("")}</div>
          <div class="challenge-actions">
            <button class="btn btn-gold" data-action="${S.challenge.joined ? "go" : "join-challenge"}" data-page="recipes">${S.challenge.joined ? "Cook today's meal" : "Join the challenge"} ${icon("arrow", 15)}</button>
            <span class="challenge-count">${ch.done} of 7 days done</span>
          </div>
        </div>
        <div class="challenge-badge">
          <span class="badge-ring">${ch.done >= 7 ? "🏆" : "🔥"}</span>
          <b>${ch.done}/7</b>
          <small>${ch.done >= 7 ? "Pro week unlocked" : "days this week"}</small>
        </div>
      </section>

      <section class="panel composer">
        <span class="avatar">${esc(initials(S.user.name))}</span>
        <form data-form="post" class="composer-form">
          <textarea name="post" rows="2" placeholder="What did you cook today? Share the hack…" maxlength="280"></textarea>
          <div class="composer-foot">
            <select name="tag" aria-label="Post tag">
              <option>Fridge win</option><option>Streak</option><option>Basket</option><option>Nutrition</option><option>Campus</option>
            </select>
            <button class="btn btn-dark sm" type="submit">${icon("arrow", 15)} Post</button>
          </div>
        </form>
      </section>

      <div class="feed">
        ${S.posts.map((p) => {
          const liked = S.likes.includes(p.id);
          const comments = (S.comments[p.id] || []);
          return `<article class="panel post">
            <div class="post-head">
              <span class="avatar">${esc(p.initials)}</span>
              <div class="post-who"><b>${esc(p.author)}</b><small>${esc(p.time)} ago</small></div>
              <span class="post-tag">${esc(p.tag)}</span>
            </div>
            <p class="post-text">${esc(p.text)}</p>
            <div class="post-actions">
              <button class="post-btn ${liked ? "on" : ""}" data-action="like-post" data-id="${p.id}">${icon("heart", 16)} ${p.likes}</button>
              <button class="post-btn" data-action="comment-post" data-id="${p.id}">${icon("users", 16)} ${comments.length} ${comments.length === 1 ? "comment" : "comments"}</button>
              <button class="post-btn" data-action="share-post" data-id="${p.id}">${icon("share", 15)} Share</button>
            </div>
          </article>`;
        }).join("")}
      </div>
    </div>

    <aside class="community-side">
      <section class="panel referral-card">
        <div class="kicker">YOUR REFERRAL</div>
        <h3>Give a week, get a week.</h3>
        <p>Share your code. When a friend cooks their first meal, you both get 7 days of Pro.</p>
        <div class="code-box"><b>${esc(S.referral)}</b><button class="icon-btn" data-action="copy-referral" aria-label="Copy referral code">${icon("share", 15)}</button></div>
        <div class="referral-stats"><span><b>3</b> joined</span><span><b>21</b> days earned</span></div>
      </section>

      <section class="panel">
        ${sectionHead("THIS WEEK", "Streak board")}
        <div class="leaderboard">
          ${board.map((p, i) => `<div class="leader-row ${p.you ? "you" : ""}">
            <span class="rank">${i + 1}</span>
            <span class="avatar xs">${esc(initials(p.name))}</span>
            <b>${esc(p.name)}</b>
            <span class="leader-streak">${p.badge} ${p.streak}d</span>
          </div>`).join("")}
        </div>
        <p class="fine center">Streaks reset at midnight. Cooking once counts.</p>
      </section>

      <section class="panel campus-card">
        <div class="kicker">ON CAMPUS</div>
        <h3>6 ambassadors. 2 campuses.</h3>
        <p>QR activations in hostel kitchens, a free recipe for every resident, and a feedback loop back to the team.</p>
        <div class="campus-chips"><span>Chitkara</span><span>Thapar</span><span>PGs in Phase 3</span></div>
      </section>
    </aside>
  </div>`;
}

/* ---------- pro ---------- */

function proToolkitHtml() {
  const unlocked = proAccess();
  const k = kitchenStats();
  const rows = groceryRows();
  const tg = targets();
  const preview = rows.slice(0, 3);
  return `<section class="panel pro-toolkit" id="pro-toolkit">
    <div class="section-head">
      <div><div class="kicker">PRO TOOLKIT · LIVE ON YOUR DATA</div><h2>Three tools that do the maths for you</h2></div>
      <span class="pill ${unlocked ? "pill-green" : "pill-gold"}">${unlocked ? (trialActive() ? "Unlocked · free hour" : "Unlocked · Pro") : "Preview · Pro"}</span>
    </div>
    <div class="toolkit-grid">
      <article class="toolkit-card">
        <span class="toolkit-ic">${icon("activity", 19)}</span>
        <h3>Weekly kitchen report</h3>
        <p>Seven-day calories, protein, cooking days and an estimated saving versus delivery — computed from what you actually logged.</p>
        <div class="toolkit-preview">
          <div><b>${k.avgKcal}</b><span>avg kcal / day</span></div>
          <div><b>${k.avgProtein} g</b><span>avg protein / day</span></div>
          <div><b>${rs(k.saved)}</b><span>est. saved this week</span></div>
        </div>
        <button class="btn ${unlocked ? "btn-gold" : "btn-ghost"} full sm" data-action="kitchen-report">${icon(unlocked ? "activity" : "lock", 15)} ${unlocked ? "Open kitchen report" : "Unlock report with Pro"}</button>
      </article>
      <article class="toolkit-card">
        <span class="toolkit-ic">${icon("bag", 19)}</span>
        <h3>Smart grocery list export</h3>
        <p>Download your basket as a CSV for the store, or get the ingredients blocking the most recipes when your basket is empty.</p>
        <div class="toolkit-preview list-preview">
          ${preview.length ? preview.map((r) => `<div><b>${esc(tr(r.name))}</b><span>${r.qty} ${esc(tr(r.unit))} · ${esc(r.partner)}</span></div>`).join("") : `<div><b>Fully stocked</b><span>No missing ingredients</span></div>`}
        </div>
        <button class="btn ${unlocked ? "btn-gold" : "btn-ghost"} full sm" data-action="export-grocery">${icon(unlocked ? "download" : "lock", 15)} ${unlocked ? "Export grocery list" : "Unlock export with Pro"}</button>
      </article>
      <article class="toolkit-card">
        <span class="toolkit-ic">${icon("target", 19)}</span>
        <h3>Custom macro targets</h3>
        <p>Override the goal presets with your own calories, protein, carbs and fat. Every ring, bar and recipe match follows them.</p>
        <div class="toolkit-preview">
          <div><b>${tg.kcal}</b><span>kcal target</span></div>
          <div><b>${tg.protein} g</b><span>protein</span></div>
          <div><b>${tg.carbs} / ${tg.fat} g</b><span>carbs / fat</span></div>
        </div>
        <button class="btn ${unlocked ? "btn-gold" : "btn-ghost"} full sm" data-action="edit-targets">${icon(unlocked ? "edit" : "lock", 15)} ${unlocked ? (customTargetsActive() ? "Edit macro targets" : "Set custom targets") : "Unlock targets with Pro"}</button>
      </article>
    </div>
  </section>`;
}

function viewPro() {
  const billing = S.pro ? (S.plan === "annual" ? "annual" : "monthly") : (UI.billing || "monthly");
  const price = billing === "annual" ? 899 : 99;
  return `
  ${pageHead(
    "SMART MEAL PRO",
    "Rs 99. Less than one delivery.",
    "Unlimited rescues, full nutrition and priority support. Cancel in one tap.",
    S.pro
      ? `<button class="btn btn-ghost" data-action="change-payment">${icon("card", 16)} Payment method</button><span class="pill pill-gold">Pro member</span>`
      : `<button class="btn btn-gold" data-action="upgrade" data-billing="${billing}">${icon("spark", 16)} Go Pro</button>`
  )}

  <section class="pro-hero">
    <div>
      <div class="hero-kicker">STUDENT PRICING · NO CONTRACT</div>
      <h2>Cook more.<br>Spend less.</h2>
      <p>Pro pays for itself the first time it stops you ordering a Rs 250 delivery.</p>
      <div class="billing-toggle">
        <button class="${billing === "monthly" ? "active" : ""}" data-action="billing" data-value="monthly">Monthly · Rs 99</button>
        <button class="${billing === "annual" ? "active" : ""}" data-action="billing" data-value="annual">Annual · Rs 899 <span>save 24%</span></button>
      </div>
      ${trialActive()
        ? `<div class="pro-current trial">${icon("spark", 16)} Free Pro hour · <b data-trial-clock>${mmss(trialLeft())}</b> left</div>
           <button class="btn btn-gold lg" data-action="upgrade" data-billing="${billing}">Keep Pro — ${rs(price)}${billing === "annual" ? "/year" : "/month"}</button>`
        : S.pro
          ? `<div class="pro-current">${icon("check", 16)} You are on Smart Meal Pro · ${S.plan === "annual" ? "Rs 899/year" : "Rs 99/month"}</div>`
          : `<div class="trial-cta">
               <button class="btn btn-gold lg" data-action="upgrade" data-billing="${billing}">Start Pro — ${rs(price)}${billing === "annual" ? "/year" : "/month"}</button>
               ${S.trial.used
                 ? `<span class="trial-used">${icon("clock", 14)} Your free hour has been used</span>`
                 : `<button class="btn btn-ghost-light lg" data-action="start-trial">${icon("spark", 16)} Try Pro free for 1 hour</button>
                    <span class="trial-note">No card. Everything unlocks for 60 minutes, then it stops on its own.</span>`}
             </div>`}
      <p class="fine light">${icon("lock", 13)} Secure checkout with UPI, cards or net banking. Cancel anytime.</p>
    </div>
    <div class="pro-art">
      <div class="pro-card">
        <span class="pro-mark">SM</span>
        <div><small>SMART MEAL</small><b>PRO</b></div>
        <span class="pro-chip">STUDENT</span>
        <div class="pro-number">•••• 2026</div>
        <div class="pro-name">${esc(S.user.name.toUpperCase())}</div>
      </div>
      <div class="pro-stamp">${billing === "annual" ? "Rs 899" : "Rs 99"}<span>/${billing === "annual" ? "year" : "month"}</span></div>
    </div>
  </section>

  <section class="benefit-grid">
    ${PRO_BENEFITS.map((b) => `<div class="benefit-card"><span>${b.icon}</span><h3>${esc(b.title)}</h3><p>${esc(b.desc)}</p></div>`).join("")}
  </section>

  ${proToolkitHtml()}

  ${trialActive() ? premiumHourSection() : ""}

  <section class="panel compare-panel">
    ${sectionHead("SIDE BY SIDE", "Free vs Pro")}
    <div class="compare-table">
      <div class="compare-row head"><span>What you get</span><b>Free</b><b>Pro</b></div>
      ${[
        ["Fridge + recipe matching", "✓", "✓"],
        ["Recipes you can cook", "All", "All"],
        ["Fridge rescues", "5 / week", "Unlimited"],
        ["Nutrition basics", "✓", "✓"],
        ["Macros + weekly insights", "—", "✓"],
        ["Kitchen report + grocery CSV", "—", "✓"],
        ["Custom macro targets", "—", "✓"],
        ["Nutritionist notes", "—", "✓"],
        ["Partner basket", "✓", "Free delivery"],
        ["Streaks and challenges", "✓", "Double credit"],
        ["Support response", "Same day", "< 45 min"],
      ].map(([a, b, c]) => `<div class="compare-row"><span>${a}</span><b>${b}</b><b class="pro-cell">${c}</b></div>`).join("")}
    </div>
  </section>

  <div class="pro-bottom">
    <section class="panel">
      ${sectionHead("QUESTIONS", "Before you upgrade")}
      <div class="faq">
        ${FAQS.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
      </div>
    </section>
    ${S.pro ? `<section class="panel membership-card">
      <div class="kicker">YOUR MEMBERSHIP</div>
      <h3>Smart Meal Pro</h3>
      <p>${S.plan === "annual" ? "Annual plan · renews December 2027" : "Monthly plan · renews next month"}</p>
      <div class="summary-lines">
        <div><span>Status</span><b class="green">Active</b></div>
        <div><span>Payment</span><b>${esc(paymentLabel(savedPaymentMethod()))}</b></div>
        <div><span>Renews</span><b>${S.plan === "annual" ? "December 2027" : "Next month"}</b></div>
      </div>
      ${S.invoices.length ? `<div class="invoice-list">${S.invoices.slice(-3).reverse().map((inv) => `<div><span>${esc(inv.id)}</span><small>${esc(inv.date)} · ${esc(inv.method || "Paid")}</small><b>${rs(inv.amount)}</b></div>`).join("")}</div>` : ""}
      <button class="btn btn-ghost full" data-action="change-payment">${icon("card", 15)} Update payment method</button>
      <button class="btn btn-ghost full" data-action="cancel-pro">Cancel membership</button>
    </section>` : `<section class="panel pro-quote">
      <div class="quote-mark">“</div>
      <p>I stopped ordering dinner twice a week. Pro paid for itself in four days.</p>
      <div class="quote-by"><span class="avatar sm">KA</span><div><b>Karan V.</b><small>2nd year · Chitkara</small></div></div>
    </section>`}
  </div>`;
}

/* ---------- ops ---------- */

function opsTabs(active) {
  return `<div class="ops-tabs">
    ${[["overview", "Overview"], ["quality", "Quality"], ["growth", "Growth"], ["team", "Team"]].map(([id, label]) =>
      `<button class="${active === id ? "active" : ""}" data-action="ops-tab" data-tab="${id}">${label}</button>`).join("")}
  </div>`;
}

function viewOps(tab) {
  const head = pageHead(
    "OPERATIONS STUDIO",
    tab === "overview" ? "The business, on one screen." : tab === "quality" ? "Quality is a system, not a mood." : tab === "growth" ? "Reach, revenue and the next 90 days." : "Five founders, one owner per number.",
    "Live operating data from across the Smart Meal kitchen network.",
    `<button class="btn btn-ghost" data-action="update-metrics">${icon("edit", 15)} Update metrics</button>
     <button class="btn btn-dark" data-action="add-issue">${icon("plus", 16)} Log issue</button>`
  );
  return head + opsTabs(tab) + (tab === "quality" ? opsQuality() : tab === "growth" ? opsGrowth() : tab === "team" ? opsTeam() : opsOverview());
}

function kpiCard(label, value, target, delta, tone) {
  return `<div class="kpi-card">
    <span class="kicker">${esc(label)}</span>
    <div class="kpi-value">${value}</div>
    <div class="kpi-target">target <b>${target}</b></div>
    <span class="pill pill-${tone}">${delta}</span>
  </div>`;
}

function opsOverview() {
  const m = S.metrics;
  const q = qualityScore();
  const ch = challengeProgress();
  return `
  <div class="kpi-grid">
    ${kpiCard("Capacity / day", `${m.capacity}`, "75", "+67%", "sage")}
    ${kpiCard("First response", `${Math.floor(m.response / 60)}h ${String(m.response % 60).padStart(2, "0")}m`, "45m", "-80%", "terra")}
    ${kpiCard("Rework", `${m.rework}%`, "3%", "-57%", "gold")}
    ${kpiCard("Repeat rate", `${m.repeat}%`, "25%", "+108%", "green")}
    ${kpiCard("Beta users", `${m.beta}`, "600", "+140%", "green")}
    ${kpiCard("Revenue / month", rs(m.revenue), "Rs 28k", "+204%", "gold")}
  </div>

  <div class="ops-grid">
    <section class="panel">
      ${sectionHead("READINESS", "Scaling scorecard", `<span class="score-badge">${m.readiness} / 5</span>`)}
      <div class="readiness-list">
        ${READINESS.map((r) => `<div class="readiness-row">
          <span>${esc(r.label)}</span>
          <div class="bar"><i class="bar-fill ${r.value >= 3 ? "bar-green" : r.value >= 2.5 ? "bar-gold" : "bar-terra"}" style="width:${(r.value / 5) * 100}%"></i></div>
          <b>${r.value.toFixed(1)}</b>
        </div>`).join("")}
      </div>
      <div class="readiness-foot">
        <span>Today <b>${m.readiness}/5</b> conditionally ready</span>
        <span>Day 90 target <b>4.2/5</b></span>
      </div>
    </section>

    <section class="panel">
      ${sectionHead("THROUGHPUT", "Demand vs capacity")}
      <div class="capacity-chart">
        ${[["Current", m.capacity, "sage"], ["Peak day", m.peak, "terra"], ["90-day demand", 75, "gold"], ["Target", 75, "green"]].map(([label, val, tone]) => `<div class="cap-col">
          <b>${val}</b>
          <div class="cap-bar"><i class="cap-${tone}" style="height:${(val / 90) * 100}%"></i></div>
          <span>${label}</span>
        </div>`).join("")}
      </div>
      <div class="callout-strip">${icon("alert", 15)} Fix the 12-minute assembly loop first: each minute saved ≈ 4 more queries a day.</div>
    </section>
  </div>

  <div class="ops-grid three">
    <section class="panel ops-mini">
      <div class="kicker">QUALITY TODAY</div>
      <div class="mini-metric">${q.passed}<span>/${q.total}</span></div>
      <div class="bar"><i class="bar-fill bar-green" style="width:${q.pct}%"></i></div>
      <p>checks passing · ${q.pct}%</p>
      <button class="link-btn" data-action="ops-tab" data-tab="quality">Open checklist ${icon("arrow", 13)}</button>
    </section>
    <section class="panel ops-mini">
      <div class="kicker">OPEN ISSUES</div>
      <div class="mini-metric">${openIssues()}<span> open</span></div>
      <p>${S.issues.filter((i) => i.priority === "P1" && i.stage < 5).length} P1 · ${S.issues.filter((i) => i.priority === "P2" && i.stage < 5).length} P2 · ${S.issues.filter((i) => i.priority === "P3" && i.stage < 5).length} P3</p>
      <button class="link-btn" data-action="ops-tab" data-tab="quality">Open board ${icon("arrow", 13)}</button>
    </section>
    <section class="panel ops-mini">
      <div class="kicker">PARTNER PIPELINE</div>
      <div class="mini-metric">${S.outreach.filter((o) => o.status === "LOI signed" || o.status === "Partner live").length}<span> signed</span></div>
      <p>${S.outreach.length} conversations · 1 LOI · 2 shortlisted</p>
      <button class="link-btn" data-action="ops-tab" data-tab="growth">Open tracker ${icon("arrow", 13)}</button>
    </section>
    <section class="panel ops-mini">
      <div class="kicker">RETENTION</div>
      <div class="mini-metric">${m.repeat}%<span> repeat</span></div>
      <p>${m.wau}% weekly active · ${ch.done}/7 challenge days</p>
      <button class="link-btn" data-action="go" data-page="community">Open community ${icon("arrow", 13)}</button>
    </section>
  </div>

  <section class="panel">
    ${sectionHead("THE 90-DAY PLAN", "Six workstreams", `<button class="link-btn" data-action="ops-tab" data-tab="growth">Open roadmap ${icon("arrow", 14)}</button>`)}
    <div class="roadmap-mini">
      ${ROADMAP.map((r) => `<div class="rm-row">
        <span>${esc(r.name)}</span>
        <div class="rm-track"><i class="rm-bar rm-${r.color}" style="left:${((r.start - 1) / 12) * 100}%;width:${((r.end - r.start + 1) / 12) * 100}%">W${r.start}–W${r.end}</i></div>
        <b>${esc(r.owner)}</b>
      </div>`).join("")}
    </div>
    <div class="gate-strip"><span>Day 30 · Stabilise gate</span><span>Day 60 · Optimise gate</span><span>Day 90 · Scale review</span></div>
  </section>`;
}

function opsQuality() {
  const q = qualityScore();
  return `
  <div class="quality-grid">
    <section class="panel checklist-panel">
      <div class="section-head">
        <div><div class="kicker">10-POINT CHECKLIST · WEEKLY AUDIT</div><h2>What good looks like</h2></div>
        <div class="score-ring">${ringSvg(q.pct, 64, 6, q.pct >= 80 ? "green" : "gold")}<div class="ring-center small"><b>${q.passed}</b><span>/ 10</span></div></div>
      </div>
      <div class="check-list">
        ${QUALITY_CHECKS.map((c) => `<button class="check-row ${S.quality.checks[c.id] ? "done" : ""}" data-action="toggle-check" data-id="${c.id}">
          <span class="check-box">${S.quality.checks[c.id] ? icon("check", 13) : ""}</span>
          <span class="check-copy"><b>${esc(c.label)}</b><small>${esc(c.method)} · ${esc(c.owner)}</small></span>
          <span class="check-state">${S.quality.checks[c.id] ? "PASS" : "WATCH"}</span>
        </button>`).join("")}
      </div>
    </section>

    <div class="quality-side">
      <section class="panel">
        ${sectionHead("STANDARDS", "Six non-negotiables")}
        <div class="standard-list">
          ${QUALITY_STANDARDS.map((s) => `<div class="standard-row">
            <span class="std-icon">${s.icon}</span>
            <div><b>${esc(s.name)}</b><small>${esc(s.note)}</small></div>
            <span class="std-value">${esc(s.value)}</span>
          </div>`).join("")}
        </div>
      </section>
      <section class="panel cost-card">
        <div class="kicker">COST OF POOR QUALITY</div>
        <div class="mini-metric">Rs 6,300<span>/mo</span></div>
        <p>7% rework plus 0.3 CSAT points. The cheapest capacity we can recover.</p>
      </section>
    </div>
  </div>

  <div class="quality-lower">
    <section class="panel">
      <div class="section-head">
        <div><div class="kicker">FEEDBACK LOOP</div><h2>Inbox</h2></div>
        <button class="btn btn-ghost sm" data-action="add-feedback">${icon("plus", 15)} Log feedback</button>
      </div>
      <div class="feedback-list">
        ${S.feedback.map((f) => `<div class="feedback-row ${f.opened ? "opened" : ""}">
          <span class="channel">${esc(f.channel)}</span>
          <div><b>${esc(f.author)} · ${esc(f.id)}</b><p>${esc(f.text)}</p><small>${esc(f.age)} ago</small></div>
          ${f.opened ? `<span class="pill pill-sage">Issue opened</span>` : `<button class="btn btn-ghost sm" data-action="feedback-to-issue" data-id="${f.id}">Open issue</button>`}
        </div>`).join("")}
      </div>
    </section>

    <section class="panel">
      <div class="section-head">
        <div><div class="kicker">ISSUE WORKFLOW</div><h2>Identify → close</h2></div>
        <span class="pill pill-sage">${openIssues()} open</span>
      </div>
      <div class="issue-list">
        ${S.issues.map((i) => `<div class="issue-row ${i.stage >= 5 ? "resolved" : ""}">
          <div class="issue-top">
            <span class="prio prio-${i.priority.toLowerCase()}">${i.priority}</span>
            <div class="issue-copy"><b>${esc(i.title)}</b><small>${esc(i.id)} · ${esc(i.owner)} · ${esc(i.age)} old</small></div>
            ${i.stage >= 5 ? `<span class="pill pill-green">Resolved</span>` : `<button class="btn btn-ghost sm" data-action="advance-issue" data-id="${i.id}">Advance ${icon("arrow", 13)}</button>`}
          </div>
          <div class="stage-track">
            ${ISSUE_STAGES.map((s, idx) => `<span class="${idx < i.stage ? "done" : ""} ${idx === i.stage && i.stage < 5 ? "current" : ""}"><i></i>${s}</span>`).join("")}
          </div>
        </div>`).join("")}
      </div>
    </section>
  </div>`;
}

function opsGrowth() {
  return `
  <div class="ops-grid">
    <section class="panel">
      ${sectionHead("SMART GOALS", "Next 90 days")}
      <div class="goal-list big">
        ${GOALS.map((g) => {
          const pct = metricProgress(g);
          const cur = S.metrics[g.metric];
          const curText = g.unit === "Rs"
            ? rs(cur)
            : g.metric === "repeat"
              ? `${cur}%`
              : g.metric === "capacity"
                ? `${cur}/day`
                : `${cur} ${g.unit}`;
          return `<div class="goal-row">
            <div class="goal-copy"><b>${esc(g.label)}</b><span>${esc(g.deadline)} · ${g.unit === "Rs" ? rs(g.target) : g.target + " " + g.unit} target</span></div>
            <div class="bar"><i class="bar-fill bar-green" style="width:${pct}%"></i></div>
            <span class="goal-pct">${curText}</span>
          </div>`;
        }).join("")}
      </div>
      <p class="fine">One owner, one number, one review date. Updated from the metrics panel.</p>
    </section>

    <section class="panel">
      ${sectionHead("PARTNER MATRIX", "Score / 5")}
      <div class="matrix-table">
        <div class="matrix-row head"><span>Partner</span><span>Category</span><span>Reach</span><span>Rev</span><span>Effort</span><b>Score</b></div>
        ${PARTNER_MATRIX.map((p) => `<div class="matrix-row">
          <b>${esc(p.name)}</b><span>${esc(p.category)}</span><span>${esc(p.reach)}</span><span>${esc(p.revenue)}</span><span>${esc(p.effort)}</span>
          <span class="score-pill ${p.score >= 4.3 ? "hot" : p.score >= 4 ? "warm" : ""}">${p.score}</span>
        </div>`).join("")}
      </div>
      <div class="shortlist"><span class="kicker">90-DAY SHORTLIST</span><div>${["GroceryGo · basket", "SmartDorm · QR", "VeggieDirect · bundles"].map((x) => `<span>${esc(x)}</span>`).join("")}</div></div>
    </section>
  </div>

  <section class="panel">
    <div class="section-head">
      <div><div class="kicker">ACQUISITION · LAST 30 DAYS</div><h2>Campus growth funnel</h2></div>
      <div class="section-actions">
        <span class="pill pill-sage">CAC · Rs 110</span>
        <button class="btn btn-ghost sm" data-action="campus-poster">${icon("qr", 15)} Campus poster</button>
      </div>
    </div>
    <div class="funnel-grid">
      ${GROWTH_FUNNEL.map((f) => `<div class="funnel-card">
        <div class="funnel-top"><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>
        <div class="bar"><i class="bar-fill bar-green" style="width:${f.pct}%"></i></div>
        <div class="funnel-foot"><span>${esc(f.target)}</span><span>${esc(f.note)}</span></div>
      </div>`).join("")}
    </div>
    <div class="funnel-summary">
      <span><b>150</b> DAU target</span>
      <span><b>50</b> QR posters live</span>
      <span><b>5</b> nano creators</span>
      <span><b>Rs 25,550</b> launch budget</span>
      <span><b>12%</b> scan-to-start goal</span>
    </div>
  </section>

  <section class="panel">
    <div class="section-head">
      <div><div class="kicker">OUTREACH · LIVE</div><h2>Pipeline</h2></div>
      <button class="btn btn-ghost sm" data-action="add-outreach">${icon("plus", 15)} Add partner</button>
    </div>
    <div class="outreach-table">
      <div class="outreach-row head"><span>Partner</span><span>Category</span><span>Contact</span><span>First touch</span><span>Status</span><span>Next</span><span></span></div>
      ${S.outreach.map((o) => `<div class="outreach-row">
        <b>${esc(o.partner)}</b><span>${esc(o.category)}</span><span>${esc(o.contact)}</span><span>${esc(o.date)}</span>
        <span class="status-pill status-${o.status.replace(/\s+/g, "-").toLowerCase()}">${esc(o.status)}</span>
        <span>${esc(o.next)}</span>
        <button class="icon-btn" data-action="advance-outreach" data-id="${o.id}" aria-label="Advance status">${icon("arrow", 14)}</button>
      </div>`).join("")}
    </div>
    <div class="outreach-foot"><span>Reply rate <b>33%</b></span><span>Meeting rate <b>17%</b></span><span>Last 14 days <b>12 sent · 4 replies · 2 meetings · 1 LOI</b></span></div>
  </section>

  <section class="panel">
    ${sectionHead("30-DAY CALENDAR", "Engagement, planned")}
    <div class="calendar-grid">
      ${Array.from({ length: 30 }, (_, i) => {
        const day = i + 1;
        const theme = CALENDAR_THEMES[Math.min(3, Math.floor(i / 7))];
        return `<button class="cal-cell" style="background:${theme.bg};color:${theme.ink}" data-action="calendar-day" data-day="${day}">
          <span>${day}</span><b>${esc(CALENDAR_LABELS[day] || "")}</b>
        </button>`;
      }).join("")}
    </div>
    <div class="calendar-legend">${CALENDAR_THEMES.map((t) => `<span><i style="background:${t.bg};border-color:${t.ink}"></i>${esc(t.name)}</span>`).join("")}</div>
  </section>

  <section class="panel">
    ${sectionHead("ROADMAP", "Stabilise → optimise → expand")}
    <div class="roadmap-full">
      <div class="gantt-phases">
        <span class="p1">Phase 1 · Stabilise · Days 1–30</span>
        <span class="p2">Phase 2 · Optimise · Days 31–60</span>
        <span class="p3">Phase 3 · Expand · Days 61–90</span>
      </div>
      <div class="gantt-weeks">${Array.from({ length: 12 }, (_, i) => `<span>W${i + 1}</span>`).join("")}</div>
      ${ROADMAP.map((r) => `<div class="gantt-row">
        <div class="gantt-label"><b>${esc(r.name)}</b><small>${esc(r.owner)} · ${esc(r.sub)}</small></div>
        <div class="gantt-track">
          ${Array.from({ length: 12 }, () => `<i class="gantt-cell"></i>`).join("")}
          <span class="gantt-bar gb-${r.color}" style="left:${((r.start - 1) / 12) * 100}%;width:${((r.end - r.start + 1) / 12) * 100}%">W${r.start}–W${r.end}</span>
        </div>
      </div>`).join("")}
      <div class="gantt-gates"><span style="left:33.33%">◆ Day 30</span><span style="left:66.66%">◆ Day 60</span><span style="left:100%">◆ Day 90</span></div>
    </div>
    <div class="gate-strip"><span>Resourcing · Rs 1.45 L</span><span>2 interns · 1 mentor</span><span>5 partners · 3 campuses</span><span>Review every Friday</span></div>
  </section>`;
}

function opsTeam() {
  const leads = TEAM.slice(1, 5);
  return `
  <section class="panel org-panel">
    ${sectionHead("TEAM STRUCTURE", "Actual and simulated roles")}
    <div class="org">
      <div class="org-ceo">
        <b>${esc(TEAM[0].name)}</b><span>${esc(TEAM[0].role)}</span><small>${esc(TEAM[0].owns)}</small>
      </div>
      <div class="org-line"></div>
      <div class="org-leads">
        ${leads.map((m) => `<div class="org-box"><b>${esc(m.name)}</b><span>${esc(m.role)}</span><small>${esc(m.owns)}</small></div>`).join("")}
      </div>
      <div class="org-supports">
        <div class="org-box dashed"><b>Support Associate</b><span>first response · triage</span><small>SIMULATED · INTERN</small></div>
        <div class="org-box dashed"><b>Dev Intern</b><span>app fixes · QA scripts</span><small>SIMULATED · INTERN</small></div>
        <div class="org-box dashed"><b>Content Intern</b><span>shoot · edit · schedule</span><small>SIMULATED · INTERN</small></div>
        <div class="org-box dashed"><b>6 Campus Ambassadors</b><span>QR activations · feedback</span><small>SIMULATED · PEERS</small></div>
      </div>
    </div>
    <div class="org-legend"><span><i class="dot green"></i>Actual team member</span><span><i class="dot dashed"></i>Simulated / intern role</span></div>
  </section>

  <div class="team-grid">
    <section class="panel">
      ${sectionHead("ROLE ALLOCATION", "Who owns what")}
      <div class="role-list">
        ${TEAM.map((m) => `<div class="role-row">
          <span class="avatar sm">${esc(initials(m.name.replace(/×\\d+/, "")))}</span>
          <div><b>${esc(m.name)}</b><small>${esc(m.owns)}</small></div>
          <span class="role-tag">${esc(m.role)}</span>
          <span class="pill ${m.tag === "ACTUAL" ? "pill-green" : "pill-gold"}">${esc(m.tag)}</span>
        </div>`).join("")}
      </div>
    </section>

    <section class="panel">
      ${sectionHead("DELEGATION RECORD", "02–06 December")}
      <h3 class="delegation-title">First-response & recipe-query triage</h3>
      <div class="chips-row"><span>Support Associate (simulated)</span><span>5 working days</span><span>9am – 1pm</span></div>
      <p class="small muted">Instructions: reply within 30 min with 5 templates, tag every query, escalate allergies and refunds, close with one feedback question.</p>
      <div class="delegation-score">
        ${DELEGATION_SCORES.map((s) => `<div class="delegation-row"><span>${esc(s.label)}</span><div class="bar"><i class="bar-fill bar-green" style="width:${s.value}%"></i></div><b>${esc(s.text)}</b></div>`).join("")}
      </div>
      <div class="hours-strip"><span>Founder support hours</span><b class="terra">18h → 7h</b><span class="pill pill-green">11 hrs saved / week</span></div>
    </section>
  </div>`;
}

/* ---------- about ---------- */

function viewAbout() {
  const m = S.metrics;
  const mentor = { name: "Dr. Harjot Kaur", role: "Mentor", bio: "Guides the team on food safety, nutrition claims and the small details that make a kitchen trustworthy." };
  return `
  <section class="about-hero">
    <div>
      <div class="hero-kicker">SMART MEAL · THE ASCENT</div>
      <h1>Dinner, solved<br>with what you own.</h1>
      <p class="about-tag">Cook what you already have. Buy only what you don't.</p>
      <p class="about-lead">An AI kitchen companion for students living away from home. Photograph your fridge, get a 15-minute recipe that fits your diet and budget, track the nutrition, and route only the missing ingredients to a partner — all in one place.</p>
      <div class="hero-actions">
        <button class="btn btn-gold" data-action="go" data-page="scanner">${icon("camera", 16)} Scan a fridge</button>
        <button class="btn btn-ghost-light" data-action="partner-modal">${icon("users", 16)} Partner with us</button>
        <a class="btn btn-ghost-light" href="assets/Smart_Meal_Company_Overview.pdf" target="_blank" rel="noopener">${icon("download", 16)} Company overview</a>
      </div>
      <div class="about-socials">${socialLinks()}</div>
    </div>
    <div class="about-art">
      <img src="assets/salad.webp" alt="Smart Meal bowl">
      <span class="about-stamp">Made in Chandigarh · 2026</span>
      <div class="about-art-chip"><b>15 min</b><span>from fridge to plate</span></div>
    </div>
  </section>

  <div class="stat-row about-stats">
    <div class="stat-card"><span class="stat-icon sage">${icon("users", 18)}</span><div><b data-count="${m.beta}">0</b><span>beta users · 2 campuses</span></div></div>
    <div class="stat-card"><span class="stat-icon green">${icon("users", 18)}</span><div><b data-count="500">0</b><span>community members</span></div></div>
    <div class="stat-card"><span class="stat-icon gold">${icon("activity", 18)}</span><div><b data-count="1050">0</b><span>recipe questions answered</span></div></div>
    <div class="stat-card"><span class="stat-icon terra">${icon("wallet", 18)}</span><div><b>${rs(m.revenue)}</b><span>monthly revenue</span></div></div>
  </div>

  <section class="panel about-story">
    <div class="about-story-copy">
      <div class="kicker">WHAT SMART MEAL IS</div>
      <h2>A kitchen companion for the years you cook for yourself.</h2>
      <p>Most students move away from home with a fridge, one hot plate and no plan. Dinner becomes a Rs 250 delivery, a packet of noodles, or nothing at all. The food is there — the idea is missing.</p>
      <p>Smart Meal starts where other food apps end: your own kitchen. Point your camera at a shelf and it turns what it sees into ingredients. Those ingredients are matched against recipes that fit your diet, your allergies, your budget and the fifteen minutes you actually have.</p>
      <p>When something is genuinely missing, the app builds a small basket with a partner who can deliver it. Nothing else is sold to you. Every screen begins with what you already own.</p>
      <div class="about-story-points">
        <span>${icon("camera", 15)} Scan, don't type</span>
        <span>${icon("shield", 15)} Allergens always flagged</span>
        <span>${icon("wallet", 15)} Student budgets first</span>
      </div>
    </div>
    <aside class="about-story-side">
      <div class="story-quote">
        <p>“It is 6 pm, you are hungry, and there is half a cabbage, two tomatoes and a cup of rice. Smart Meal turns that into dinner instead of a delivery order.”</p>
        <span>— the problem we started with</span>
      </div>
      <div class="story-facts">
        <div><b>Rs 35–80</b><span>typical cost per plate</span></div>
        <div><b>6 steps</b><span>maximum per recipe</span></div>
        <div><b>0 typing</b><span>to fill your fridge</span></div>
      </div>
    </aside>
  </section>

  <section class="panel">
    ${sectionHead("HOW IT WORKS", "Four steps from shelf to dinner")}
    <div class="flow-cards">
      ${[
        ["camera", "Scan the shelf", "Camera, photo upload or a barcode. Confirm what is really there and correct anything we get wrong."],
        ["spark", "Match a recipe", "Recipes are ranked by what you own, your diet, allergies, budget and time — never by what pays us."],
        ["flame", "Cook it", "Six steps, one pan, a voice guide if your hands are full. Log it and keep your streak alive."],
        ["bag", "Top up the gaps", "Only the missing bits go into a partner basket. One delivery, no full grocery run."],
      ].map(([ic, title, copy], i) => `<div class="flow-card">
        <span class="flow-num">0${i + 1}</span>
        <span class="flow-ic">${icon(ic, 18)}</span>
        <h3>${title}</h3>
        <p>${copy}</p>
      </div>`).join("")}
    </div>
  </section>

  <section class="panel">
    ${sectionHead("WHAT YOU GET", "One app, the whole dinner problem", `<span class="pill pill-sage">6 surfaces</span>`)}
    <div class="feature-grid">
      ${PRODUCT_FEATURES.map((x) => `<div class="feature-card">
        <span class="feature-ic">${icon(x.icon, 18)}</span>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.desc)}</p>
        <small>${esc(x.tag)}</small>
      </div>`).join("")}
    </div>
    <div class="flow-strip">${["Scan", "Match", "Cook", "Track", "Top up"].map((x) => `<span>${x}</span>`).join("<i>›</i>")}</div>
  </section>

  <section class="panel ascent-panel">
    <div class="ascent-head">
      <div>
        <div class="kicker">THE PEOPLE</div>
        <h2>The Ascent</h2>
        <p>Five friends from Chandigarh who kept cooking the same sad dinner and decided to fix it properly. We build, test and answer support ourselves.</p>
      </div>
      <span class="ascent-badge">${icon("users", 15)} 5 founders · 2 campuses</span>
    </div>
    <div class="founder-grid">
      ${TEAM.slice(0, 5).map((t, i) => `<div class="founder-card">
        <div class="founder-top"><span class="avatar lg">${esc(initials(t.name))}</span><span class="founder-index">0${i + 1}</span></div>
        <b>${esc(t.name)}</b>
        <span class="founder-role">${esc(t.role)}</span>
        <p>${esc(t.bio || t.owns)}</p>
        <small>${esc(t.owns)}</small>
      </div>`).join("")}
      <div class="founder-card mentor-card">
        <div class="founder-top"><span class="avatar lg">${esc(initials(mentor.name))}</span><span class="founder-index">06</span></div>
        <b>${esc(mentor.name)}</b>
        <span class="founder-role">${esc(mentor.role)}</span>
        <p>${esc(mentor.bio)}</p>
        <small>Food safety · nutrition review</small>
      </div>
    </div>
    <div class="ascent-foot">
      <span>${icon("pin", 14)} Chandigarh Tricity</span>
      <span>${icon("leaf", 14)} Building since 2025</span>
      <a href="mailto:${SOCIALS.email}">${icon("mail", 14)} ${SOCIALS.email}</a>
    </div>
  </section>

  <div class="about-grid">
    <section class="panel">
      ${sectionHead("WHAT WE WON'T DO", "Three rules we keep")}
      <div class="value-list">
        ${BRAND_PROMISES.map((p, i) => `<div class="value-row">
          <span class="value-num">0${i + 1}</span>
          <div><b>${esc(p.title)}</b><p>${esc(p.body)}</p></div>
        </div>`).join("")}
      </div>
    </section>

    <section class="panel">
      ${sectionHead("TRACTION", "What is already working")}
      <div class="traction-list">
        <div><b>250+</b><span>beta users across two campuses</span></div>
        <div><b>35 / day</b><span>recipe requests in the last 30 days</span></div>
        <div><b>4.1 / 5</b><span>CSAT from 84 monthly responses</span></div>
        <div><b>91%</b><span>issue closure rate</span></div>
      </div>
      <div class="quote-inline">“Cook first. Sell second. Every time.”</div>
    </section>
  </div>

  <section class="about-ask">
    <div>
      <div class="hero-kicker">PARTNERSHIPS</div>
      <h2>Better dinners, together.</h2>
      <p>We grow through kitchens, not ads.</p>
    </div>
    <div class="ask-list">
      <div><b>Grocery & quick-commerce</b><span>fulfil the missing-ingredient basket in one delivery.</span></div>
      <div><b>PG & hostel chains</b><span>put a Smart Meal kitchen guide in every common room.</span></div>
      <div><b>Campus clubs</b><span>run seven-day fridge-rescue challenges with us.</span></div>
    </div>
    <div class="ask-contact">
      <a href="mailto:${SOCIALS.email}">${SOCIALS.email}</a>
      <span>${SOCIALS.handle} · ${SOCIALS.city}</span>
      <button class="btn btn-gold sm" data-action="partner-modal">Start a conversation</button>
    </div>
  </section>

  <section class="panel partners-panel">
    ${sectionHead("PARTNERS", "Who we work with")}
    <div class="partner-strip">
      ${PARTNER_MATRIX.map((p) => `<div class="partner-chip"><span>${esc(p.name[0])}</span><div><b>${esc(p.name)}</b><small>${esc(p.category)}</small></div></div>`).join("")}
    </div>
    <div class="about-foot">
      <span>${icon("pin", 15)} ${SOCIALS.city}</span>
      <span>${icon("mail", 15)} ${SOCIALS.email}</span>
      <span>${SOCIALS.handle}</span>
    </div>
  </section>`;
}
