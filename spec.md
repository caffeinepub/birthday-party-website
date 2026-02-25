# Specification

## Summary
**Goal:** Fully redesign the birthday party site with a polished, modern, festive aesthetic while preserving all existing functionality.

**Planned changes:**
- Overhaul global design system (index.css, tailwind.config.js) with a deep navy/black base, vibrant gold and coral accents, premium display + sans-serif fonts, glowing/gradient buttons, and subtle animated decorative elements (confetti, shimmer, pulse)
- Redesign LandingPage.tsx with a full-screen hero section using the new hero background image, large bold "Tanay Trivedi's Birthday Party" headline, animated section transitions, and clearly displayed event details (Saturday March 7th, 6:30 PM – 9:30 PM, minigames, food)
- Redesign Layout.tsx header with an event-invitation style, refined title treatment, animated background, and styled login/logout button; style footer to match the new theme
- Redesign GuestRSVP.tsx as a premium invitation-style card with a decorative/gradient header, styled inputs, gradient CTA button, and a celebratory post-submission confirmation state
- Redesign AdminDashboard.tsx with styled stat cards (total/attending/not-attending), clean guest list table with status badges, and polished invite code management UI
- Use the generated hero background image in the hero section and the decorative banner accent in section headers or the RSVP card

**User-visible outcome:** The site looks dramatically more polished and festive — visitors see an impactful hero, beautiful event details, and a refined RSVP form; admins see a modern dashboard — while all existing RSVP, invite code, and admin login functionality continues to work.
