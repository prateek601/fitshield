# FitShield React (Bridge)

Vite + React 18 web app for the FitShield assessment: four panels (owner onboarding, admin review, owner menu, final admin check). All API calls are mocked in-browser — no backend required.

## Constraints

| Rule | Implementation |
|------|----------------|
| React 18 | `react` / `react-dom` ^18.3 |
| Build | Vite 8 (not Next.js) |
| Styling | CSS modules + global tokens in `index.css` — no Tailwind, MUI, or Chakra |
| State | `useState` / `useReducer` only — no Redux, Zustand, or Jotai |
| HTTP | Native `fetch` pattern via async mock functions — no Axios, no React Query |
| Routing | React Router v6 |
| Navigation | URL only — top bar shows panel name + role; no cross-panel nav links |

## Run

```bash
cd fitshield-react
npm install
npm run dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

Other scripts:

```bash
npm run build    # production build → dist/
npm run preview  # preview production build
npm run lint     # ESLint
```

**Important:** Run commands from the `fitshield-react` folder, not the parent `Fitshield` directory.

## Routes & roles

Mock auth is derived from the URL prefix (no login):

| Route | Role | Panel |
|-------|------|--------|
| `/onboarding` | Owner | Subscription + menu upload + 24h countdown |
| `/dashboard/menu` | Owner | Review, edit, submit menu |
| `/admin/review/:jobId` | Admin | AI generation + compare + edit |
| `/admin/final/:jobId` | Admin | Final check + approve/reject + push to production |

Default job ID for admin URLs: `fitshield_job_001`

### Example URLs

```
http://localhost:5173/onboarding
http://localhost:5173/onboarding?restaurant=Spice%20Garden&owner=Raj%20Mehta&plan=FitShield%20Pro&price=2999
http://localhost:5173/dashboard/menu
http://localhost:5173/admin/review/fitshield_job_001
http://localhost:5173/admin/final/fitshield_job_001
```

## Panels (summary)

### Panel 1 — Owner onboarding (`/onboarding`)

- Welcome + subscription confirmation
- Menu upload (PDF, JPG, PNG, WEBP, max 10 MB)
- Upload states: empty → selected → uploading → failed → processing
- After upload: 24h countdown + status steps (uploaded → processing → ready for review)

### Panel 2 — Admin review (`/admin/review/:jobId`)

- Side-by-side OCR vs AI-generated dishes (10 dishes)
- Inline edit, add/delete dish, send to owner (with confirmation)
- OCR confidence badges: green ≥85%, amber 60–84%, red &lt;60%

### Panel 3 — Owner menu (`/dashboard/menu`)

- Dish cards, review progress, inline edit (no nutrition edit)
- Submit disabled until every dish opened once
- Pre-submit change summary + success screen

### Panel 4 — Admin final (`/admin/final/:jobId`)

- Three-column diff: Original (OCR) | Fitshield edit | Owner edit
- Amber highlight when a field differs from the previous column
- Approve (type `APPROVE`), reject (reason required), push to production

## Shared data contract

**Source of truth:** `src/data/jobReviewContract.js` (`MOCK_JOB_REVIEW`)

Used by Panel 2, Panel 3, and Panel 4. The Flutter app mirrors this shape in `fitshield-flutter/lib/data/mock_job_data.dart`.

### Job + restaurant

```json
{
  "job_id": "fitshield_job_001",
  "restaurant": { "name": "Spice Garden", "owner": "Raj Mehta", "plan": "Professional" },
  "status": "awaiting_owner_review",
  "submitted_at": "2025-01-01T10:00:00Z",
  "ocr_raw_text": "...",
  "dishes": []
}
```

### Dish (per item)

```json
{
  "dish_id": "d1",
  "name": "Paneer Tikka",
  "ingredients": ["paneer", "yogurt", "spices"],
  "price": 280,
  "qty": 1,
  "description": "Marinated paneer grilled in tandoor",
  "nutrition": { "calories": 320, "protein_g": 18, "carbs_g": 12, "fat_g": 14 },
  "tags": ["vegetarian", "starter"],
  "ocr_confidence": 0.91,
  "edited_by_admin": false,
  "edited_by_owner": false
}
```

## Mock APIs

In-memory job store: `src/api/jobStore.js` (shared across admin/owner/final mocks).

| Module | Mirrors | Key functions |
|--------|---------|----------------|
| `mockOnboarding.js` | Panel 1 | `fetchOnboardingContext`, `uploadMenu` |
| `mockAdminReview.js` | Panel 2 | `fetchJobReview`, `patchDish`, `addDish`, `deleteDish`, `sendToOwner` |
| `mockOwnerMenu.js` | Panel 3 | `fetchOwnerMenu`, `patchOwnerDish`, `addOwnerDish`, `removeOwnerDish`, `submitOwnerMenu` |
| `mockFinalReview.js` | Panel 4 | `fetchFinalReview`, `approveFinalMenu`, `rejectFinalMenu`, `pushToProduction` |

Snapshots for the final diff (`original` / `fitshield` / `owner`) are captured when admin sends to owner and when owner submits.

## Suggested demo flow

1. `/onboarding` — upload menu → countdown
2. `/admin/review/fitshield_job_001` — edit if needed → **Send to owner**
3. `/dashboard/menu` — open all dishes → **Submit for final review**
4. `/admin/final/fitshield_job_001` — review diff → **Approve** → **Push to production**

## Project layout

```
src/
  api/              jobStore, mockOnboarding, mockAdminReview, mockOwnerMenu, mockFinalReview
  auth/             mockAuth.js (role + panel title from pathname)
  data/             jobReviewContract.js, index.js
  layout/           AppLayout.jsx (Bridge logo, panel name, role badge)
  panels/
    onboarding/     Panel 1
    admin/          Panel 2
    owner/          Panel 3
    admin-final/    Panel 4
  utils/            formatBytes, formatCountdown, dishDiff
  App.jsx           Router setup
  main.jsx
```

## Related

- **Flutter owner app:** `../fitshield-flutter` — Steps 1 & 3 (mobile), same mock contract
