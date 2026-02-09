# Specification

## Summary
**Goal:** Build a simple local home-services marketplace web app with core browse/booking/review flow, Internet Identity authentication, and a Motoko backend for workers, bookings, and reviews.

**Planned changes:**
- Implement the core screens and navigation: Splash, Login (Internet Identity), Home (category tiles), Workers List (filter by service and optional area text), Worker Profile, Booking Confirmation, Rating & Review.
- Add authenticated gating: allow browsing while signed out, but require sign-in for booking creation and review submission; show signed-in indicator and sign-out.
- Implement a single Motoko actor backend with data models and APIs for service categories, worker profiles (including optional photo URL/path), bookings (including completion state), and reviews.
- Wire frontend data fetching/mutations to backend using React Query, including loading and error states; compute and display average worker ratings and reviews.
- Add worker self-service: authenticated users can create/edit their own worker profile (name, phone, service type, area, price range) and prevent editing others.
- Add Worker Profile contact actions via deep links: `tel:` and WhatsApp (`wa.me` / `api.whatsapp.com`) based on worker phone number, with disabled state + helper text when invalid/missing.
- Apply a consistent light theme with clear typography and large tap targets across screens.
- Add and render generated static assets for the app icon, category icons, and a profile placeholder from `frontend/public/assets/generated`.

**User-visible outcome:** Users can browse service categories and workers, view worker profiles with ratings and contact links, sign in with Internet Identity to create bookings and submit post-completion ratings/reviews, and (if they are workers) create/edit their own worker profile that appears in filtered worker lists.
