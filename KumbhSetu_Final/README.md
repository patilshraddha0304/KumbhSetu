# KumbhSetu 2027 – Nashik Visitor Panel

A multi-page responsive website built with **HTML5, CSS3 and vanilla JavaScript**.

## Run
1. Extract the ZIP.
2. Open the extracted `KumbhSetu_Nashik_Multipage` folder in VS Code.
3. Open `index.html` using Live Server (recommended), or open it directly in a browser.
4. Internet access is needed for the remote Nashik photographs and Google Fonts.

## Separate pages
- `index.html` – Home / visitor dashboard
- `explore.html` – Explore Nashik
- `destinations.html` – Ghats, temples and heritage
- `bathing-dates.html` – Official Simhastha key dates
- `smart-map.html` – Location search and category filters
- `transport.html` – Rail, bus, parking and travel guidance
- `facilities.html` – Medical, water, toilets, help and accessibility
- `emergency.html` – Emergency assistance
- `complaints.html` – Visitor request form
- `track-request.html` – Request tracking
- `lost-found.html` – Missing person and lost property guidance
- `stay-food.html` – Accommodation and food categories
- `announcements.html` – Notices and advisories
- `guidelines.html` – Visitor safety guidelines
- `about.html` – About KumbhSetu
- `contact.html` – Contact and help

## Shared assets
- `assets/css/style.css` – common design system and responsive layout
- `assets/js/app.js` – navigation, filters, demo request submission and tracking
- Images are loaded from external image URLs. Replace them with approved, locally stored images before production.

## Important functionality notes
- The request form generates a unique demo reference ID and stores it in browser `localStorage`. It does **not** send data to Spring Boot or MySQL.
- Smart Map has searchable location categories and opens Google Maps search links. The map graphic is illustrative, not a live map, GPS display, route engine or crowd map.
- No live parking availability, shuttle tracking, crowd density or official service-directory records are fabricated.
- The language selector applies basic translated navigation labels only. Full-page English/Marathi/Hindi translations need a translation dictionary and content review.
- The only emergency number linked is India's national emergency number 112. Add event-specific contact numbers only after verification.

## Simhastha date data used
The bathing calendar is based on the published Maharashtra Simhastha portal:
- Dhwajarohan: 31 October 2026
- Major Mela period begins: 15 June 2027
- Nagar Pradakshina: 29 July 2027
- First Amrut Snan: 2 August 2027
- Second Amrut Snan: 31 August 2027
- Third Amrut Snan: 11 September 2027 at Ramtirth, Nashik
- Third Amrut Snan: 12 September 2027 at Kushavarta Tirth, Trimbakeshwar
- Dhwajavatarana: 24 July 2028

Always recheck official notices because event timings and operational arrangements can change.

## Official references
- Maharashtra Simhastha portal: https://simhasthamahakumbh.maharashtra.gov.in/
- Official Snan Calendar: https://simhasthamahakumbh.maharashtra.gov.in/snan-calendar
- Official Amrut Snan Calendar 2027: https://simhasthamahakumbh.maharashtra.gov.in/amrut-snan-calendar-2027
- Official safety guidance: https://simhasthamahakumbh.maharashtra.gov.in/safety-guidelines
- Official local transport guide: https://simhasthamahakumbh.maharashtra.gov.in/local-transport-guide

## Image references
The page uses remote images depicting Ramkund / Godavari riverfront and Trimbakeshwar Temple. Check each provider's reuse terms and attribution requirements before public deployment:
- Wikimedia Commons – Tryambakeshvara1.jpg: https://commons.wikimedia.org/wiki/File:Tryambakeshvara1.jpg
- Lonely Planet image used for Ramkund: https://lp-cms-production.imgix.net/2019-06/GettyImages-148701497_high.jpg
- MahaKumbh.in Ramkund image: https://media.mahakumbh.in/media/2025/10/22152135/ramkund.webp
- Paytm Travel Blog Trimbakeshwar image: https://wpblogassets.paytm.com/travelblog/uploads/2024/10/Trimbakeshwar-Temple-3840x2498.jpeg

This is a student project frontend prototype, not an official government portal.
