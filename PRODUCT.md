# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience is enterprise and institutional buyers: companies, universities, and agencies evaluating Albert Innovation to commission or pilot AI/edge-computing solutions in safety, precision agriculture, industrial quality control, and venue/infrastructure monitoring. Secondary readers (award bodies, potential partners) encounter the same evidence but the site is built to earn buyer trust, not just recognition.

## Product Purpose

Albert Innovation is an AI solutions company (not a single product) that designs and deploys practical, real-world AI systems — bridging research and production deployment rather than staying at prototype stage. The landing page exists to demonstrate a credible, proven track record that converts institutional interest into commissioned work or pilots.

## Positioning

Deep vertical specialization — safety (road/traffic compliance) and precision agriculture today, expanding into industrial quality control and smart venue/infrastructure monitoring — rather than generic horizontal AI consulting. The company's edge is choosing hard, specific real-world problems and shipping deployed systems for them (Edge AI, computer vision, segmentation), not offering broad off-the-shelf AI services a generalist vendor could replicate.

## Operating Context

- Pilot and delivery relationships with institutional partners: KMUTT and KMITL (university pilot testing of HelmetSense), Siam Forestry / SCGP (client deployment of NPK-Sense).
- Award and recognition pathway: HelmetSense submitted for the PM Health Awards 2025.
- Active R&D pipeline extending proven technology into new deployments: inline QC for chemical fertilizer production lines (conveyor-belt vision inspection, extending NPK-Sense), and a people-counting/entry-exit system planned for Impact Muang Thong Thani.
- Company founded 2024, based in Bangkok, Thailand.

## Capabilities and Constraints

- Two completed, deployed products showcased: HelmetSense (YOLO object detection on Nvidia Jetson Nano, OCR license-plate logging, no-cloud-dependency edge inference) and NPK-Sense (YOLO segmentation web app for N/P/K fertilizer nutrient analysis from a single photo, mobile camera capture).
- Site is a client-side React SPA (React Router) with a single member-profile route pattern (`/member/:memberId`); no backend/CMS observed.
- Undecided/open: exact scope and timeline of the two upcoming R&D initiatives (inline QC, smart entry-exit) beyond the current teaser descriptions.

## Brand Commitments

- Company name: Albert Innovation.
- Confirmed real leadership, names and roles are final: Thanawat Lertvilai (CEO), Sirawit Pratoomsuwan (COO), Kittipat Sudprasert (CTO).
- Product names HelmetSense and NPK-Sense (with their own project logos) are fixed brand assets, not placeholders.

## Evidence on Hand

- Real, named case studies: HelmetSense (pilot-tested at KMUTT and KMITL, submitted for PM Health Awards 2025) and NPK-Sense (delivered for Siam Forestry, a subsidiary of SCGP).
- Real product screenshots/logos in `src/assets/` (helmetsense.png, npksense.png, helmet_sense_logo.png, NPK-Sense_logo.png) and company logo (albert_inno_logo.jpg).
- Team names/roles are confirmed accurate and final (see Brand Commitments).
- Contact information in the footer is still placeholder and must not be treated as evidence: phone number is a literal `+66 (0) 2-XXX-XXXX` stand-in, and the email/address should be verified before ship. Future work must not fabricate replacements — flag for the user to supply real contact details.
- Social links (LinkedIn/GitHub/X in Footer) are non-functional placeholders (`href="#"`) — do not treat as confirmed live profiles.

## Product Principles

1. Lead with proof, not promise: every claim should trace back to a named, real deployment (KMUTT/KMITL, SCGP/Siam Forestry, PM Health Awards) rather than generic AI-vendor language.
2. Specialize visibly: keep the narrative anchored in the company's chosen verticals (safety, agriculture, and their adjacent expansions) instead of broadening into generic "AI for everything" positioning.
3. Treat the site as a trust-building instrument for institutional buyers: favor clarity, credibility, and evidence density over consumer-style persuasion tactics.
4. Preserve the research-to-deployment narrative arc (founding → HelmetSense → NPK-Sense → expanding portfolio) as the company's core story.

## Accessibility & Inclusion

No product-specific accessibility requirement has been established beyond standard web a11y practice (existing code uses semantic landmarks, aria-labels, and keyboard handling on interactive cards).
