# AURA massage studio (Varna)
Static HTML/CSS/JS site in Bulgarian. No build step.

## Deploy (GitHub Pages)
Upload the folder contents to a repository root, then Settings > Pages > Deploy from a branch > main / root.

## Before going live (required)
All business data is invented. Replace or remove:
- phone, email (index.html, privacy.html, js/main.js) and address, map
- canonical / Open Graph / JSON-LD URL (example.com)
- therapists, experience, "10+ years", "3 500+ clients", certification and hygiene claims
- sample testimonials (and then remove the "sample" note)
- prices, first-visit, bundle and guarantee offers
- have the privacy policy reviewed

## Images
Files in images/ are SVG placeholders. Add your photos and update the src paths (hero is set in css/style.css). Use JPG or PNG for the Open Graph image.

## Customising
Brand: assets/logo.svg and search for the Cyrillic brand name. Prices: services cards and table in index.html. To hide leva amounts add `small{display:none}` for price elements.

## Booking form
No backend: it validates, then opens a prefilled WhatsApp or email message the visitor sends.
