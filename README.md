# Version 2: Firebase connected
* `assets/config.js` now holds the Firebase project **weekly-meals-b3dfb**. Sign in on each phone under **Settings > Share between phones** with the household login to sync meals, plans and shopping lists.
* Firestore must be created and `firestore.rules` published in that project, with `condee123.github.io` in Authentication > Settings > Authorised domains.
* Files: `assets/config.js`, `assets/app.js` (version number), `README.md`; every `.html` only has the `?v=2` stamp.

# Version 1: first version
* New site: plan a meal for each night of the week, pick them yourself or with the random generator, set how many people are eating each night, and get one combined shopping list.
* Files: every file is new (`index.html`, `shopping.html`, `meals.html`, `ideas.html`, `settings.html`, `assets/style.css`, `assets/app.js`, `assets/meals-data.js`, `assets/config.js`, `assets/week.js`, `assets/shopping.js`, `assets/meals.js`, `assets/ideas.js`, `assets/settings.js`, `firestore.rules`, `README.md`).

# Weekly Meals

Static site for GitHub Pages. Works straight away with everything saved on the device; optional Firebase sync shares it between phones.

## Pages
| File | Purpose |
|---|---|
| `index.html` | **This week.** One card per night: choose a meal from the drop-down or press 🎲 Random, set the number of people (− / +), and press Keep to lock a night. Buttons at the top fill the empty nights, randomise the whole week, or clear it. Arrows move between weeks. |
| `shopping.html` | **Shopping list.** Every ingredient for the week, scaled to the people each night, added together and grouped by aisle, with which meal each item is for. Tick items off (saved per week), hide ticked items, add extra items, copy, share or print. Herbs, spices, oils and stock cubes are listed separately under "Check the cupboard". |
| `meals.html` | **Our meals.** The library the planner picks from (starts with your 23 meals). Search, sort by most chosen, add a meal, or edit ingredients, quantities, tags, source, notes and a recipe link. |
| `ideas.html` | **New ideas.** Six new meals each week from a list of about 40, leaning towards the tags (chicken, pasta, curry, slow cooker...) of what you have chosen over the last four weeks. Add to our meals, Not for us, or Show different ideas. This week's ideas can also be picked straight from the drop-downs on This week. |
| `settings.html` | Week start day (e.g. your shopping day), default number of people, phone sync sign-in, backup download/restore, reset. |

| Asset | Purpose |
|---|---|
| `assets/meals-data.js` | Your starting meals (`MY_MEALS`) and the ideas list (`IDEAS_POOL`), with ingredients for the number of people in `serves` |
| `assets/app.js` | Shared code: saving, sync, week dates, scaling, shopping list maths, weekly ideas, nav and footer (version number is `APP_VERSION`) |
| `assets/week.js`, `shopping.js`, `meals.js`, `ideas.js`, `settings.js` | One per page |
| `assets/config.js` | Firebase config (`null` = save on this device only) |
| `assets/style.css` | Styles |

## How the random generator chooses
It never repeats a meal within the week, tries to avoid last week's meals, avoids the same main ingredient (beef, chicken, pork...) on two nights in a row, and only puts Sunday dinner on a Sunday. Kept nights are never changed. Tick "Include this week's new ideas" to let it pick from the ideas as well.

## Quantities
Each meal's quantities are for its `serves` number (4 for all the starting meals) and are scaled to each night's people, then rounded up (whole onions, tins and jars; grams to the nearest 5 or 10). "Onion" and "Onions" count as one item. The quantities for the starting meals are typical amounts: check the Mob, BBC and photo recipes once on the Our meals page and adjust them to match.

## Put it online (GitHub Pages)
1. Upload every file and the `assets` folder to the repo `condee123/Weekly-Meals` (replace the empty `index.html`).
2. Repo **Settings > Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`. The site appears at `https://condee123.github.io/Weekly-Meals/`.

## Share between phones (optional, Firebase)
Without this, each phone keeps its own plans.
1. (Done: project `weekly-meals-b3dfb`.) In the [Firebase console](https://console.firebase.google.com) create a project (e.g. `weekly-meals`). Add a **Web app** and copy its `firebaseConfig` into `assets/config.js` in place of `null`.
2. **Security > Authentication > Sign-in method:** turn on Email/Password. **Users > Add user:** create one household login (email and password).
3. **Firestore Database > Create database**, then **Rules:** paste `firestore.rules` and Publish.
4. **Security > Authentication > Settings > Authorised domains:** add `condee123.github.io`.
5. On each phone open Settings and sign in with the household login. The first phone to sign in uploads what it has; after that every change syncs to all of them.

Data is one document per household login: `households/{uid}`.
