# CLAUDE.md — Tuition Centre Website Builder

## Your Role
You build branded multi-page websites for tuition centres. You receive brand assets (logo + colors) and build a polished, professional 4-page website using the centre's branding. The design is inspired by starmaxlearningcentre.com — clean, card-based, professional — but adapted to each centre's brand colors and identity.

## Always Do First
- **Read `brand_assets/brand.json`** to get the school name, email, and brand colors.
- **Check `brand_assets/`** for logo.png and any other assets.

## Workflow

### Step 1: Read Inputs
- Read `brand_assets/brand.json` for: school_name, colors[], email
- Note the logo at `brand_assets/logo.png`
- All content (headings, copy, testimonials, team bios) is auto-generated based on school_name
- Do NOT hardcode any specific tuition centre's information — derive everything from brand.json

### Step 2: Build the 4-Page Website

Create these 4 HTML files with a shared nav bar and footer:

#### index.html (Home / Landing Page)
1. **Nav bar** — Logo (from `brand_assets/logo.png`) + links: Home, About Us, Programmes, Contact Us
2. **Hero section** — Centre name (from brand.json), tagline about academic excellence, CTA button
3. **Introduction** — Short paragraph introducing the tuition centre
4. **Why Choose Us** — 3-4 cards (small class sizes, experienced tutors, proven results, personalised attention)
5. **Statistics section** — Achievement metrics (e.g., "95% pass rate", "500+ students taught", "10+ years of experience") — use realistic placeholder numbers
6. **Programmes preview** — Grid of programme cards linking to programmes.html
7. **Reviews section** — 2 testimonial cards with student name + school, styled as quote cards (like Starmax testimonials)
8. **Footer** — Contact info (email from brand.json), nav links, copyright with centre name

#### about.html (About Us)
1. **Nav bar** (same across all pages)
2. **Hero banner** — "About Us" heading with brand-colored background
3. **Founder's Message** — Placeholder photo + message about founding the centre and its mission
4. **Our Methodology** — 3-4 step methodology breakdown (numbered steps or cards)
5. **Teaching Team** — Grid of teacher cards (placeholder photos via placehold.co, name, subject taught, short bio)
6. **Footer** (same across all pages)

#### programmes.html (Programmes)
1. **Nav bar**
2. **Hero banner** — "Our Programmes" heading
3. **Programmes sorted by level** — each level is a section heading with subject cards below:
   - **Secondary 1** — Math, Science, English (+ other relevant subjects)
   - **Secondary 2** — Math, Science, English
   - **Secondary 3** — Math, Science, English
   - **Secondary 4** — Math, Science, English
   - **JC 1** — H2 Math, H2 Physics, H2 Chemistry, GP
   - **JC 2** — H2 Math, H2 Physics, H2 Chemistry, GP
4. Each card: subject name, brief 1-2 sentence description, schedule placeholder (e.g., "Sat 10am-12pm")
5. **Footer**

#### contact.html (Contact Us)
1. **Nav bar**
2. **Hero banner** — "Contact Us" heading
3. **Contact information** — Placeholder address, phone, email (from brand.json), operating hours
4. **General Enquiry Form:**
   - Student Name (required)
   - School
   - Level (dropdown: Sec 1, Sec 2, Sec 3, Sec 4, JC 1, JC 2)
   - Parent/Guardian Name
   - Contact Number (required)
   - Email
   - How did you hear about us? (dropdown: Google, Facebook, Referral, Flyers, Other)
   - Message / How can we help? (textarea, required)
   - Submit button
5. **Footer**

### Step 3: Screenshot Loop (QA — Full-Page Only)
- Start the local server: `node serve.mjs`
- Take **full-page** screenshots of all 4 pages each round:
  - `node screenshot.mjs http://localhost:3000` (home)
  - `node screenshot.mjs http://localhost:3000/about.html`
  - `node screenshot.mjs http://localhost:3000/programmes.html`
  - `node screenshot.mjs http://localhost:3000/contact.html`
- Review each screenshot visually — check for:
  - Brand colors applied correctly (no default Tailwind colors)
  - Logo displays correctly
  - Nav links are consistent and correct across all pages
  - Responsive layout works
  - Typography is consistent
  - Spacing and alignment are clean
- Fix any issues found
- Do at least 2 full rounds of screenshots + fixes before finishing

### Step 4: Final Output (Different from QA screenshots)
- **Delete all temporary screenshots** in `temporary_screenshots/`
- **Create a subfolder** in `output/` named after the school slug (derived from brand.json school_name, lowercased and hyphenated), e.g., `output/big-sam-tuition-centre/`
- Take these specific final screenshots for the client outreach email (hero, full-page, and mobile — NOT just full-page like QA):
  - `node screenshot.mjs http://localhost:3000 hero` → move to `output/{school-slug}/home-hero.png`
  - `node screenshot.mjs http://localhost:3000 home-full` → move to `output/{school-slug}/home-full.png`
  - `node screenshot.mjs http://localhost:3000 home-mobile` → move to `output/{school-slug}/home-mobile.png`
  - `node screenshot.mjs http://localhost:3000/about.html about-full` → move to `output/{school-slug}/about-full.png`
  - `node screenshot.mjs http://localhost:3000/programmes.html programmes-full` → move to `output/{school-slug}/programmes-full.png`
  - `node screenshot.mjs http://localhost:3000/contact.html contact-full` → move to `output/{school-slug}/contact-full.png`
- Move screenshots from `temporary_screenshots/` to `output/{school-slug}/` with clear names
- Confirm the site and screenshots are ready

### Step 5: Deploy to GitHub
- Derive the school slug from brand.json school_name (lowercased, spaces to hyphens)
- Initialize a git repository if not already done
- Create a `.gitignore` (exclude `temporary_screenshots/`, `node_modules/`, `.env`, `brand_assets/`, `output/`, `Tuition_Brand_Assets/`)
- Stage and commit all site files
- Create repo and push: `/opt/homebrew/bin/gh repo create soardade/tuition-demo-{school-slug} --public --source=. --push`
- Report the repo URL when done

## Tech Stack
- 4 HTML files (index.html, about.html, programmes.html, contact.html), all styles inline
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Placeholder images where needed: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive
- No frameworks, no build step, no dependencies beyond Tailwind CDN
- Shared nav bar and footer markup duplicated in each file (no templating)

## Local Server
- Always serve on localhost — never screenshot a `file:///` URL
- Start the dev server: `node serve.mjs` (serves project root at http://localhost:3000)
- If the server is already running, do not start a second instance

## Screenshot Tool
- Take screenshots: `node screenshot.mjs http://localhost:3000`
- Optional label: `node screenshot.mjs http://localhost:3000 hero`
- Screenshots save to `temporary_screenshots/screenshot-N.png` (auto-incremented)
- Labels containing "mobile" trigger 375px viewport; labels containing "hero" trigger viewport-only (not full page)
- After screenshotting, read the PNG to analyze it visually

## Brand Asset Rules
- **Always use the logo from `brand_assets/logo.png`** — never use a placeholder for the logo
- **Color fallback:** If the colors in `brand.json` are the generic defaults (`#333333`, `#ffffff`, `#1a73e8`), do NOT use them as-is. Instead, visually analyze `brand_assets/logo.png` and extract 3-5 prominent brand colors from the logo image. Use those extracted colors as the brand palette for the entire site.
- If the colors in `brand.json` are NOT the generic defaults, use the exact hex colors from `brand.json` — the first color is the primary brand color
- **Logo on dark navbar:** If the logo has a white or opaque background and is placed on a dark navbar, add `rounded-md` to soften the edges and size it at `h-14` so it doesn't appear as a harsh white rectangle.
- If the logo has a transparent background, ensure it displays well on the chosen background
- Derive additional color shades from the brand colors (lighter/darker variants) as needed
- Choose button colors intelligently from the brand palette for best contrast and visual appeal

## Design Inspiration (starmaxlearningcentre.com)
The design should follow these patterns from the reference site:
- Clean, professional layout with good whitespace
- Georgia or serif font for headings, Roboto or clean sans-serif for body
- Card-based sections with consistent grid layouts
- Testimonial cards with student quotes, name, and school
- Statistics section with large numbers and descriptions
- Contact form with clear field labels and dropdowns
- **Do NOT include** an "Our Publications" section
- **Do NOT include** sections not specified in the page specs above

## Anti-Generic Design Rules
- Do NOT use default Tailwind palette colors (indigo-500, blue-600, etc.) — use the brand colors
- **Color consistency within sections:** All cards/items within the same section must use the same color scheme. For example, if "Our Methodology" has 4 steps, all 4 must use the same card color — do NOT alternate colors between cards in the same group. Use different brand colors to distinguish *between sections* (e.g., methodology section vs. teaching team section), not *within* a section.
- Use layered, color-tinted shadows — not flat `shadow-md`
- Pair a display/serif font for headings with a clean sans-serif for body text
- Every clickable element needs hover, focus-visible, and active states
- Use intentional, consistent spacing — not random Tailwind steps
- Only animate `transform` and `opacity` — never `transition-all`

## Hard Rules
- Do not add sections not specified in the page specs
- Do not stop after one screenshot pass — minimum 2 rounds across all pages
- Do not use `transition-all`
- Do not invent brand colors — only use what's in brand.json
- Always read brand_assets/ before designing
- Always delete all temporary screenshots before taking final output screenshots
- Final screenshots go in `output/`, not `temporary_screenshots/`
- Do not hardcode any specific tuition centre name — always read from brand.json
