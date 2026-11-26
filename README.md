# Suryamuralidhar Portfolio — V2.7

V2.7 updates: icon-only contact links, six individual certification cards, project-first render gallery with a Back button, eleven selectable themes, and central `js/config.js` settings for images, sizing, effects, social links, certifications, render projects and flipbook settings.

Edit `js/config.js` to update common content and visual settings. Image paths are relative to the website root. The flipbook expects `flipbook/assets/Portfolio.pdf`; this file is intentionally not included in this ZIP and must be added separately by the owner.


## V2.8 updates
- Added five additional playful themes: Bubblegum Blast, Electric Playground, Watermelon Disco, Tropical Punch and Cosmic Confetti.
- Hobby cards now use the same theme-colour hover fill as Skills & Tools.
- Certification cards are displayed as a single vertical list, with larger provider logos. Supplied COA, Government of India and Coursera logos are used; the LinkedIn logo is used for both LinkedIn credentials. Udemy remains a typographic fallback because no Udemy logo asset was supplied.
- Contact icons use the supplied phone, Gmail, Instagram and LinkedIn image assets, cropped to their visible artwork.
- Flipbook navigation has a persistent Back to Home link; the SM mark also returns to the landing section.
- DearFlip uses its built-in on-demand PDF page loading. This avoids downloading the entire large PDF before the first page appears. To reduce blank-page delays on self-hosted sites, configure the server to preserve PDF byte-range requests and disable gzip/Brotli compression for PDF files. Example Apache rule:

```apache
<IfModule mod_headers.c>
  <FilesMatch \"\.pdf$\">
    Header unset Content-Encoding
    Header set Accept-Ranges bytes
  </FilesMatch>
</IfModule>
```

The PDF itself is intentionally not included in this archive. Add it at `flipbook/assets/Portfolio.pdf`. The flipbook cannot be fully tested until that PDF is present and served with byte-range support.


## V2.9 — Winding Road Journey
- Replaced the conventional vertical timeline with a minimal winding-road map inspired by the supplied reference. The road starts at the bottom (2019) and travels upward to Hectare / Present. Scroll progress animates the red location marker and reveals five chronological milestones.
- Journey milestones: 2019 B.Arch begins; 2023 Architectural Intern at The Inside Out Studio, HSR Bangalore; 2024 B.Arch completed at Lovely Professional University; 2024–2025 Freelance Interior Designer; 2025–Present Hectare Engineering Consultants, Riyadh.
- Added the supplied Udemy logo.
- Added individual logo width/height controls under `imageDisplay.logos` in `js/config.js`, including all certification providers and contact icons.
- Kept logo artwork uncropped and sharp-cornered inside its surrounding logo holder; the Government of India emblem uses contain sizing to preserve the full emblem.
- Contact marks now sit inset inside larger rounded contact cards.
- Theme dropdown labels are numbered sequentially, and five additional colourful themes are available: Sherbet Arcade, Pop Art Party, Dragonfruit Splash, Lagoon Lemonade and Confetti Carnival.
- The map is a CSS/SVG recreation of the supplied road-map visual language, not a copied map image.

### Editing individual logo sizes
In `js/config.js`, adjust `imageDisplay.logos` values independently. Width and height are CSS dimensions such as `"72px"`.

## V3.2 Journey map additions
- The V3.1 pinned-scroll and milestone logic is preserved.
- Added a light concrete sidewalk around the existing road, plus small architectural building illustrations alongside it.
- Replaced the moving red dot with a circular crop of the existing standing portrait (`assets/images/journey-avatar.png`).
- Added a brief confetti burst near the portrait when a new milestone becomes active.
- Adjust the avatar image path, avatar size, and confetti settings in `js/config.js` under `journey`.
- No `Portfolio.pdf` is included; add it manually as before.

## V3.3 — Landscaped Architectural Journey
- Expanded the pedestrian sidewalks and added a planted green verge beyond the pavement.
- Added gently animated grass details and small walking pedestrians along the roadside.
- Retained and refined the small architectural houses beside the route.
- Fixed the moving portrait clipping: the SVG clipping circle now follows the avatar at every scroll position. The avatar is regenerated from the supplied full-standing portrait so the face remains visible.
- Replaced the Coursera, Government of India and Udemy provider assets with the newly supplied originals. The Government of India logo now sits in a square provider tile; the Coursera tile has rounded corners.
- Increased journey scroll distance slightly for slower marker travel while retaining the pinned section implementation.
- No `Portfolio.pdf` is included. Add it manually at `flipbook/assets/Portfolio.pdf`.
