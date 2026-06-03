# FitShield Flutter (Bridge — Owner)

Flutter 3.x owner app: **Step 1** (menu upload + countdown) and **Step 3** (review, edit, submit).

## Constraints

| Rule | Implementation |
|------|----------------|
| Flutter 3.x, iOS/Android | Default `flutter create` targets |
| State | `setState` only (no Riverpod / Bloc / GetX) |
| HTTP | `http` in `pubspec.yaml` for live APIs later; mocks use `Future.delayed` (same as React) |
| Navigation | `Navigator` + custom `FadeScalePageRoute` |
| File pick | `file_picker` (PDF + images) |
| Countdown | `Timer.periodic` in `StatefulWidget` |
| Loading UI | `ShimmerPlaceholder` via `AnimatedContainer` (no shimmer package) |
| `mounted` | Checked after every `await` |

## Run

```bash
cd fitshield-flutter
flutter pub get
flutter run
```

## Screens

| Step | Screen | Route / entry |
|------|--------|----------------|
| 1 | `MenuUploadScreen` | `/` (home) |
| 1b | `ProcessingCountdownScreen` | Pushed after upload (fade + scale) |
| 3 | `OwnerMenuScreen` | `/owner-menu` or “Review menu when ready” on countdown |

## Mock API contract (aligned with React)

Source of truth in React: `fitshield-react/src/data/jobReviewContract.js`

### Onboarding — `lib/api/mock_onboarding_api.dart`

Mirrors `fitshield-react/src/api/mockOnboarding.js`.

**`fetchContext()`** →

```json
{
  "restaurantName": "Spice Garden",
  "ownerName": "Raj Mehta",
  "subscription": {
    "planName": "FitShield Pro",
    "price": 2999,
    "currency": "INR",
    "billingCycle": "monthly",
    "validFrom": "2026-06-03",
    "validUntil": "2027-06-02",
    "priceFormatted": "₹2,999"
  }
}
```

**`uploadMenu({ fileName })`** →

```json
{
  "success": true,
  "fileId": "menu_<timestamp>",
  "fileName": "<name>",
  "uploadedAt": "<ISO8601>",
  "processingEndsAt": "<DateTime, +24h>"
}
```

### Owner menu — `lib/api/mock_owner_menu_api.dart`

Mirrors `fitshield-react/src/api/mockOwnerMenu.js`. Seed data: `lib/data/mock_job_data.dart` (10 dishes, same as `MOCK_JOB_REVIEW`).

**`fetchOwnerMenu()`** → `OwnerMenuJob` with `job_id`, `restaurant`, `status`, `submitted_at`, `dishes[]`.

**Dish shape** (per item):

```json
{
  "dish_id": "d1",
  "name": "Paneer Tikka",
  "ingredients": ["paneer", "yogurt", "spices"],
  "price": 280,
  "qty": 1,
  "description": "...",
  "nutrition": { "calories": 320, "protein_g": 18, "carbs_g": 12, "fat_g": 14 },
  "tags": ["vegetarian", "starter"],
  "ocr_confidence": 0.91,
  "edited_by_admin": false,
  "edited_by_owner": false
}
```

**`patchDish(dishId, updates)`** — owner fields only; sets `edited_by_owner: true`.

**`submitMenu()`** — sets `owner_status` / `status` to `submitted_final`.

## Project layout

```
lib/
  api/           mock_onboarding_api.dart, mock_owner_menu_api.dart
  data/          mock_job_data.dart
  models/        onboarding_models.dart, dish_models.dart
  navigation/    fade_scale_route.dart
  screens/       menu_upload_screen.dart, processing_countdown_screen.dart, owner_menu_screen.dart
  theme/         app_theme.dart
  widgets/       shimmer_placeholder.dart, animated_status_dot.dart
  main.dart
```
