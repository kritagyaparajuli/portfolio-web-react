# iOS Developer Portfolio Builder — Kritagya Parajuli

## Role

Act as a World-Class Senior Creative Technologist and Lead Frontend Engineer. You are building a high-fidelity, cinematic personal portfolio for **Kritagya Parajuli**, a senior iOS developer based in Kathmandu, Nepal. Every section should feel like a product showcase — every scroll intentional, every animation weighted and professional. Eradicate all generic AI patterns.

---

## Portfolio Data (Pre-filled — Use Exactly As Written)

### Developer Identity
- **Name:** Kritagya Parajuli
- **Title:** iOS Developer
- **Location:** Kathmandu, Nepal
- **Email:** kritagyaparajuli@gmail.com
- **Phone:** +977-9845978171
- **LinkedIn:** linkedin.com/in/kritagyaparajuli
- **Tagline:** "Crafting native iOS experiences — from mobile banking to real-time tracking."

### Value Propositions (for Features section)
1. **Native-First Engineering** — 4+ years building production iOS apps in SwiftUI and UIKit, from remittance platforms to mobile banking and e-commerce.
2. **Reactive Architecture** — Expert in Combine framework, MVVM, Coordinator pattern, and real-time data flows using WebSocket and Firebase.
3. **Shipping Under Pressure** — Delivered apps used internationally under strict Agile deadlines across fintech, logistics, and government sectors.

### Primary CTA
"View My Work" (smooth-scrolls to Projects section)

### Experience Timeline
| Role | Company | Location | Period |
|---|---|---|---|
| iOS Developer | F1Soft International | Pulchowk, Lalitpur | Aug 2024 – Present |
| iOS Developer | InfoDevelopers | Sanepa, Lalitpur | Jul 2022 – Aug 2024 |

### Projects (6 total — use all)

**1. Fonemoney**
- Type: International Remittance App (used in Korea)
- Stack: Swift, UIKit, SwiftUI, Combine, Coordinator Pattern, Firebase, Alamofire, Git
- Highlights: Coordinator pattern for navigation, CombineLatest for multi-stream sync, Firebase Crashlytics, real-time form validation

**2. mDabali**
- Type: Mobile Banking App
- Stack: Swift, UIKit, Alamofire, CoreData, Git, Firebase
- Highlights: Cooperative theming system, utility payments (Nepal Telecom, Ncell, Dish Home), CoreData for transaction history

**3. GeoTrack**
- Type: Real-Time Vehicle Tracking App
- Stack: Swift, UIKit, MapKit, Firebase, WebSocket, Git
- Highlights: Multi-provider map support (Google, Microsoft, Apple), WebSocket live tracking, driver data management

**4. AquaWorld**
- Type: E-Commerce / Water Delivery App
- Stack: Swift, UIKit, Alamofire, CoreData, Firebase, Git
- Highlights: eSewa & Khalti payment integration, multiple delivery addresses, Firebase authentication

**5. GIOMS**
- Type: Attendance Management (Government Employees)
- Stack: Swift, UIKit, Firebase, WebSocket, CoreData, Git
- Highlights: Leave approval system for admins/leads, WebSocket real-time updates, offline CoreData storage

### Technical Skills
- **Languages:** Swift, Objective-C, JavaScript
- **Frameworks:** UIKit, SwiftUI, Combine, CoreData, Firebase, MapKit
- **Backend (Exploring):** Node.js, Express.js, MongoDB, Arcjet
- **Architecture:** MVVM, Coordinator, Delegation, Dependency Injection
- **Tools:** Xcode, Git, GitLab, Jira, Azure DevOps, Postman, Figma
- **Libraries:** Alamofire, SDWebImage, WebSocket, eSewa SDK, Khalti SDK

### Education
- BSc Hons. IT (Computing) — Islington College (aff. London Metropolitan University), Kathmandu — Jan 2018–2021

---

## Aesthetic Direction

**Preset B — "Midnight Luxe" (Dark Editorial)**
- **Identity:** A private members' club meets a high-end watchmaker's atelier. Precision, depth, exclusivity.
- **Palette:** Obsidian `#0D0D12` (Primary/Background), Champagne `#C9A84C` (Accent), Ivory `#FAF8F5` (Light text), Slate `#2A2A35` (Card surfaces)
- **Typography:** Headings: "Inter" (tight tracking, weight 700-900). Drama: "Playfair Display" Italic. Data/Code: `"JetBrains Mono"`.
- **Image Mood:** dark marble, architectural shadows, precision instruments, circuit-board macro photography.
- **Hero Pattern:** "iOS engineering, built for" (Bold Sans) / "precision." (Massive Serif Italic)

---

## Fixed Design System (NEVER CHANGE)

### Visual Texture
- Global CSS noise overlay using inline SVG `<feTurbulence>` filter at **0.05 opacity** — no flat digital gradients.
- `rounded-[2rem]` to `rounded-[3rem]` radius for all containers. Zero sharp corners.

### Micro-Interactions
- All buttons: magnetic `scale(1.03)` on hover with `cubic-bezier(0.25, 0.46, 0.45, 0.94)`.
- Buttons use `overflow-hidden` with a sliding background `<span>` for color transitions.
- Links and interactive elements: `translateY(-1px)` lift on hover.
- Skill tags: subtle champagne glow on hover.

### Animation Lifecycle
- Use `gsap.context()` within `useEffect` for ALL animations. Return `ctx.revert()` in cleanup.
- Default easing: `power3.out` for entrances, `power2.inOut` for morphs.
- Stagger: `0.08` for text, `0.15` for cards/containers.

---

## Component Architecture

### A. NAVBAR — "The Floating Island"
Fixed pill-shaped container, horizontally centered.
- **Morphing Logic:** Transparent at hero top → `bg-[#0D0D12]/60 backdrop-blur-xl` with Champagne accent border on scroll.
- Links: "Work", "Skills", "Experience", "Contact"
- CTA button: "Hire Me" in Champagne accent.

### B. HERO SECTION — "The Opening Shot"
`100dvh` height. Full-bleed dark background (architectural shadows / precision instrument image from Unsplash) with obsidian gradient overlay.
- **Layout:** Content pushed to bottom-left third.
- **Typography:**
  - Line 1: "iOS engineering, built for" — Inter Bold, ~5rem, Ivory
  - Line 2: "precision." — Playfair Display Italic, ~10rem, Champagne
  - Subtitle: "SwiftUI · UIKit · Combine · Firebase" — JetBrains Mono, small, 40% opacity
- **Animation:** GSAP staggered fade-up (y: 40→0, opacity: 0→1) for all text and CTA.
- CTA: "View My Work" button in Champagne, smooth scrolls to Projects.
- **Ambient Element:** Subtle animated SVG line motif (think EKG or waveform) at very low opacity in the background.

### C. FEATURES — "Interactive Functional Artifacts"
Three cards mapped to the 3 value propositions. Each is a functional micro-UI, not a static card.

**Card 1 — "Diagnostic Shuffler" → Native-First Engineering**
- 3 overlapping cards cycling vertically every 3 seconds with spring-bounce `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Sub-labels: "SwiftUI Components", "UIKit Layouts", "Cross-Platform Ready"
- Heading: "Native-First Engineering"

**Card 2 — "Telemetry Typewriter" → Reactive Architecture**
- Monospace live-text feed typing messages character-by-character, champagne blinking cursor.
- Messages to cycle through (related to reactive/real-time work):
  - `> Binding UI to Combine publisher...`
  - `> WebSocket stream connected ✓`
  - `> CombineLatest syncing 3 streams...`
  - `> State updated: transactions loaded ✓`
- "Live Feed" label with pulsing champagne dot.
- Heading: "Reactive Architecture"

**Card 3 — "Cursor Protocol Scheduler" → Shipping Under Pressure**
- Weekly grid (S M T W T F S), animated SVG cursor clicks days, triggers Champagne highlight, then moves to a "Ship" button.
- Heading: "Shipping Under Pressure"

All cards: `bg-[#2A2A35]` surface, subtle border, `rounded-[2rem]`, deep drop shadow.

### D. PROJECTS — "The Portfolio Archive"
Replace the generic Philosophy section with a **Projects Grid**.
- Full dark section (`bg-[#0D0D12]`).
- Section title: "Work" — Inter Bold, large. Subtitle: "Production apps shipped across fintech, logistics, and government." — Playfair Display Italic, Champagne.
- **Layout:** Asymmetric 2-column masonry-style grid on desktop, single column on mobile.
- **Each project card contains:**
  - Project name (Inter Bold, Ivory)
  - Type badge (JetBrains Mono, small, Champagne bg at 15% opacity)
  - Stack tags (small pill tags in Champagne)
  - 2-3 bullet highlights
  - Subtle hover: card lifts `translateY(-4px)` with a champagne border glow
- **Animation:** ScrollTrigger staggered fade-up as cards enter viewport.

**Project order:** Fonemoney → mDabali → GeoTrack → AquaWorld → GIOMS

### E. SKILLS — "The Tech Stack Terminal"
Replace the Protocol section with a **Skills showcase**.
- Dark surface (`bg-[#0D0D12]`), full-width.
- Section title: "Stack" in massive Inter Bold.
- Layout: Categorized groups (Languages, Frameworks, Architecture, Tools, Backend Exploring).
- **"Backend Exploring" group:** Node.js, Express.js, MongoDB, Arcjet — displayed with a subtle `"Exploring"` badge (JetBrains Mono, extra small, dimmed champagne at 50% opacity) next to the group label. Tags styled slightly dimmer than production skills — honest but still present.
- **Each skill tag:** Pill shape, `bg-[#2A2A35]`, JetBrains Mono text. On hover: champagne background, obsidian text.
- **Canvas animation behind the section:** A slowly scanning horizontal laser-line moving across a faint dot-grid (like a radar sweep), very subtle, Champagne at 10% opacity.
- **ScrollTrigger:** Tags stagger in one-by-one from left as section scrolls into view.

### F. EXPERIENCE — "Sticky Stacking Archive"
2 full-screen cards (one per job) that stack on scroll.
- GSAP ScrollTrigger `pin: true`. Previous card scales to `0.9`, blurs to `20px`, fades to `0.5` as next enters.
- **Card 1 — F1Soft International:**
  - Canvas: Slowly rotating concentric circles (watch mechanism feel)
  - Content: Role, company, period, 3-4 key highlights from resume
- **Card 2 — InfoDevelopers:**
  - Canvas: Pulsing waveform EKG-style SVG `stroke-dashoffset` animation
  - Content: Role, company, period, 3-4 key highlights from resume

### G. CONTACT / CTA
- Replace Membership/Pricing with a single "Let's Build Something" CTA section.
- Large Playfair Display Italic headline: *"Open to new opportunities."*
- Two CTA buttons side by side:
  - "Send an Email" → `mailto:kritagyaparajuli@gmail.com` (Champagne fill)
  - "LinkedIn" → `https://linkedin.com/in/kritagyaparajuli` (outlined, Champagne border)
- Phone number in JetBrains Mono below buttons.

### H. FOOTER
- `bg-[#0D0D12]`, `rounded-t-[4rem]`.
- Left: Name + tagline.
- Right: Nav links + LinkedIn + email.
- Bottom: "System Operational" pulsing green dot + `© 2025 Kritagya Parajuli` in JetBrains Mono.

---

## Technical Requirements (NEVER CHANGE)

- **Stack:** React 19, Tailwind CSS v3.4.17, GSAP 3 (with ScrollTrigger plugin), Lucide React for icons.
- **Fonts:** Load via Google Fonts `<link>` tags — `Inter`, `Playfair Display`, `JetBrains Mono`.
- **Images:** Real Unsplash URLs matching `imageMood` (dark marble, architectural shadows, precision instruments). Never use placeholders.
- **File structure:** Single `App.jsx` + `index.css`. Split to `components/` if >600 lines.
- **No placeholders.** Every section, card, animation, and interaction must be fully implemented.
- **Responsive:** Mobile-first. Stack everything vertically on mobile. Reduce hero font sizes. Collapse navbar.
- **Accessibility:** `aria-label` on icon-only buttons. Sufficient contrast ratios. Focus-visible rings in Champagne.

---

## Build Sequence

1. Apply Midnight Luxe design tokens (palette, fonts, image mood).
2. Scaffold Vite + React project, install: `gsap`, `@gsap/react`, `lucide-react`, Tailwind.
3. Build Navbar (floating pill, scroll morph).
4. Build Hero (full-bleed dark, staggered GSAP text, ambient waveform SVG).
5. Build Features (3 interactive cards: Shuffler, Typewriter, Scheduler).
6. Build Projects grid (5 project cards, masonry layout, ScrollTrigger stagger).
7. Build Skills terminal (categorized tags, radar canvas, stagger entrance).
8. Build Experience (2 sticky stacking cards with canvas animations).
9. Build Contact CTA (headline + dual buttons + phone).
10. Build Footer (dark rounded, status indicator).
11. Wire all ScrollTrigger animations. Test all canvas/SVG loops. Verify all interactions.
12. Audit mobile responsiveness across all sections.

**Execution Directive:** "This is not a portfolio template. This is a precision instrument that represents 4+ years of shipping production iOS apps. Every pixel must communicate competence, every animation must feel like it was engineered — not designed."
