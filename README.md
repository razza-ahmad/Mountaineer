# Mountaineer Ventures

Project repository for **Mountaineer Ventures — Architectural Farmhouse Living & Nature Experience Parks**.

## Folder Structure

```text
Mountaineer/
├── README.md
├── website/                          # All active website files (self-contained, offline-ready)
│   ├── index.html                    # Main architectural single-page site (monochrome theme)
│   ├── styles.css                    # Stylesheet for index.html
│   ├── script.js                     # Interactive blueprint, typology, filter, sequence & brief logic
│   ├── assets/                       # Active logos (2 SVGs) & curated images (12 JPEGs)
│   │   ├── logo-mark.svg
│   │   ├── logo-emblem.svg
│   │   ├── hero-mountain-farmhouse.jpg
│   │   ├── philosophy-landscape.jpg
│   │   ├── who-architecture.jpg
│   │   ├── farmhouse-pavilion.jpg
│   │   ├── farmhouse-courtyard.jpg
│   │   ├── farmhouse-ridge.jpg
│   │   ├── zone-adventure.jpg
│   │   ├── zone-nature.jpg
│   │   ├── zone-family.jpg
│   │   ├── zone-wellness.jpg
│   │   ├── zone-water.jpg
│   │   ├── zone-community.jpg
│   │   └── site/                     # On-site drone videos & aerial survey photos
│   │       ├── site-aerial-video-1.mp4
│   │       ├── site-aerial-video-2.mp4
│   │       ├── site-lake-panorama.jpeg
│   │       ├── site-ridge-plateau.jpeg
│   │       ├── site-valley-terrain.jpeg
│   │       └── site-escarpment-peaks.jpeg
│   └── multipage/                    # Standalone multi-page website version
│       ├── index.html
│       ├── about.html
│       ├── farmhouses.html
│       ├── experience-park.html
│       ├── process.html
│       ├── contact.html
│       └── assets/
│           ├── styles.css
│           ├── site-data.js
│           └── app.js
├── backup/                           # Backup HTML copies (kept untouched)
│   ├── index.html
│   └── mountaineer-ventures.html
├── docs/
│   └── Mountaineer_Ventures_Company_Profile.pdf
└── archive/
    ├── copy-assets.ps1               # Legacy one-off asset copy script
    └── raw-images/                   # Original uncurated source images (images.jpg .. images (12).jpg)
```

## Notes

- Open `website/index.html` or `website/multipage/index.html` directly in a browser — no build step required.
- All active images and SVG logos live inside `website/assets/` so relative paths stay intact and the site works offline.
- Original uncurated images and legacy scripts are preserved under `archive/`.
