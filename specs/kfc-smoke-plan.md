# KFC India UAT – Smoke Test Plan (starter; planner agent may extend)

Seed: `seed.spec.ts`

## 1. Home
1.1 Home loads with title, Start Order, Sign In, cart
1.2 Category tiles visible; each navigates to /menu/<slug>
1.3 Promos carousel visible

## 2. Authentication
2.1 Sign In opens modal with mobile field
2.2 Invalid mobile (<10 digits / not starting 6) is rejected
2.3 Valid mobile (6XXXXXXXXX) + OTP 3487 logs in; email testexample@yopmail.com if prompted

## 3. Static pages (each: 200, content visible, footer visible, no JS errors)
Terms & Conditions, Disclaimer, Caution Notice, About, KFC Care, Careers, Our Golden Past, Help, Contact Us

## 4. External links
Privacy Center, Find A KFC, Feedback, Nutrition PDF, Allergen PDF return < 400
