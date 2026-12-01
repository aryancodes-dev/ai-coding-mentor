# AI Coding Mentor v2.1 patch — Brevo email + advanced AI chat

**What this fixes:** (1) OTP emails never arrived because Render free blocks
Gmail SMTP — the backend now sends email through Brevo's HTTPS API (free,
300 emails/day, no custom domain needed). (2) The AI chat only gave offline
answers — it now tries two Groq models, remembers your conversation, and
answers from the real 28-topic knowledge base even when the live AI is down.

## Step 1 — Create your free Brevo account (do this FIRST)

1. Go to https://www.brevo.com and create a free account.
2. When it asks for a **Sender**, type your Gmail: `aryankumarshah05@gmail.com`.
3. Brevo emails you a confirmation link — open your Gmail and click it.
   (Your sender is not verified until you click it.)
4. In Brevo, click your profile name (top right) → **SMTP & API** →
   **API Keys** tab → **Generate a new API key**. Name it `AI Coding Mentor`.
5. Copy the key. Keep it secret — it goes only in Render, never in GitHub.

## Step 2 — Upload these files to GitHub (replace the old ones)

Upload each file into the SAME folder shown here. On GitHub, open the
folder first, then Add file → Upload files, then Commit changes.

| File in this zip | Upload to (GitHub repo `ai-coding-mentor`) |
|---|---|
| `backend/src/mailer.js` | `backend/src/mailer.js` (replace) |
| `backend/src/ai.js` | `backend/src/ai.js` (replace) |
| `backend/src/routes/ai.js` | `backend/src/routes/ai.js` (replace) |
| `backend/src/data/mentor-kb.js` | `backend/src/data/mentor-kb.js` (NEW file — see note) |
| `backend/.env.example` | `backend/.env.example` (NEW file — see note) |
| `data/mentor-kb.js` | `data/mentor-kb.js` (replace) |
| `js/app.js` | `js/app.js` (replace) |
| `js/mentor.js` | `js/mentor.js` (replace) |

**NEW files:** GitHub web upload cannot create a folder by itself. For each
new file, open the parent folder on GitHub, click **Add file → Create new
file**, type the full name including the folder (for example type
`data/mentor-kb.js` while you are inside `backend/src/`), paste the whole
file content, then Commit changes.

## Step 3 — Add 2 values in Render (Environment)

Render dashboard → service `ai-coding-mentor-backend` → left menu →
**Environment**. Add these two (never in GitHub, only here):

| Variable | Value |
|---|---|
| `BREVO_API_KEY` | The Brevo API key from Step 1 |
| `BREVO_SENDER_EMAIL` | `aryankumarshah05@gmail.com` (the Gmail you verified) |

Render redeploys automatically when you push to GitHub (Step 2). Wait for
the green **Live** status, then test.

## Step 4 — Test (tell Muse, he will verify live too)

1. Open the site, go to Login, ask for an OTP — the code must arrive in
   your Gmail inbox within seconds.
2. Open the Mentor page, ask "What is a variable?" then ask "and in C?" —
   the second answer must remember you were talking about variables.

## Still to check (your side, 2 minutes each)

- **Groq key:** Render → Environment → `GROQ_API_KEY` must start with
  `gsk_` with no extra spaces. If the mentor still answers offline, this
  key is wrong — re-copy it from https://console.groq.com/keys.
- **Gemini backup key:** add `GEMINI_API_KEY` from
  https://aistudio.google.com/app/apikey (free). If Groq ever fails,
  Gemini takes over automatically.
- **Razorpay:** Pro order still fails with `payment_provider_error`.
  Re-paste `RAZORPAY_KEY_ID` (starts with `rzp_live_`) and
  `RAZORPAY_KEY_SECRET` carefully from the downloaded keys file — do not
  swap them, no extra spaces. Or check Render → Logs for
  `[pro] Razorpay order failed:` which prints the exact error.

## What changed in the code (short)

- `backend/src/mailer.js` — Brevo HTTPS API first; Gmail SMTP only as a
  fallback, with 10s/15s timeouts so a blocked SMTP fails fast instead of
  hanging the OTP request forever.
- `backend/src/ai.js` — Groq tries `llama-3.3-70b-versatile` then
  `llama-3.1-8b-instant`; accepts conversation `history`; offline answers
  now come from the real 28-topic knowledge base.
- `backend/src/routes/ai.js` — accepts the optional `history` array.
- `js/app.js` + `js/mentor.js` — the Mentor page now sends the last few
  exchanges so the AI remembers the conversation.
- `backend/.env.example` — documents the two new Brevo variables.
