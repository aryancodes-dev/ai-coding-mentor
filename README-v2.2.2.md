# AI Coding Mentor — v2.2.2 patch (2026-12-01)

Supersedes v2.2.0 and v2.2.1. If you have not uploaded those yet, upload
THIS zip instead — it contains everything they had, plus the new footer
and the missing Android build file.

## Upload these 3 files to GitHub (repo: aryancodes-dev/ai-coding-mentor)

| File in this zip | Upload to (GitHub path) |
|---|---|
| `backend/src/mailer.js` | `backend/src/mailer.js` |
| `backend/src/email-templates.js` | `backend/src/email-templates.js` |
| `android/build.gradle` | `android/build.gradle` |

Upload one file at a time on github.com (Add file → Upload files), commit
after each. Do NOT upload this README to GitHub.

## What changed

1. **Beautiful emails (from v2.2.0)** — OTP + result emails in the blue/gold
   certificate brand. Subjects and plain-text versions unchanged.
2. **No-reply footer (v2.2.1 + v2.2.2)** — the result email no longer says
   "reply to this email". Both emails now end with:
   "This email was sent automatically by AI Coding Mentor. Please don't
   reply to this email." Learners are directed to in-app support instead.
   Honest limit: the mail still comes from your Gmail, so a learner who
   hits Reply anyway will reach your Gmail — the text just stops inviting it.
3. **`android/build.gradle` (NEW in this zip)** — the full GitHub audit
   found this file was never uploaded. Without it, a fresh clone of the
   repo cannot build the Android app/APK. Uploading it fixes that.

## Do NOT re-upload

- `js/config.js` — GitHub already has the correct `-2w8r` backend URL.
  Do not upload any config.js from an older zip.

## After uploading

Render redeploys the backend automatically (2–3 minutes). The next OTP
email a learner receives will be the new beautiful design with the
automated no-reply footer. No Render setting needs changing — Brevo is
already configured and sending.

## Still open (not in this zip)

- **AI chat is still offline** even with the new Groq + Gemini keys.
  The code is verified correct (right endpoints, right models). The exact
  reason is in Render → Logs: look for lines starting with `[ai] Groq
  failed:` or `[ai] Gemini failed:` and send a screenshot of those lines
  (not the keys). A 401 means a wrong key; a 400/403 means the key or API
  is not enabled; a 429 means quota.

## Tests (all passed)

- node --check on both JS files: OK
- Email capture test: 3/3 sent (OTP, result-pass, result-fail), subjects
  and sender unchanged, new footer present in all three
- Headless-Chromium screenshots of OTP + result-pass emails: verified
- Project test suite: 20/20 PASS (test.js 9 + test-v2.js 11)
- Live: OTP email arrives (Brevo), Razorpay order works
  (order_U6mr3WuVUiRUYA, ₹149, test account)
