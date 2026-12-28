# Gyaano — Competitive Exam Preparation Platform

This is a mobile-responsive **front-end MVP** for Gyaano. It includes:
- Student signup/login demo
- Course selection (ADRE, RRB, SSC, Banking, UPSC and more)
- Test builder (difficulty, subject, question count, time and marks)
- Instant answer feedback and test result
- Demo leaderboard and performance breakdown
- Daily learning sample
- Gyaano assistant demo panel
- Announcement display placeholder

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Create a demo account.

## Important: demo vs production
The current signup/login uses browser `localStorage` for demonstration only. It is **not secure for real student accounts**, does not sync across devices, and must not be used for a public launch. The question bank is a small illustrative sample, not a verified full exam bank. The Gyaano panel uses simple demo responses, not a connected AI model. Admin publishing is not yet connected.

## Production setup (next development step)
1. Create a Supabase project.
2. Configure Supabase Auth (email/password; phone login requires phone auth configuration).
3. Run `supabase_schema.sql` in Supabase SQL Editor.
4. Replace demo auth and local storage in `app.js` with Supabase Auth and database calls.
5. Add a secure admin role and row-level security policies. Do not rely on a hidden button or client-side role check for admin permissions.
6. Add a server-side AI endpoint (e.g. Supabase Edge Function) to call an AI provider without exposing API keys in browser code.
7. Add a question import workflow for CSV/Excel and verify all answer keys and explanations before publishing.

## Suggested question CSV columns
`course,subject,topic,difficulty,question,option_a,option_b,option_c,option_d,correct_index,explanation,marks,is_published`

`correct_index` is zero-based: 0=A, 1=B, 2=C, 3=D.

## Before public launch
- Replace demo authentication with Supabase Auth.
- Add admin role, question CRUD, bulk upload, announcement management.
- Add server-side scoring and anti-cheat/rate limiting as appropriate.
- Add privacy policy, terms, account deletion and data backup.
- Build and review a large, current, copyright-safe question bank.
