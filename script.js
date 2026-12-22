(() => {
  const header = document.getElementById('siteHeader');
  const progressRail = document.getElementById('progressRail');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  // Scroll progress rail and header state
  function updateScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 24);
    }
    if (progressRail) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (y / scrollable) * 100) : 0;
      progressRail.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // Mobile menu toggle
  function closeMobileMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // Hero blueprint view switcher
  const bpTabs = document.querySelectorAll('.bp-tab');
  const bpSvgs = document.querySelectorAll('.bp-svg');
  const blueprintLabel = document.getElementById('blueprintLabel');

  const bpLabels = {
    elevation: 'VIEW 01 // ELEVATION & RIDGE',
    plan: 'VIEW 02 // SITE PLAN & COURTYARD',
    contour: 'VIEW 03 // TOPOGRAPHIC CONTOURS'
  };

  bpTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;
      bpTabs.forEach((t) => {
        const isSelected = t === tab;
        t.classList.toggle('active', isSelected);
        t.setAttribute('aria-selected', String(isSelected));
      });
      bpSvgs.forEach((svg) => {
        svg.classList.toggle('active', svg.dataset.bp === view);
      });
      if (blueprintLabel && bpLabels[view]) {
        blueprintLabel.textContent = bpLabels[view];
      }
    });
  });

  // Farmhouse typology switcher
  const typoTabs = document.querySelectorAll('.typo-tab');
  const typoTag = document.getElementById('typoTag');
  const typoTitle = document.getElementById('typoTitle');
  const typoDesc = document.getElementById('typoDesc');
  const typoBullets = document.getElementById('typoBullets');
  const typoSvg = document.getElementById('typoSvg');
  const typoImage = document.getElementById('typoImage');
  const typoCaption = document.getElementById('typoCaption');

  const typologies = {
    pavilion: {
      tag: 'CONCEPT A1 // LINEAR INDOOR-OUTDOOR',
      title: 'The Glass Pavilion',
      desc: 'A single-level linear plan opening along the full length of a shaded timber deck, maximizing panoramic mountain views, cross-ventilation, and effortless outdoor entertaining.',
      image: 'assets/farmhouse-pavilion.jpg',
      alt: 'The Glass Pavilion — modern two-story glass and timber luxury farmhouse illuminated at dusk beside an infinity pool and lawn',
      caption: 'RENDER A1 // DUSK ELEVATION',
      bullets: [
        'Full-height glazing along primary landscape axis',
        'Deep cantilevered roof overhangs for passive cooling',
        'Dedicated private garden lawn and fire-pit terrace'
      ],
      svg: `
        <rect x="20" y="20" width="380" height="220" stroke="#2D2D2A" stroke-width="1" />
        <rect x="65" y="65" width="290" height="90" stroke="#FFFFFF" stroke-width="2" />
        <line x1="165" y1="65" x2="165" y2="155" stroke="#6E6E6A" stroke-width="1.2" />
        <line x1="265" y1="65" x2="265" y2="155" stroke="#6E6E6A" stroke-width="1.2" />
        <rect x="65" y="155" width="290" height="45" stroke="#8C8C87" stroke-width="1" stroke-dasharray="4 4" />
        <text x="80" y="114" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="11">GREAT ROOM</text>
        <text x="184" y="114" fill="#B3B3AD" font-family="IBM Plex Mono, monospace" font-size="11">KITCHEN</text>
        <text x="284" y="114" fill="#B3B3AD" font-family="IBM Plex Mono, monospace" font-size="11">SUITE</text>
        <text x="148" y="182" fill="#9E9E98" font-family="IBM Plex Mono, monospace" font-size="10">COVERED VERANDA &amp; LAWN</text>
      `
    },
    courtyard: {
      tag: 'CONCEPT A2 // SHELTERED L-WING PLAN',
      title: 'The Courtyard Estate',
      desc: 'Two perpendicular residential wings framing an internal sheltered courtyard—ideal for multi-generational family weekends, private celebrations, and calm morning light.',
      image: 'assets/farmhouse-courtyard.jpg',
      alt: 'The Courtyard Estate — twilight architectural courtyard with dark slatted pergola, glowing water channel, fire pit, and lounge seating',
      caption: 'RENDER A2 // TWILIGHT COURTYARD',
      bullets: [
        'Protected central court for year-round outdoor dining',
        'Separated social wing and quiet sleeping quarters',
        'Integrated stone planters and shaded pergola walk'
      ],
      svg: `
        <rect x="20" y="20" width="380" height="220" stroke="#2D2D2A" stroke-width="1" />
        <rect x="85" y="52" width="245" height="68" stroke="#FFFFFF" stroke-width="2" />
        <rect x="235" y="120" width="95" height="95" stroke="#FFFFFF" stroke-width="2" />
        <rect x="85" y="120" width="150" height="95" stroke="#8C8C87" stroke-width="1" stroke-dasharray="4 4" />
        <circle cx="160" cy="168" r="22" stroke="#FFFFFF" stroke-width="1" />
        <text x="115" y="90" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="11">LIVING &amp; DINING WING</text>
        <text x="255" y="172" fill="#B3B3AD" font-family="IBM Plex Mono, monospace" font-size="10">BEDROOMS</text>
        <text x="118" y="206" fill="#9E9E98" font-family="IBM Plex Mono, monospace" font-size="10">PRIVATE COURTYARD</text>
      `
    },
    ridge: {
      tag: 'CONCEPT A3 // STEPPED TOPOGRAPHIC PLAN',
      title: 'The Ridge Sanctuary',
      desc: 'Stepped volumes anchored along natural slope contours—preserving hillside ecology while offering elevated horizon decks and quiet studio spaces.',
      image: 'assets/farmhouse-ridge.jpg',
      alt: 'The Ridge Sanctuary — modern glass-walled timber farmhouse surrounded by tall pine trees and forest light',
      caption: 'RENDER A3 // SLOPE & HORIZON DECK',
      bullets: [
        'Split-level massing adapted to natural ground slope',
        'Cantilevered viewing terrace overlooking valley ridges',
        'Flexible lower studio for wellness or remote work'
      ],
      svg: `
        <rect x="20" y="20" width="380" height="220" stroke="#2D2D2A" stroke-width="1" />
        <path d="M20 185C120 160 270 155 400 110" stroke="#52524E" stroke-width="1" stroke-dasharray="5 4" />
        <path d="M20 215C130 190 280 185 400 140" stroke="#52524E" stroke-width="1" stroke-dasharray="5 4" />
        <rect x="80" y="90" width="160" height="65" stroke="#FFFFFF" stroke-width="2" />
        <rect x="190" y="55" width="155" height="55" fill="#0D0D0E" stroke="#FFFFFF" stroke-width="2" />
        <line x1="65" y1="155" x2="260" y2="155" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="96" y="128" fill="#B3B3AD" font-family="IBM Plex Mono, monospace" font-size="10">LOWER STUDIO</text>
        <text x="212" y="87" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="10">HORIZON PAVILION</text>
        <text x="90" y="175" fill="#9E9E98" font-family="IBM Plex Mono, monospace" font-size="10">CANTILEVERED DECK</text>
      `
    }
  };

  typoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.typo;
      const data = typologies[key];
      if (!data) return;

      typoTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (typoTag) typoTag.textContent = data.tag;
      if (typoTitle) typoTitle.textContent = data.title;
      if (typoDesc) typoDesc.textContent = data.desc;
      if (typoSvg) typoSvg.innerHTML = data.svg;
      if (typoImage && data.image) {
        typoImage.src = data.image;
        typoImage.alt = data.alt || data.title;
      }
      if (typoCaption && data.caption) {
        typoCaption.textContent = data.caption;
      }
      if (typoBullets) {
        typoBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
      }
    });
  });

  // Experience Park zone filtering
  const filterChips = document.querySelectorAll('.filter-chip');
  const zoneTiles = document.querySelectorAll('.zone-tile');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;

      filterChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-selected', String(active));
      });

      zoneTiles.forEach((tile) => {
        const cats = (tile.dataset.category || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        tile.classList.toggle('is-dimmed', !match);
      });
    });
  });

  // Day in the Park sequence switcher
  const seqBtns = document.querySelectorAll('.seq-btn');
  const seqMeta = document.getElementById('seqMeta');
  const seqHeading = document.getElementById('seqHeading');
  const seqBody = document.getElementById('seqBody');
  const seqImage = document.getElementById('seqImage');

  const stages = [
    {
      meta: 'STAGE 01 // MORNING ARRIVAL',
      heading: 'A calm threshold into the landscape.',
      body: 'Shaded arrival pavilions, clear wayfinding, and fresh mountain air set an effortless tone before stepping onto the trails.',
      image: 'assets/philosophy-landscape.jpg',
      alt: 'Morning arrival stone path leading to a misty mountain pavilion'
    },
    {
      meta: 'STAGE 02 // TRAIL DISCOVERY',
      heading: 'Follow curiosity along guided terrain.',
      body: 'Choose ecological walks, birdwatching hides, and botanical loops calibrated for slow observation and discovery.',
      image: 'assets/zone-nature.jpg',
      alt: 'Timber boardwalk bridge leading into a lush green forest canopy'
    },
    {
      meta: 'STAGE 03 // ACTIVE PLAY',
      heading: 'Shared challenge in open air.',
      body: 'Engage in rope courses, climbing elements, family lawn games, and splash zones built into the site topography.',
      image: 'assets/zone-adventure.jpg',
      alt: 'Wooden and steel cable suspension bridge spanning deep through a misty evergreen forest'
    },
    {
      meta: 'STAGE 04 // QUIET PAUSE',
      heading: 'Slow down under canopy and sky.',
      body: 'Rest in timber wellness decks, forest-bathing clearings, and shaded picnic groves overlooking sunset ridges.',
      image: 'assets/zone-wellness.jpg',
      alt: 'Peaceful shaded outdoor lounge and seating area beneath sunlit tree canopies overlooking a quiet lawn'
    },
    {
      meta: 'STAGE 05 // LASTING MEMORY',
      heading: 'Carry the stillness home.',
      body: 'Leave with unhurried memories shared across family, friends, and teams—and a destination built to revisit across seasons.',
      image: 'assets/zone-community.jpg',
      alt: 'Evening community gathering beneath warm string lights and a timber pergola'
    }
  ];

  seqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.stage);
      const stage = stages[index];
      if (!stage) return;

      seqBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (seqMeta) seqMeta.textContent = stage.meta;
      if (seqHeading) seqHeading.textContent = stage.heading;
      if (seqBody) seqBody.textContent = stage.body;
      if (seqImage && stage.image) {
        seqImage.src = stage.image;
        seqImage.alt = stage.alt || stage.heading;
      }
    });
  });

  // Project Brief Builder
  const segOptions = document.querySelectorAll('.seg-option');
  const interestInput = document.getElementById('interestInput');
  const briefForm = document.getElementById('briefForm');
  const briefOutput = document.getElementById('briefOutput');
  const briefText = document.getElementById('briefText');
  const copyBriefBtn = document.getElementById('copyBriefBtn');

  segOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      segOptions.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (interestInput) interestInput.value = btn.dataset.value || 'Luxury Farmhouse';
    });
  });

  if (briefForm && briefOutput && briefText) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('nameInput')?.value || '').trim() || 'Prospective Client';
      const region = (document.getElementById('regionInput')?.value || '').trim() || 'To be finalized';
      const notes = (document.getElementById('notesInput')?.value || '').trim() || 'Exploring architectural farmhouse or experience park concepts.';
      const interest = interestInput?.value || 'Luxury Farmhouse';

      const summary = [
        'MOUNTAINEER VENTURES — PROJECT BRIEF',
        '-------------------------------------',
        `CLIENT       : ${name}`,
        `VERTICAL     : ${interest}`,
        `TERRAIN      : ${region}`,
        `VISION NOTES : ${notes}`,
        'STATUS       : READY FOR CONSULTATION'
      ].join('\n');

      briefText.textContent = summary;
      briefOutput.hidden = false;
      briefOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (copyBriefBtn && briefText) {
    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(briefText.textContent || '');
        copyBriefBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBriefBtn.textContent = 'Copy Text';
        }, 1800);
      } catch {
        copyBriefBtn.textContent = 'Select & Copy';
      }
    });
  }

  // On-site aerial photo lightbox
  const lightbox = document.getElementById('siteLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');
  const lightboxClose = document.getElementById('lightboxClose');
  const aerialCards = document.querySelectorAll('.aerial-card');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) {
      lightboxImg.src = '';
      lightboxImg.alt = '';
    }
    document.body.style.overflow = '';
  }

  if (lightbox && lightboxImg && aerialCards.length) {
    aerialCards.forEach((card) => {
      card.addEventListener('click', () => {
        lightboxImg.src = card.dataset.lightboxSrc || '';
        lightboxImg.alt = card.dataset.lightboxAlt || '';
        if (lightboxCap) lightboxCap.textContent = card.dataset.lightboxCap || '';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  // Hero background slider (drone video <-> farmhouse photo)
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSlides.length > 1) {
    if (prefersReducedMotion) {
      heroSlides.forEach((slide, i) => {
        const video = slide.querySelector('video');
        if (video) video.pause();
        slide.classList.toggle('is-active', i === 0);
      });
    } else {
      let currentSlide = 0;

      function scheduleNextSlide() {
        const active = heroSlides[currentSlide];
        const delay = Number(active.dataset.duration) || 8000;

        window.setTimeout(() => {
          const prevVideo = active.querySelector('video');
          active.classList.remove('is-active');
          if (prevVideo) prevVideo.pause();

          currentSlide = (currentSlide + 1) % heroSlides.length;
          const next = heroSlides[currentSlide];
          next.classList.add('is-active');

          const nextVideo = next.querySelector('video');
          if (nextVideo) {
            nextVideo.currentTime = 0;
            nextVideo.play().catch(() => {});
          }

          scheduleNextSlide();
        }, delay);
      }

      scheduleNextSlide();
    }
  }
})();
