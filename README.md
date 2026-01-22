# Strategic Architecture & Implementation Guide

## A) Homepage Information Architecture (IA)
1. **Header/Nav**: Sticky, backdrop-blur. Contains concise nav, Language Toggle (EN/BN), Theme Toggle.
2. **Hero (3D Slide-style)**: 3-phase carousel (Advisory, Legal, IT). 60/40 text-to-3D split. Auto-rotation with manual override.
3. **Credibility Strip**: Monochrome logos of partners/certifications to establish immediate trust.
4. **Capabilities**: The "Three Pillars" detailed breakdown.
5. **Team Section**: "Senior-led engagements". Focus on human expertise.
6. **Inquiry Form**: "Confidential Inquiry". High-friction enough to filter low-quality leads, low-friction enough for executives.
7. **Footer**: Institutional links, compliance, copyright.

## B) Conversion Strategy (Institutional)
*   **Primary CTA**: "Initiate Confidential Dialogue" or "Inquire".
*   **Why**: "Book a call" feels commoditized and desperate. "Confidential Dialogue" implies high stakes, discretion, and peer-to-peer respect.
*   **Tone Check**: No exclamation marks. No "Limited time offers". Passive voice is acceptable occasionally to sound objective (e.g., "Excellence is required," rather than "We require excellence").

## C) Design System Tokens (Tailwind Mapping)
*   **Colors**:
    *   `primary`: Deep Violet (Tailwind: `indigo-900` light / `indigo-400` dark)
    *   `surface`: Slate (Tailwind: `slate-50` light / `slate-950` dark)
    *   `text-body`: Slate-600 / Slate-400
*   **Typography**:
    *   `font-sans`: Inter/Geist (System default stack)
    *   `h1`: `text-5xl font-light tracking-tight`
    *   `h2`: `text-3xl font-medium tracking-tight`
*   **Spacing**: Grid based on 4px rem units. Section padding `py-24` (6rem) for spaciousness.

## D) Data Model & Microservices Map
*   **Current State**: Monolith React SPA for frontend.
*   **Future Microservices Separation**:
    1.  **Lead Service**: Handles `POST /api/leads`. Database: `leads` (id, contact_info, inquiry_hash, status).
    2.  **Content Service**: Headless CMS delivery. Database: `insights`, `case_studies`.
    3.  **Identity Service**: Partner portal login. Database: `users`, `roles`.
