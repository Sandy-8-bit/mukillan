# Mukillan G — Portfolio Build Brief (Next.js · Tailwind 4 · GSAP)

> **How to use:** Put this file in the project root with the reference images at
> `/public/reference/hero-ref.png` (Helmi hero) and `/public/reference/about-ref.png` (scrapbook / project cards).
> Then tell your AI agent: *"Read BUILD_BRIEF.md and the two reference images. Build the full site exactly as specified. Output complete files, not diffs."*

---

## 0. Goal

Single-page personal portfolio for **Mukillan G**, to get hired for entry-level **Digital Marketing / Social Media / Graphic Design** roles.
It must feel hand-made, playful and confident — a designer's portfolio, not a template. Motion is the signature, but used with restraint.

**The one memorable thing:** the hero. Cut-out photo on an orange arch, with floating black pill tags that drift and react to the cursor. Everything else stays calmer and supports it.

---

## 1. Tech Stack (strict)

| Layer | Choice |
|---|---|
| Framework | **Next.js 15+ (App Router)**, TypeScript, `src/` dir |
| Styling | **Tailwind CSS v4** — config lives in CSS via `@theme` (NO `tailwind.config.js`) |
| Animation | **GSAP 3.13+** (core, `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `MotionPathPlugin`) — all free now |
| React binding | `@gsap/react` → use the **`useGSAP`** hook everywhere (auto-cleanup, scoped refs) |
| Smooth scroll | **Lenis**, synced with ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`) |
| Theme | `next-themes` with `class` strategy; Tailwind: `@custom-variant dark (&:where(.dark, .dark *));` |
| Fonts | `next/font/google` (see §3) |
| Icons | `lucide-react` + inline SVG for socials |
| Forms | Contact form UI only; submit via Next.js Server Action (stub — log + success state). Optional: Resend later |

```bash
npx create-next-app@latest mukillan-portfolio --ts --tailwind --app --src-dir --eslint
npm i gsap @gsap/react lenis next-themes lucide-react
```

---

## 2. Reference Analysis (what to borrow)

### Reference 1 — `hero-ref.png` (Helmi hero)
Copy the **structure and energy**, not the content:
- Off-white **textured/noisy** background (subtle grain overlay).
- Huge, rounded, geometric sans headline, with **hand-drawn orange scribble/spark lines** near the corners.
- Small outlined pill above the headline (a tiny "greeting" chip).
- **Cut-out portrait** with a thin white sticker outline, sitting on a big **orange semicircle / arch**.
- **Floating black pill tags with emoji** around the portrait (Marketing, Ads, Brand, Social Media).
- A **short testimonial/quote** on the left and a **big stat** on the right (small caption under it).
- Bottom **two-option pill switch** (`Portfolio ↗` active in orange · `Hire me` ghost).
- Corner utility buttons (expand / AI-search style round buttons) — optional, can become Theme toggle + Sound/“Fun mode” toggle.

### Reference 2 — `about-ref.png` (scrapbook + project cards)
- **Graph-paper / notebook grid** background (light grey lines).
- Handwritten-style intro: boxed label ("what's up") + handwriting paragraph.
- **Polaroid photos taped on** with washi tape (blue / yellow strips), slightly rotated.
- **Highlighter / torn-paper skill labels** in yellow, blue, pink with rough edges.
- Sparkle doodles ✦ scattered.
- **Project cards**: full-width coloured blocks (yellow, black, blue…) with a small tab label (`PROJECT 01`), big title, one-line description, `View project` link, and a device/phone mockup bleeding off the edge. Cards **stack on scroll**.

### Combined concept
Hero = polished + bold (Ref 1). Rest of the page = **scrapbook desk** (Ref 2) — grid paper, tape, polaroids, highlighter labels. Both share the same orange accent and the same black pill language so it feels like one world.

---

## 3. Design Tokens

### Colors (define in `globals.css` with `@theme`)
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-paper:    #FAF8F4;   /* light bg (warm off-white) */
  --color-ink:      #141414;   /* text / black pills */
  --color-orange:   #FF7A2F;   /* primary accent (hero arch, CTA, "active") */
  --color-peach:    #FFB27A;   /* arch glow, soft fills */
  --color-sun:      #FFD93D;   /* highlighter yellow, project card 1 */
  --color-sky:      #3A6BFF;   /* washi tape blue, project card 2 */
  --color-blush:    #FF9CC2;   /* highlighter pink */
  --color-grid:     #E3E1DB;   /* graph paper lines (light) */

  --font-display: var(--font-poppins), ui-sans-serif, system-ui;
  --font-body:    var(--font-inter), ui-sans-serif, system-ui;
  --font-hand:    var(--font-caveat), cursive;   /* handwritten notes */

  --ease-pop: cubic-bezier(.34,1.56,.64,1);
}
```
**Dark mode:** bg `#121212`, grid lines `#262626`, text `#F3F1EC`. Orange stays the same. Pills invert to white-on-black → black-on-`#F3F1EC`. Cards keep their saturated colours (they pop more in dark).

### Typography
- **Display:** *Poppins* 600/700 (rounded geometric, matches Ref 1). Headline `clamp(2.5rem, 7vw, 6rem)`, tight leading `0.95`, `-0.02em` tracking.
- **Body:** *Inter* 400/500, 16–18px, line length < 70ch.
- **Handwriting:** *Caveat* (or *Gaegu*) for scrapbook notes, annotations, polaroid captions.
- Sentence case everywhere. Avoid all-caps eyebrows on every section — only the `PROJECT 01` tab label is allowed (it's in the reference and encodes real order).

### Textures & shared utilities (build these first)
- `.grain` — fixed full-screen pseudo-element, SVG `feTurbulence` noise, `opacity: .06`, `pointer-events: none`, `mix-blend-mode: multiply` (screen in dark).
- `.grid-paper` — `background-image: linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px); background-size: 28px 28px;`
- `.tape` — 90×28 rotated rectangle, semi-transparent, zig-zag edges via `clip-path`.
- `.torn` — rough edge via `clip-path: polygon(...)` or SVG mask.
- `.pill` — `rounded-full px-4 py-2 bg-ink text-paper font-medium text-sm inline-flex gap-2 items-center`.
- `.sticker` — cut-out image with `filter: drop-shadow(0 0 0 #fff)` stacked ×4 at 2px offsets for the white outline.

---

## 4. Project Structure

```
src/
  app/
    layout.tsx            # fonts, ThemeProvider, SmoothScroll, Grain
    page.tsx              # composes all sections
    globals.css           # tokens + utilities
    actions.ts            # contact server action
  components/
    layout/  Navbar.tsx  MobileMenu.tsx  ThemeToggle.tsx  Footer.tsx
    sections/ Hero.tsx  About.tsx  Experience.tsx  Projects.tsx  Skills.tsx  Credentials.tsx  Contact.tsx
    ui/      Pill.tsx  Tape.tsx  Polaroid.tsx  Highlighter.tsx  Sparkle.tsx  Scribble.tsx  Placeholder.tsx  MagneticButton.tsx  SplitHeading.tsx
    providers/ SmoothScroll.tsx  Providers.tsx
  lib/
    gsap.ts               # registers plugins once
    content.ts            # ALL copy lives here (see §6)
  hooks/
    useReducedMotion.ts   usePointerParallax.ts
public/
  reference/  hero-ref.png  about-ref.png
  images/     profile-cutout.png  profile-photo.jpg  projects/…  resume.pdf
```

`lib/gsap.ts`:
```ts
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Draggable, MotionPathPlugin, useGSAP);
export { gsap, ScrollTrigger, SplitText, Flip, Draggable, useGSAP };
```

---

## 5. Sections & Animation Spec

> **Motion rules**
> 1. Wrap every animation in `useGSAP(() => {…}, { scope: ref })`. Use `gsap.matchMedia()` for desktop / mobile / `prefers-reduced-motion` variants.
> 2. Reduced motion: no parallax, no pinning, no looping drift — just a simple opacity fade.
> 3. Animate only `transform` and `opacity`. Add `will-change` only during animation.
> 4. **Don't** fade-slide every section the same way. Each section gets its *own* personality (below).
> 5. Mobile: disable pin-stacking and cursor effects, simplify to fades + small drifts.

### 5.1 Navbar (sticky)
- Links: **Home · About · Experience · Projects · Skills · Contact**. Logo: `Mukillan.` in Poppins with a tiny orange dot.
- Floating **pill-shaped** navbar (black pill, white text, active link = orange pill that **slides** between items using `Flip` or a measured `x`/`width` tween).
- Hides on scroll down, reappears on scroll up (`ScrollTrigger` `onUpdate` direction → `yPercent: -120 / 0`).
- Right side: round **theme toggle** (sun ↔ moon icon rotates 180° and morphs) + `Hire me` mini button.
- Mobile: hamburger → full-screen overlay menu; links stagger in from `y: 40` with `SplitText` lines; overlay revealed with a `clip-path: circle()` expanding from the button.
- Active section tracking with `ScrollTrigger.create({ trigger, start: "top center", end: "bottom center", onToggle })`.

### 5.2 Hero (follow Ref 1 closely)
**Layout (desktop):**
```
        [ 👋 Hi, I'm ]  ← small outlined chip with spark scribbles
     I'm Mukillan 👋,
 Digital Marketer & Graphic Designer      ← huge headline, 2–3 lines, centered

 "quote"                 [cut-out photo on orange arch]          6+ / big stat
 [ Social Media ]  [ Ads ]  [ Brand ]  [ SEO ]  ← floating pills
                 ( Portfolio ↗ | Hire me )       ← pill switch
```
**Content:** Name `Mukillan G` · Headline `Digital Marketer · Graphic Designer · Social Media Manager` · Tagline *"I design scroll-stopping visuals and run social media that grows brands."* · Location chip `📍 Coimbatore, India` · Buttons `View My Work` (scroll to Projects) and `Download Resume`.
- Stat (right): **`3+`** *"roles & internships in design and social media"* (or swap for a real number once he adds one — see TODOs).
- Quote (left): a short line, placeholder: *"Creative, quick and always on-brand."* `[TODO: replace with real testimonial]`

**Page-load timeline (the one orchestrated moment, ~2.2s total):**
1. Grain + background fade in (0.3s).
2. Orange arch **scales up from the bottom** (`scaleY 0→1`, `transformOrigin: bottom`, `power4.out`, 0.9s).
3. Cut-out photo rises from behind the arch (`yPercent: 30→0`, `opacity 0→1`, slight overshoot `back.out(1.4)`).
4. Headline **SplitText by chars/words** → each char `yPercent: 110 → 0` inside an overflow-hidden mask, stagger `0.025`. The 👋 emoji does a waving loop (`rotate: 0 → 20 → -10 → 20 → 0`, transformOrigin bottom-right, repeat every 4s).
5. Pills **pop in** (`scale 0 → 1`, `ease: --ease-pop`, random stagger from center) then start a **gentle infinite float** (`y: ±10`, `x: ±6`, `sine.inOut`, yoyo, each with a random duration 2.5–4s and delay).
6. Scribble lines **draw themselves** (SVG stroke-dashoffset, or `DrawSVG`-style technique with `strokeDasharray = pathLength`).
7. Quote + stat fade/slide in from the sides; stat number **counts up** (`gsap.to(obj, { val: 3, snap: { val: 1 }})`).
8. Bottom CTA switch slides up last.

**Interaction (desktop only):**
- **Pointer parallax:** `gsap.quickTo` on each pill / photo / scribble with different depth multipliers (pills ±24px, photo ±8px, arch ±4px).
- Pills are **Draggable** (with `inertia`-like ease back to their anchor on release via `gsap.to(..., { x:0, y:0, ease: "elastic.out(1,.5)" })`).
- Hover a pill → it rotates `-6°` and scales `1.08`; show a tiny tooltip-ish label (e.g. "Instagram, LinkedIn").
- **Magnetic buttons** (`MagneticButton`): button moves toward cursor within 80px radius.
- **Scroll out:** `ScrollTrigger` scrub — headline moves `y: -60`, photo `y: -30`, pills `y: -120` (different speeds = depth). No pinning.

**CTA pill switch:** two segments in one pill; active segment has an orange background that is a separate absolutely-positioned element animated on hover (`x` + `width`). Clicking `Portfolio ↗` smooth-scrolls to Projects via `lenis.scrollTo`.

### 5.3 About — "scrapbook desk" (follow Ref 2)
Background switches to **graph paper** (`.grid-paper`). A torn-paper edge divider transitions from the hero.

**Layout:**
```
 [ what's up ]  ← boxed handwritten label (Caveat)
 ┌──────┐  handwriting paragraph about him (short, punchy)       ┌──────┐
 │polar.│                                                         │polar.│
 └──────┘  [Digital Marketing] [Graphic Design] [Social Media]    └──────┘
           highlighter labels (yellow / blue / pink, torn edges)
           quick facts as sticky notes
```
**Copy (use exactly, trim if needed):**
> I'm a Computer Science and Engineering graduate from SNS College of Technology, Coimbatore, who found my passion at the intersection of **design and digital marketing**. I create posters, videos and brand visuals, and I manage social media and SEO to help businesses grow their online presence. My tech background helps me understand websites, analytics and data — so my creative work is backed by numbers.

**Quick facts as 4 sticky notes** (slightly rotated, `Caveat` font, different pastel colours):
- 🎓 BE in Computer Science and Engineering (2022 – 2026)
- 💼 Graphic Designer & Social Media Manager at Wisework, Bangalore
- 📍 Based in Coimbatore, India
- 🎯 Open to Digital Marketing, Social Media and Graphic Design roles

**Polaroids (2):** `profile-photo.jpg` and a second image (workspace/design work), each with washi tape, 3–5° rotation, caption in handwriting (e.g. "that's me ✦", "late-night edits").

**Animations:**
- **Handwritten "what's up" label** — box border draws in (SVG rect stroke-dashoffset), text types in via `SplitText` chars (`opacity`, stagger `0.04`).
- **Polaroids drop in**: from `y: -200, rotate: random(-20,20), opacity: 0` to final rotation with `bounce.out` feel; tape strips **stick on** after (`scaleX 0 → 1`).
- **Highlighter labels:** a background-size wipe left→right (like a marker swipe) on enter, stagger `0.15`. Each label is **Draggable** (scrapbook feel) and wiggles on hover (`rotate ±3`).
- **Paragraph:** words reveal with `SplitText` by lines, `opacity .2 → 1` scrubbed to scroll (text "highlights" as you read). `scrub: true`, `start: "top 75%"`, `end: "bottom 50%"`.
- **Sticky notes:** `ScrollTrigger` batch → pop in with `scale .6 → 1`, `rotate` settle.
- Sparkles ✦ rotate slowly + twinkle (`scale 1 ↔ 1.3`, `opacity`).

### 5.4 Experience — "timeline on a string"
A vertical **string line** (SVG path, slightly wavy) with pinned cards hanging off it, like a corkboard.
- Card 1 — **Graphic Designer & Social Media Manager · Wisework, Bangalore** (`[Start Month Year] – Present`) — bullets from §6.
- Card 2 — **Graphic Designer Intern · The Reciprocal Solutions, Coimbatore** (Feb 2024 – Jun 2024) — bullets from §6.
- Animation: the string **draws as you scroll** (`scrub`, stroke-dashoffset); each card swings in with a slight pendulum (`rotate: 6 → 0`, `transformOrigin: "top center"`, `elastic.out(1, .4)`) when the line reaches it. A pin (📌-style circle) pops at the connection point.
- Bullet items stagger in with a tiny `x: -12` slide.
- Placeholder bullet for result metric is shown as a dashed "add a number here" sticky note in dev only (hide via env flag in production).

### 5.5 Projects — "stacked cards" (follow Ref 2 cards)
Four **full-width colour-block cards** that **stack on scroll** (sticky pin, each next card slides over the previous, previous scales to `0.94` and dims slightly).

| # | Colour | Title | Tags |
|---|---|---|---|
| PROJECT 01 | Sun yellow + black text | Social Media & Graphic Design — Wisework | Graphic Design · LinkedIn · Instagram · Social Media Management · Canva · Photoshop |
| PROJECT 02 | Ink black + white text | Digital Marketing for an Educational Consultancy | SEO · Social Media Marketing · Meta Ads · Lead Generation |
| PROJECT 03 | Sky blue + white text | UI/UX Design — Goods & Transportation App | Figma · FlutterFlow · User Research · Wireframing · Prototyping |
| PROJECT 04 | Orange + black text | Taxi Booking Website — Social Media Campaign | Campaign Strategy · Social Media · Content Design |

**Card anatomy:** small **tab label** (`PROJECT 01`) sticking out the top-left like a folder tab · big title · 2-line description · tag pills · `View details` link (arrow nudges on hover) · a **mockup area** on the right bleeding off the edge (phone frame / poster stack / browser frame, using `<Placeholder />` until real images are added).
**"View details":** opens a **modal drawer** using `Flip` — the card expands to a full-screen detail view (title, all bullets, gallery grid, prototype link). `Esc` closes, focus trapped, scroll locked (`lenis.stop()`).

**Animations:**
- Stacking: for each card (except last) `ScrollTrigger` with `pin: true, pinSpacing: false, start: "top top+=96"`, and a scrubbed timeline on the *next* card's entry: previous → `scale: .94, filter: brightness(.8)`.
- Mockups have **parallax** inside the card (`yPercent: -10 → 10` scrub) and tilt slightly toward the cursor on hover.
- Tag pills pop in with a stagger as the card lands.
- Poster/gallery thumbs on Project 01 & 03: **horizontal marquee** that speeds up when scrolling (`gsap.to` on `xPercent` + `ScrollTrigger.onUpdate` velocity → `timeScale`).
- Mobile: no pinning; cards just stack vertically with a simple `y: 60 → 0` reveal.

**Card copy:**
- **01** — Created branded posters, carousels and post graphics for LinkedIn and Instagram. Planned and managed content across both platforms to build audience engagement. Gallery: `wisework-post-1.jpg`, `wisework-post-2.jpg`, `wisework-carousel.jpg`.
- **02** — Planned and executed SEO and social media strategy for a study consultancy website (independent project). Handled end-to-end SEO optimization, driving more website traffic and brand visibility. Ran targeted content and ad campaigns that boosted engagement and lead generation. Results: `[TODO: e.g. +X% website traffic, X leads generated]`.
- **03** — Conducted user research and testing to find pain points and improve usability. Built detailed wireframes and interactive prototypes of the app's main workflows. Created a consistent design system to strengthen brand identity across screens. Gallery: `app-screen-1.png`, `app-screen-2.png`. Prototype: `[figma-link]`.
- **04** — Designed and ran social media campaigns during my internship at The Reciprocal Solutions. Improved the website's online visibility and user engagement. Gallery: `taxi-campaign-1.jpg`.

### 5.6 Skills — "highlighter wall"
Six groups. Each group is a **torn-paper card** with a coloured highlighter heading; skills inside are **pill tags**.
| Group | Skills |
|---|---|
| Digital Marketing | SEO, Paid Ads (Facebook, Instagram, YouTube), Google Analytics, Social Media Management (Buffer, Hootsuite), Google Ads, Meta Ads |
| Graphic Design | Figma, Canva, Photoshop Express, Lightroom, FlutterFlow |
| Video Editing | DaVinci Resolve, Premiere Pro, CapCut |
| Data & Tools | Microsoft Excel, Tableau |
| Web & Code | HTML, CSS, Python, Git |
| Soft Skills | Collaboration, Adaptability, Open-mindedness, Business Management |

- Animation: pills **fall like Matter-style confetti** but done with GSAP — from `y: -80, rotate: random(-30,30), opacity: 0` to rest with `bounce.out`, staggered from random, triggered when each card enters.
- Hover a pill → it **jiggles** (rotate ±4, scale 1.06) and neighbouring pills nudge away slightly.
- Desktop layout: masonry-ish 3 columns with alternating card rotations (`-1.5°, 1°, -0.5°`).

### 5.7 Certifications & Education (combined small section)
- Certifications: **Data Analytics · Basic Coding Course · Git** as three **ticket/badge** shapes (notched edges via mask) that flip in (`rotateX 90 → 0`).
- Education: two **index cards** with ruled lines:
  - **SNS College of Technology, Coimbatore** — BE, Computer Science and Engineering · 2022 – 2026 · GPA 7.5/10
  - **Vivekam Matric Hr Sec School** — Higher Secondary · 2021 – 2022
- Animation: cards slide in from opposite sides with tiny rotation, settle with `power3.out`.

### 5.8 Contact
- Heading (huge, SplitText): **"Let's build something that gets noticed."**
- Left: details — 📧 `mukillan.g123@gmail.com` (click-to-copy with a "Copied ✓" pop animation) · 📱 `+91 88382 14826` (`tel:`) · LinkedIn `[linkedin-profile-url]` · GitHub `[github-profile-url]` · Instagram / Behance `[portfolio-social-url]`.
- Right: **form** — Name, Email, Message. Floating labels, orange focus ring, inline validation, loading state on the button, success state = a **paper plane SVG flies off** (`MotionPathPlugin`) + "Sent! I'll reply soon."
- Social icons: round black pills, magnetic hover, icon spins on enter.
- Background: grain + big faint "Say hi" outline text drifting slowly (`xPercent` scrub).

### 5.9 Footer
`© 2026 Mukillan G · Designed & built with passion in Coimbatore` + back-to-top round button (arrow flies up on hover, `lenis.scrollTo(0)`).

### 5.10 Global extras (pick all, keep subtle)
- **Custom cursor** (desktop): small orange dot + ring that grows over links/buttons and shows "View" over project cards. Hidden on touch.
- **Page preloader** (≤1.2s): orange panel with `Mukillan.` that wipes upward (`clip-path`), then hero timeline starts. Skip on repeat visits (`sessionStorage`).
- **Scroll progress bar**: thin orange line on top (`scaleX` scrubbed).
- Smooth anchor scroll via Lenis for all in-page links.

---

## 6. Content File (`src/lib/content.ts`)

Keep ALL copy here so he can edit without touching components. Shape:

```ts
export const content = {
  name: "Mukillan G",
  role: "Digital Marketer · Graphic Designer · Social Media Manager",
  tagline: "I design scroll-stopping visuals and run social media that grows brands.",
  location: "Coimbatore, India",
  email: "mukillan.g123@gmail.com",
  phone: "+91 88382 14826",
  resume: "/resume.pdf",            // TODO: add file
  socials: { linkedin: "#", github: "#", instagram: "#" }, // TODO: real URLs
  experience: [
    {
      role: "Graphic Designer & Social Media Manager",
      company: "Wisework, Bangalore",
      period: "[Start Month Year] – Present",   // TODO
      points: [
        "Design graphics, posters and visual content for the brand's LinkedIn and Instagram channels",
        "Manage social media pages end to end: content planning, posting and community engagement",
        "Keep visuals consistent with the brand identity to build recognition and trust",
        // TODO: add a measurable result, e.g. "Grew Instagram followers by X%"
      ],
    },
    {
      role: "Graphic Designer Intern",
      company: "The Reciprocal Solutions, Coimbatore",
      period: "Feb 2024 – Jun 2024",
      points: [
        "Designed engaging videos, posters and logos for the company's brand and clients",
        "Managed social media marketing and SEO to strengthen the company's online presence",
        "Ran social media marketing campaigns for a taxi booking website, improving online visibility and user engagement",
      ],
    },
  ],
  // projects, skills, certifications, education → exactly as in §5.5 – §5.7
};
```

---

## 7. Responsive, Accessibility, Performance

- **Breakpoints:** design mobile-first; test 360, 390, 768, 1024, 1280, 1536.
- **Mobile hero:** headline 2 lines, photo centred on arch, only 4 pills (smaller), stat and quote stack beneath. No cursor parallax; replace with a slow idle float.
- Hamburger menu, stacked project cards, single-column skills.
- Respect `prefers-reduced-motion` (use `gsap.matchMedia()`); skip preloader, cursor, pinning, parallax.
- All interactive elements keyboard-focusable with a visible **orange focus ring**; modal traps focus; semantic headings (`h1` once in hero).
- Colour contrast ≥ 4.5:1 for body text (check orange on paper for small text — use ink for text, orange only for fills/large text).
- Images: `next/image`, explicit sizes, `priority` only for the hero photo, WebP/AVIF. Cut-out PNG ≤ 250KB.
- Fonts via `next/font` with `display: swap`. Register GSAP plugins once. Kill/clean via `useGSAP` (no manual leaks). Call `ScrollTrigger.refresh()` after fonts and images load.
- SEO: `metadata` in `layout.tsx` (title "Mukillan G — Digital Marketer & Graphic Designer", description, OG image, `lang="en"`), JSON-LD `Person` schema.
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95.

---

## 8. Placeholders

Use a reusable `<Placeholder label="wisework-post-1.jpg" ratio="4/5" />`:
dashed border, diagonal hatch, label text in handwriting, `+ drop image here` hint. Required placeholders:
`profile-cutout.png` (transparent PNG for hero) · `profile-photo.jpg` (polaroid) · 3× Wisework posts · 2× app screens · 1× taxi campaign · resume PDF · OG image.

---

## 9. TODOs for Mukillan (replace before launch)

- [ ] Real Wisework start month/year and **one measurable result**
- [ ] Results for the Educational Consultancy project (traffic %, leads)
- [ ] LinkedIn, GitHub, Instagram/Behance URLs
- [ ] Figma prototype link
- [ ] Resume PDF
- [ ] Transparent cut-out photo of himself (use remove.bg) for the hero
- [ ] Real testimonial for the hero quote (or delete that block)
- [ ] All poster / app / campaign images

---

## 10. Definition of Done

1. Hero **looks like Ref 1 in spirit** (arch, cut-out, floating pills, scribbles, pill switch) with a smooth load timeline and pointer parallax.
2. About, Skills and Experience feel like a **scrapbook desk** (Ref 2): grid paper, tape, polaroids, highlighter labels, sticky notes.
3. Projects are **stacked colour-block cards** with tab labels and a detail modal.
4. Light/dark toggle works with no flash; every colour is a token.
5. Lenis + ScrollTrigger in sync, no jank, no layout shift, no console warnings.
6. Fully responsive; reduced-motion safe; keyboard accessible.
7. Output **complete files** (no partial snippets or "rest unchanged").
