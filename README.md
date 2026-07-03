# Lovely Bells — Demo

Church-verified Christian matrimony. A matrimony platform, not a dating app.
This is a working front-end demo (React + Vite). All data is in-memory and resets on refresh — perfect for showing the idea to churches, your brother, and your friend.

---

## Run it on your computer (optional)

You need Node.js installed (https://nodejs.org — get the "LTS" version).

```bash
npm install      # one time — downloads dependencies
npm run dev      # starts a local preview at http://localhost:5173
```

To make the production build:
```bash
npm run build    # output goes into the dist/ folder
npm run preview  # preview that production build locally
```

---

## Deploy to a live URL with Vercel (free)

You'll get a public link like `https://lovely-bells.vercel.app` to share on WhatsApp.

### The easy way (GitHub + Vercel — recommended)

1. Create a free GitHub account at https://github.com (if you don't have one).
2. Make a new repository (call it `lovely-bells`), and upload all the files in this
   folder to it. On GitHub you can drag-and-drop the files in the browser
   ("Add file" → "Upload files"). Do NOT upload the `node_modules` folder.
3. Go to https://vercel.com and click "Sign Up" → "Continue with GitHub" (free, no card).
4. Click "Add New… → Project", pick your `lovely-bells` repo, and click "Import".
5. Vercel auto-detects Vite. Leave everything default and click "Deploy".
6. ~30 seconds later you get your live URL. Share it. Done.

Any time you change the code and push to GitHub, Vercel re-deploys automatically.

### The no-GitHub way (Vercel CLI)

If you'd rather not use GitHub:

```bash
npm install -g vercel      # one time
vercel login               # sign in (opens browser)
vercel                     # answer the prompts; accept defaults
vercel --prod              # publish to your live URL
```

---

## Deploy to Netlify instead (also free — backup option)

A `netlify.toml` is already included. Either:
- Drag the whole project folder onto https://app.netlify.com/drop, **or**
- Connect your GitHub repo at https://netlify.com → "Add new site".

Build command: `npm run build` · Publish directory: `dist` (already set in netlify.toml).

---

## A note on "free"

Vercel's free **Hobby** plan is for personal / non-commercial use — ideal for this demo.
When Lovely Bells starts taking payments or real customers, move to Vercel Pro
($20/month) or a platform whose free tier allows commercial use (Netlify, Cloudflare Pages).

---

## Demo login accounts (password is `demo` for all)

| Role          | Email                        | Can do                                            |
|---------------|------------------------------|---------------------------------------------------|
| Super admin   | super@lovelybells.app        | Register churches & dioceses, create accounts     |
| Diocese       | central@diocese.app          | View all profiles in the diocese (read-only)      |
| Church admin  | admin@stgeorges.app          | Approve / reject profiles for their own church    |
| Member        | ananya.d@example.com         | Browse approved profiles, request contact         |

The login screen also has one-tap buttons that fill these in for you.

## Suggested demo walkthrough (the on-screen guide tracks this)

1. **Register** a new profile → it starts hidden, pending approval.
2. Sign in as **admin@stgeorges.app** → approve the pending profile (celebration screen).
3. Go to **Browse** → the profile is now live and visible to members.
4. Open a profile → **Request mobile number** → it unlocks only with consent.

---

## Tech notes (for your brother)

- React 18 + Vite. Single component in `src/LovelyBells.jsx`.
- No backend yet — state is in-memory. The data model (dioceses → churches →
  accounts → profiles, each account carrying a role) maps cleanly onto Spring Boot
  entities and a role-based auth filter when you build the real backend.
- The "diocese views / church approves" rule is enforced only in the UI here.
  In production it MUST be enforced server-side on every endpoint.
- Profile photos are generated inline (no external host) so they always load.
