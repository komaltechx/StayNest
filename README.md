<div align="center">

<img src="images/logo/staynest-logo.png" alt="StayNest Campus Living Logo" width="300" />

### Verified Student Stays, Curated For Study

*Zero-brokerage student PG, hostel, and co-living discovery with live rent analytics, 3-way side-by-side comparison, visit scheduling, and an adaptive daylight/dark UI—engineered with zero external UI frameworks.*

<br />

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Pure CSS3](https://img.shields.io/badge/Pure_CSS3-0F766E?style=for-the-badge&logo=css3&logoColor=white)](#-design-system)
[![Vanilla ES6+](https://img.shields.io/badge/Vanilla_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=132220)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Zero Bootstrap](https://img.shields.io/badge/Dependencies-Zero_Frameworks-C2410C?style=for-the-badge)](#-architecture--persistence)
[![0% Brokerage](https://img.shields.io/badge/0%25_Brokerage-15803D?style=for-the-badge&logo=checkmarx&logoColor=white)](#-overview)

[![Cities](https://img.shields.io/badge/University_Hubs-6_Corridors-0F766E?style=flat-square)](#-explore-university-cities)
[![Catalog](https://img.shields.io/badge/Seeded_Catalog-17_Listings-C2410C?style=flat-square)](#-overview)
[![Analytics](https://img.shields.io/badge/Charts-Generative_SVG-0369A1?style=flat-square)](#-standout-features)
[![Theming](https://img.shields.io/badge/Theme-Daylight_%2B_Dark_Mode-132220?style=flat-square)](#-design-system)

<br />

[Overview](#-overview) · [Standout Features](#-standout-features) · [Student Workflow](#-from-search-to-move-in) · [University Hubs](#-explore-university-cities) · [Design System](#-design-system) · [Pages & Routes](#-pages--routes) · [Architecture](#-architecture--persistence) · [Quick Start](#-quick-start)

<br />

<img src="images/hero/hero-komal.jpg" alt="StayNest Campus Living Hero Preview" width="90%" />

</div>

---

## ✨ Overview

**StayNest Campus Living** is a framework-free student accommodation finder built as a **BCA Summer Training Project** (Session 2026–27, City College of Management, Lucknow — University of Lucknow Curriculum). It empowers students and interns to discover, compare, estimate monthly living costs, and schedule direct room inspections across **6 Indian university corridors**—with **0% brokerage**.

Engineered from first principles using **pure HTML5, a custom CSS3 token system, inline vector SVG icons, and modular Vanilla ES6+ JavaScript**, StayNest delivers rich interactive analytics, side-by-side stay comparisons, and a role-protected moderation console without relying on Bootstrap, jQuery, or third-party charting libraries.

> **Platform Highlights**
> - **Zero External UI Dependencies:** Custom CSS3 grid, cards, modals, toast region, and a 30+ icon inline SVG library (`StayNestIcons`).
> - **17 Seeded Properties:** 16 approved campus stays across 6 cities plus 1 pending host submission ready for moderation testing.
> - **Live Generative SVG Charts:** Dynamic city rent bar charts and moderation status donut visualizations rendered directly in SVG.
> - **Direct Visit Scheduling:** Students can book zero-brokerage room inspections directly from any listing detail page.

---

## 🌟 Standout Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 Discovery, Analytics &amp; Comparison</h3>
      <ul>
        <li><strong>Generative SVG Rent Intelligence</strong> — Live SVG bar chart on <code>index.html</code> and <code>admin/index.html</code> computing average and minimum monthly rents across all 6 university hubs.</li>
        <li><strong>Advanced Filter Sidebar (<code>properties.html</code>)</strong> — Search by keyword/locality, city, interactive <code>₹6,000–₹15,000</code> budget range slider, residency policy, must-have amenity, and sort order (<code>rating_desc</code>, <code>price_asc</code>, <code>price_desc</code>).</li>
        <li><strong>Grid &amp; Table View Toggle</strong> — Switch instantly between visual property cards and a structured comparison table.</li>
        <li><strong>3-Way Side-by-Side Comparison</strong> — Floating comparison tray (<code>#sn-compare-tray</code>) opens an accessible modal comparing city, monthly rent, residency policy, rating, and top 6 amenities across up to 3 stays.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🏠 Cost Estimation, Visits &amp; Governance</h3>
      <ul>
        <li><strong>Monthly Living Cost Estimator</strong> — Interactive breakdown on <code>property-details.html</code> to toggle laundry/utilities (<code>+₹750</code>) and optional 1-month refundable security deposit.</li>
        <li><strong>Room Inspection Scheduler</strong> — Validated 10-digit mobile &amp; visit-date booking form persisted via <code>bookVisit()</code> and viewable under the student's profile.</li>
        <li><strong>Live-Preview PG Submission</strong> — Hosts watch a live listing card update in real time as they complete <code>add-property.html</code>; submissions enter <code>pending</code> moderation.</li>
        <li><strong>Admin Governance Console (<code>admin/</code>)</strong> — Sidebar workspace with 4 KPI cards, SVG City Rent Chart, <strong>Listing Moderation Donut Chart</strong>, pending queue, and user management.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧭 From Search to Move-In

<div align="center">
<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-1-explore.jpg" alt="Step 01 Filter Transparently" width="100%" />
      <br /><br />
      <strong>Step 01 · Filter Transparently</strong>
      <br />
      <sub>Narrow stays by city, maximum monthly rent ceiling, residency category, and must-have amenities.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-2-compare.jpg" alt="Step 02 Compare and Shortlist" width="100%" />
      <br /><br />
      <strong>Step 02 · Compare &amp; Shortlist</strong>
      <br />
      <sub>Inspect multi-angle bedroom, dining, and lounge photos, then compare up to three stays side-by-side.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-3-choose.jpg" alt="Step 03 Book Visit With Confidence" width="100%" />
      <br /><br />
      <strong>Step 03 · Book Visit With Confidence</strong>
      <br />
      <sub>Calculate total monthly cost and schedule a zero-brokerage room inspection directly with the host.</sub>
    </td>
  </tr>
</table>
</div>

---

## 🏙️ Explore University Cities

StayNest organizes verified student accommodations across **6 Indian education corridors**, rendered via an interactive City Bento Grid with live stay counts:

<div align="center">
<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/lucknow.jpg" alt="Lucknow" width="100%" />
      <br /><strong>Lucknow</strong><br />
      <sub>Gomti Nagar · Hazratganj · Aliganj</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/delhi.jpg" alt="Delhi" width="100%" />
      <br /><strong>Delhi</strong><br />
      <sub>North Campus · South Campus · DU</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/noida.jpg" alt="Noida" width="100%" />
      <br /><strong>Noida</strong><br />
      <sub>Sector 62 · Knowledge Park · Sector 18</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/bangalore.jpg" alt="Bangalore" width="100%" />
      <br /><strong>Bangalore</strong><br />
      <sub>Koramangala · HSR Layout · E-City</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/pune.jpg" alt="Pune" width="100%" />
      <br /><strong>Pune</strong><br />
      <sub>Kothrud · Viman Nagar · Symbiosis</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/hyderabad.jpg" alt="Hyderabad" width="100%" />
      <br /><strong>Hyderabad</strong><br />
      <sub>Gachibowli · Madhapur · HITEC City</sub>
    </td>
  </tr>
</table>
</div>

---

## 🛏️ Amenities & Transparency Standards

| Category | Platform Standards |
| :--- | :--- |
| **10 Amenity Tags** | High-Speed Wi-Fi · 3-Time Meals · Laundry Service · Air Conditioning · 24/7 CCTV Security · Power Backup · Daily Housekeeping · Two-Wheeler Parking · Geyser / Hot Water · Study Desk &amp; Chair |
| **Residency Policies** | `Female` (Girls PG) · `Male` (Boys PG) · `Unisex` (Co-Living) |
| **Transparency Rules** | 0% brokerage fee · Refundable 1-month security deposit · 3-month lock-in · Quiet study hours after 10:30 PM |

---

## 🎨 Design System

StayNest features a **Warm Editorial Daylight + Pine Teal & Terracotta** design language with AA contrast-verified status tokens and an instant `[data-theme="dark"]` mode:

| Token | Daylight Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF8F5` | `#0D1615` | Primary page canvas |
| `--bg-surface` | `#FFFFFF` | `#142220` | Elevated cards, modals &amp; sidebars |
| `--bg-muted` | `#F1EDE5` | `#1A2B28` | Alternating workflow sections |
| `--brand-teal` | `#0F766E` | `#14B8A6` | Primary actions, focus rings &amp; chart bars |
| `--accent-coral` | `#C2410C` | `#F97316` | Secondary CTAs, Girls PG tags &amp; chart series |
| `--ink-primary` | `#132220` | `#F4F7F6` | High-contrast headings &amp; copy |
| **Typography** | `Outfit` · `Plus Jakarta Sans` · `JetBrains Mono` | Display titles · body UI · tabular `₹` rent figures |
| **Icon Engine** | `StayNestIcons` (`js/app.js`) | 30+ inline vector SVG paths (zero external font CSS) |

---

## 🗺️ Pages & Routes

### Student & Public Portal

| Route | Highlights |
| :--- | :--- |
| [`index.html`](index.html) | Hero quick-search, featured stays, **Generative SVG City Rent Chart**, City Bento Grid, 3-step guide &amp; student voices |
| [`properties.html`](properties.html) | Sticky filter sidebar, `₹` budget range slider, amenity filter, Grid/Table view toggle &amp; compare buttons |
| [`property-details.html`](property-details.html) | Multi-angle photo gallery, amenities, house policies, **Monthly Cost Estimator**, shortlist &amp; **Room Inspection Scheduler** |
| [`add-property.html`](add-property.html) | Host submission form paired with a **Live Listing Preview Card** |
| [`my-properties.html`](my-properties.html) | Host submissions list with `Pending` / `Approved` / `Rejected` status badges |
| [`interested.html`](interested.html) | Personal shortlisted accommodations workspace |
| [`profile.html`](profile.html) | Student profile summary &amp; scheduled room inspection inquiries |
| [`login.html`](login.html) &amp; [`signup.html`](signup.html) | Authentication &amp; new student registration |
| [`404.html`](404.html) | Custom fallback error page |

### Role-Protected Admin Console (`admin/`)

| Route | Highlights |
| :--- | :--- |
| [`admin/index.html`](admin/index.html) | KPI cards, City Rent SVG Bar Chart, **Listing Moderation Donut Chart**, and Pending Verification Queue |
| [`admin/properties.html`](admin/properties.html) | Full accommodations directory &amp; moderation status actions |
| [`admin/users.html`](admin/users.html) | Registered users directory with listing/shortlist counts &amp; cascade delete safeguards |

---

## 🧠 Architecture & Persistence

StayNest operates on a **tri-tier client-side storage engine** (`js/store.js`) ensuring uninterrupted functionality across both local HTTP servers and direct `file://` opens:

```mermaid
flowchart TD
    Seed["js/data.js<br/>KOMAL_SEED_DATA"] -->|Versioned Init 2026_komal_v1| Store["js/store.js<br/>StayNestStore"]
    Store <--> LS[("Tier 1: localStorage<br/>komal_staynest_*")]
    Store <--> SS[("Tier 2: sessionStorage")]
    Store <--> WN[("Tier 3: window.name +<br/>In-Memory Cache")]
    Store --> UI["js/app.js<br/>StayNestUI + StayNestIcons"]
    UI --> Views["Public Portal · Compare Modal ·<br/>SVG Charts · Admin Console"]
```

**Browser Storage Namespaces:**
- `komal_staynest_db_v1` — Users, amenities, properties, shortlists &amp; scheduled visit inquiries
- `komal_staynest_session_v1` — Active authenticated session
- `komal_staynest_compare_v1` — Up to 3 selected property IDs for side-by-side comparison
- `komal_staynest_theme_v1` — Persisted `light` / `dark` theme preference

---

## ⚡ Quick Start

Zero package installs, zero bundlers, zero backend servers required.

### Option 1 — Open Directly
Open [`index.html`](index.html) directly in **Google Chrome** or **Microsoft Edge**.

### Option 2 — Serve Locally (Recommended)

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```

Visit **`http://localhost:8080`** in your browser.

> **Creating Accounts & Resetting State:** Register a new student account via [`signup.html`](signup.html). To reset all data back to the initial seeded catalog, clear `localStorage` for the site in Browser DevTools and refresh.

---

## 📁 Project Structure

```text
komal-website/
├── admin/
│   ├── index.html              # Admin overview, SVG charts & pending verification queue
│   ├── properties.html         # Full listings moderation manager
│   └── users.html              # User accounts directory
├── css/
│   └── style.css               # Custom CSS3 design system (daylight + dark theme tokens)
├── images/
│   ├── cities/                 # City bento photography (6 university hubs)
│   ├── hero/                   # Editorial student room hero photo
│   ├── logo/                   # StayNest SVG & PNG brand logos
│   ├── properties/             # 16 property photo galleries (main, bedroom, lounge, dining)
│   ├── steps/                  # 3-step student workflow photos
│   └── users/                  # Student testimonial avatars
├── js/
│   ├── data.js                 # Seeded catalog (17 properties, 10 amenities, 6 cities & inquiry)
│   ├── store.js                # Tri-tier client-side state, auth, compare & visit booking engine
│   └── app.js                  # Inline SVG icon library, shared shell, compare modal & SVG charts
├── index.html                  # Landing page + live rent analytics
├── properties.html             # Filterable Grid/Table PG directory
├── property-details.html       # Room gallery, cost estimator & visit scheduler
├── add-property.html           # Host submission form with live card preview
├── my-properties.html          # Submitted properties status tracker
├── interested.html             # Shortlisted stays
├── profile.html                # Student profile & booked inspections
├── login.html                  # Sign in page
├── signup.html                 # Student registration page
└── 404.html                    # Custom 404 page
```

---

<div align="center">

**StayNest Campus Living** — Developed by **Komal Sharma**  
BCA Summer Training Project · Session 2026–27 · City College of Management, Lucknow (University of Lucknow Curriculum)  
*Supervisor: Mr. Danish Khan*

</div>
