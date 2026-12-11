# Version 4: adding meals from recipe links
* **Send Claude a recipe link in chat** and it reads the recipe, writes the meal (name, serves, ingredients with amounts and aisles, tags, source, link) into `assets/added-meals.js` and pushes it here. No API key or extra account is needed.
* New recipes join the full list for every user, show in a **Newly added recipes** box on **Our meals** for 30 days (Add / Not for us / Add them all), carry a **New** tag in the meal picker, and come up first in New ideas while they're new.
* Files: `assets/added-meals.js` (new), `assets/app.js`, `assets/meals.js`, `assets/style.css`, `meals.html`, `README.md`; every other `.html` only has the new script line and the `?v=4` stamp. No `firestore.rules` change.

# Version 3: a login for each person
* **New sign-in page** (`index.html`): choose your name from the list and enter your password, or pick **＋ New user…** to create one (name + password). You stay signed in on that phone until you press **Sign out** (top bar or Settings).
* **Everyone has their own meals.** A new user starts by ticking the meals they usually eat from the full list (the original 23 plus the ideas). Random picks, the drop-downs and New ideas only use that person's list. **Our meals > Choose from the full list** adds more later.
* **Plans and shopping list sync per user.** Sign in with the same name on another phone or computer and the same week, people counts and ticked shopping items appear.
* **Bringing over what you already have:** the first time someone signs in on a phone that was used with version 1 or 2, it offers to copy that phone's meals and plans into their account.
* The planner page is now `week.html`. **Settings** has your account (change password, sign out); the old household sign-in is gone.
* **Publish the new `firestore.rules`** in the Firebase console (Firestore Database > Rules). Without it the name list and sign-in will be refused.
* Files: `index.html` (now the sign-in page), `week.html` (new: the planner, was `index.html`), `meals.html`, `settings.html`, `assets/login.js` (new), `assets/app.js`, `assets/meals.js`, `assets/settings.js`, `assets/week.js`, `assets/shopping.js`, `assets/style.css`, `firestore.rules`, `README.md`; `shopping.html` and `ideas.html` have link and `?v=3` changes only.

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
| `index.html` | **Sign in.** Name list from Firestore `userList`, password, or create a new user. |
| `week.html` | **This week.** One card per night: choose a meal from the drop-down or press 🎲 Random, set the number of people (− / +), and press Keep to lock a night. Buttons at the top fill the empty nights, randomise the whole week, or clear it. Arrows move between weeks. |
| `shopping.html` | **Shopping list.** Every ingredient for the week, scaled to the people each night, added together and grouped by aisle, with which meal each item is for. Tick items off (saved per week), hide ticked items, add extra items, copy, share or print. Herbs, spices, oils and stock cubes are listed separately under "Check the cupboard". |
| `meals.html` | **Our meals.** Each user's own list that the planner picks from. New users tick theirs from the full list first. Search, sort by most chosen, add a meal, or edit ingredients, quantities, tags, source, notes and a recipe link. |
| `ideas.html` | **New ideas.** Six new meals each week from a list of about 40, leaning towards the tags (chicken, pasta, curry, slow cooker...) of what you have chosen over the last four weeks. Add to our meals, Not for us, or Show different ideas. This week's ideas can also be picked straight from the drop-downs on This week. |
| `settings.html` | Week start day (e.g. your shopping day), default number of people, change password, sign out, backup download/restore, reset your own data. |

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

## Users and Firebase
Firebase project: `weekly-meals-b3dfb` (settings in `assets/config.js`).

**Console set-up (once):**
1. **Security > Authentication > Sign-in method:** Email/Password turned on.
2. **Security > Authentication > Settings > Authorised domains:** `condee123.github.io` added.
3. **Firestore Database:** created (Standard edition), and the contents of `firestore.rules` pasted into **Rules** and published.
4. You don't need to add users in the console: people create their own from **＋ New user…** on the sign-in page. The household login from version 2 isn't used any more and can be deleted from Authentication > Users.

**How it works:** a name like "Connor" signs in to Firebase as `connor@users.weekly-meals.app` (made up; no email is ever sent). The name list is the `userList` collection (anyone can read the names, nothing else). Each user's meals, plans and shopping ticks are one document, `mealData/{uid}`, which only that user can read or write. A copy is kept on each phone so pages open instantly.

**Forgotten password:** there is no reset email (the addresses aren't real). The person can change their password in Settings while signed in. If it's completely forgotten: in the Firebase console delete their user under Authentication > Users and their entry in Firestore `userList`, then they create the name again. Their old meals and plans are left in `mealData` under the old ID; ask me if you need them moved across.

**Without Firebase:** if `assets/config.js` is set back to `null`, the sign-in page offers "Continue on this device" and everything is saved on that device only.
