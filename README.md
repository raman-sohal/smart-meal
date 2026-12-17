# Smart Meal — kitchen companion app

A complete desktop-style product app for Smart Meal, the campus kitchen companion.
Everything is self-contained: no build step, no backend, no external CDNs. All data is
stored locally in your browser.

## Run it

**Easiest:** double-click `Start Smart Meal.command`.
It starts a local server and opens the app. Keep the Terminal window open.

**Manual:**

```bash
cd smartmeal-app
python3 -m http.server 8080
```

Then open <http://127.0.0.1:8080>.

> Use a local server rather than double-clicking `index.html`. The service worker,
> install prompt and PDF download all behave better over `http://localhost`.

### Install as a desktop app

- **Chrome / Edge:** open the browser menu → *Install Smart Meal* (or use the install
  icon in the address bar).
- **Safari on macOS:** File → *Add to Dock*.
- **iPhone / iPad:** Share → *Add to Home Screen*.

Once installed it opens in its own window and keeps working offline.

## What is inside

| Area | What works |
| --- | --- |
| **Dashboard** | Greeting, live pantry/recipe counts, today's macros, water tracker, streak, best matches, a cooking-rhythm week chart, community preview and the free-hour banner |
| **My Fridge** | Add/remove ingredients, quantities, starter packs, category view, most-missed ingredients, live recipe matching |
| **Recipes** | 14 recipes with local photos, silent cook-along videos, allergen line on every card, search, time/diet filters, sort by match/time/cost/protein, favourite, full recipe modal with video, allergen check, steps, costs, macros, hostel hack and a voice cooking guide |
| **Nutrition** | Calorie ring, protein/carbs/fat bars, micronutrient panel (fibre, iron, calcium, vitamin C), allergy safety sheet, editable goal + diet, 7-day chart, water, meal log, Pro nutritionist note |
| **Food Scanner** | Camera consent card, live permission flow, on-device colour-based produce recognition, photo upload, demo shelves, barcode lookup, confidence scores, per-item correction, quick-add chips, selectable results added to the fridge, scan history |
| **Basket** | Missing ingredients grouped by partner (GroceryGo / VeggieDirect), quantities, delivery threshold, one-tap complete-a-recipe, simulated checkout, order history |
| **Community** | 7-day challenge, posting, likes, comments, referral code, leaderboard, campus info |
| **Smart Meal Pro** | Free 1-hour trial with a live countdown, weekly diet plan, intake tracker and rotating suggestions, monthly/annual plans, benefits, free-vs-Pro table, FAQ, multi-step checkout with UPI / card / net banking, saved payment method, invoices, cancel flow |
| **Operations** | KPI board, readiness scorecard, capacity chart, 10-point quality checklist, standards, feedback inbox → issue workflow, partner matrix + live outreach pipeline, campus growth funnel, printable QR poster, 30-day calendar, 90-day Gantt, team/RACI/delegation record |
| **About** | Product story, how it works, feature overview, brand promises, traction, The Ascent founders with short bios, mentor, partnerships, contact and company overview download |

### Small details worth trying

- Sign up with just a name and email (no password, nothing leaves the browser), or log back in
  with the same pair. Your kitchen survives a logout.
- Pick allergies during setup or from **Profile & allergies**. Every recipe card then shows
  "Contains …", conflicting recipes get a red edge, and one switch hides them all.
- Press **⌘K** / **Ctrl+K** anywhere for global search.
- Tap the globe in the top bar to switch between 12 languages. Navigation, scanner labels, recipe names and cooking steps change language; Hindi, Punjabi and Marathi include fully translated recipe steps and voice.
- Open any recipe and press play for an 8-second silent cook-along with step captions.
- Open a recipe and choose **Cook with voice** for a hands-free guide. Use play, back, next and repeat, or switch the voice language inside the guide.
- Tap the chat icon in the top bar to ask the kitchen concierge about recipes, delivery or Pro.
- Add `paneer`, `spinach` or `oats` to the fridge and watch the recipe rankings change.
- Open **Food Scanner**, allow the camera, point at one ingredient and capture — or upload a photo, try a demo shelf, or look up a sample barcode. Correct any wrong guess from the dropdown.
- On the Pro page, start the **free 1-hour trial** — the diet plan, intake panel and
  suggestion carousel unlock immediately and the top-bar chip counts down. It expires on
  its own.
- Upgrade to Pro with any valid-looking UPI ID, 16-digit card or bank; the payment method
  and invoice are saved locally and shown on the Pro page.
- Open a recipe, add the missing ingredients, then place the order — the confirmation
  and order history are stored locally.
- Toggle the quality checklist: the audit score, KPI card and readiness bars all update.
- Open **Operations → Growth** and generate the printable A4 campus poster with a live QR code.
- Edit metrics in **Operations → Update metrics**; goals, charts and About update too.
- Reset the demo from the avatar menu before a presentation.
- All data persists in `localStorage` under `smartmeal.app.v1`.

## Accounts, allergies and the free hour

- **Sign in.** The app opens on a full-screen sign-in / sign-up screen. Name and email are
  required; both stay in `localStorage` under `smartmeal.app.v1`. There is no password or
  server. Logging out keeps the account so you can log back in with the same pair.
- **Allergies.** Six common allergens (dairy, gluten, peanuts, eggs, soy, meat) are checked
  against every recipe's ingredients. Recipe cards, recipe sheets, dashboard matches and the
  nutrition page show the result. The "hide my allergens" switch filters the recipe list.
- **Free Pro hour.** `S.trial` stores `used`, `started` and `ends`. Starting it sets
  `plan = "trial"` for 60 minutes; a one-second interval updates every countdown chip and
  ends the trial automatically. It can only be started once per device.
- **Language switching.** Changing language rebuilds the current page and reopens the recipe
  sheet you had open, so nothing is left in the previous script.

## Videos

Each of the 14 recipes has a silent 8-second MP4 in `assets/videos/`, generated from the
recipe photo with burned-in English step captions. They are built with
`tools/make-videos.swift` (AVFoundation, Ken Burns zoom + captions), so no ffmpeg is needed:

```bash
swift tools/make-videos.swift
```

## Scanner, languages and voice

- **Camera.** The scanner calls `getUserMedia`, so the browser shows its own Allow/Block
  prompt the first time. If it is blocked, the panel explains how to re-enable it in site
  settings and still offers upload, demo shelves and barcode lookup.
- **Recognition.** Identification runs on-device from the photo's dominant colours, then
  shows a confidence score. Every guess can be corrected from the dropdown, unticked, or
  extended with the "Common picks" chips — treat it as a fast first pass, not a lab result.
- **Languages.** Twelve languages are listed: English, Hindi, Punjabi, Marathi, Bengali,
  Tamil, Telugu, Gujarati, Kannada, Malayalam, Urdu and Spanish. Navigation, page
  headings, scanner and cooking controls switch language. Hindi, Punjabi and Marathi also
  ship fully translated recipe names and spoken steps; other languages keep those in
  English rather than showing a partial translation.
- **Voice.** The cooking guide uses the browser's built-in `speechSynthesis`, so the voice
  list depends on what the operating system provides. Spoken commands (next, repeat,
  ingredients, stop, start) work in browsers that support `SpeechRecognition`; otherwise
  use the on-screen buttons.

## Files

```
index.html                     app shell
css/styles.css                 all styling (self-contained)
js/data.js                     recipes, ingredients, partners, team, deck content
js/i18n.js                     language list, UI dictionaries, recipe translations, speech helpers
js/core.js                     state, localStorage, matching, helpers, icons
js/views.js                    every page renderer
js/app.js                      router, actions, forms, modals, voice guide, search, install
manifest.webmanifest           PWA install metadata
sw.js                          offline cache
assets/salad.webp              hero image
assets/recipes/                local recipe photos + CREDITS.md
assets/videos/                 silent 8-second cook-along clips (one per recipe)
assets/campus-qr.svg           campus-poster QR code
assets/fonts/                  Inter (local)
assets/Smart_Meal_Company_Overview.pdf
tools/make-videos.swift         regenerates the recipe videos
icons/                         app icons
```

## Demo numbers

The app is seeded to match the final deck: 250+ beta users, 500 community members,
1,050 queries in 30 days, Rs 9,200/month revenue, 45 queries/day capacity, 92% peak
utilisation, 2.7/5 readiness, 18% WAU, 12% repeat, 4.1 CSAT, and the Rs 1.45 L
resourcing envelope.

Contact: `smartmeal04@gmail.com` · `@_smartmeal_` · Chandigarh Tricity.
