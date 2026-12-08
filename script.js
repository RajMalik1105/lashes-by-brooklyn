(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // =========================================================================
  // 1. Preloader & Mobile Booking Bar Gate
  // =========================================================================
  const preloader = document.getElementById('preloader');
  const mobileBar = document.getElementById('mobile-booking-bar');

  if (preloader) {
    const holdMs = prefersReducedMotion ? 150 : 1250;
    window.setTimeout(() => {
      preloader.classList.add('is-exiting');
      const removePreloader = () => {
        preloader.remove();
        if (mobileBar) {
          mobileBar.hidden = false;
        }
      };

      const anims = preloader.getAnimations ? preloader.getAnimations() : [];
      if (anims.length === 0 || prefersReducedMotion) {
        removePreloader();
      } else {
        preloader.addEventListener('transitionend', removePreloader, {
          once: true,
        });
        window.setTimeout(removePreloader, 760);
      }
    }, holdMs);
  } else if (mobileBar) {
    mobileBar.hidden = false;
  }

  // =========================================================================
  // 2. Scroll-Aware Auto-Hiding Navbar
  // =========================================================================
  const header = document.getElementById('site-header');
  let lastScrollY = window.scrollY;

  const updateNavbar = () => {
    if (!header) return;
    const current = window.scrollY;

    header.classList.toggle('is-scrolled', current > 60);

    if (current <= 60) {
      header.classList.remove('is-hidden');
    } else if (current > lastScrollY) {
      header.classList.add('is-hidden');
    } else if (lastScrollY - current > 25) {
      header.classList.remove('is-hidden');
    }

    lastScrollY = current;
  };

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  // =========================================================================
  // 3. Meet the Artist (Expanding Sliding Card)
  // =========================================================================
  const artistCard = document.getElementById('artist-card');
  const aboutCue = document.getElementById('about-cue');
  const photoCueText = document.getElementById('artist-photo-cue-text');
  let artistLeaveTimer = null;

  const isMobileViewport = () => window.innerWidth < 768;

  const syncArtistCues = () => {
    const mobile = isMobileViewport();
    if (aboutCue) {
      aboutCue.textContent = mobile
        ? 'TAP PHOTO TO REVEAL'
        : 'HOVER OVER PHOTO TO REVEAL';
    }
    if (photoCueText) {
      photoCueText.textContent = mobile ? 'TAP TO REVEAL' : 'HOVER TO REVEAL';
    }
    if (artistCard && !mobile) {
      artistCard.dataset.expanded = 'false';
      artistCard.dataset.cursor = 'HOVER';
    }
  };

  syncArtistCues();
  window.addEventListener('resize', syncArtistCues, { passive: true });

  if (artistCard) {
    const setExpanded = (expanded) => {
      artistCard.dataset.expanded = expanded ? 'true' : 'false';
      artistCard.dataset.cursor = expanded ? 'ARTIST' : 'HOVER';
    };

    artistCard.addEventListener('mouseenter', () => {
      if (isMobileViewport()) return;
      if (artistLeaveTimer !== null) {
        window.clearTimeout(artistLeaveTimer);
      }
      setExpanded(true);
    });

    artistCard.addEventListener('mouseleave', () => {
      if (isMobileViewport()) return;
      artistLeaveTimer = window.setTimeout(() => {
        setExpanded(false);
      }, 110);
    });

    artistCard.addEventListener('click', () => {
      if (!isMobileViewport()) return;
      const next = artistCard.dataset.expanded !== 'true';
      setExpanded(next);
    });
  }

  // =========================================================================
  // 4. Services (Filterable Pop-Out Horizontal Stripes)
  // =========================================================================
  const SERVICES = [
    {
      id: 'volume-mega',
      category: 'sets',
      title: 'Volume & Mega Volume Set',
      description:
        'Three to ten ultra-fine fanned extensions per natural lash for maximum density and drama. (2–2.5 hr application)',
      price: '$180.00',
      duration: '2 HR 15 MIN',
    },
    {
      id: 'hybrid-set',
      category: 'sets',
      title: 'Hybrid Set',
      description:
        'A balanced blend of wispy wet-look spikes and plush volume fans for soft, dimensional texture. (2–2.25 hr application)',
      price: '$160.00',
      duration: '2 HR 15 MIN',
    },
    {
      id: 'wet-look-set',
      category: 'sets',
      title: 'Wet Look Set',
      description:
        'Two to six lightweight closed fans per natural lash for a sleek, glossy, mascara-inspired finish. (1.75–2.25 hr application)',
      price: '$150.00',
      duration: '2 HR 15 MIN',
    },
    {
      id: 'subtle-half-set',
      category: 'sets',
      title: 'Subtle Half Set',
      description:
        'Soft and flirty—crafted with 70% wet-look spikes and 30% light volume fans for an effortless everyday lift.',
      price: '$95.00',
      duration: '1 HR 20 MIN',
    },
    {
      id: 'lash-lift-tint',
      category: 'sets',
      title: 'Lash Lift + Tint',
      description:
        'Nourishing cream solutions that gently lift, curl, darken, and condition your natural lashes.',
      price: '$75.00',
      duration: '50 MIN',
    },
    {
      id: 'extension-removal',
      category: 'sets',
      title: 'Extension Removal',
      description:
        'Gentle, damage-free cream removal to safely dissolve adhesive and protect natural lash health.',
      price: '$30.00',
      duration: '25 MIN',
    },
    {
      id: 'volume-fill-90',
      category: 'fills',
      title: 'Volume & Mega Fill (90 Mins)',
      description:
        'Extended maintenance fill for Volume & Mega Volume sets. (+$5 after 5:00 PM & weekends)',
      price: '$105.00',
      duration: '1 HR 25 MIN',
    },
    {
      id: 'volume-fill-60',
      category: 'fills',
      title: 'Volume & Mega Fill (60 Mins)',
      description:
        'Standard maintenance fill for Volume & Mega Volume sets. (+$5 after 5:00 PM & weekends)',
      price: '$85.00',
      duration: '55 MIN',
    },
    {
      id: 'hybrid-fill-90',
      category: 'fills',
      title: 'Hybrid Fill (90 Mins)',
      description:
        'Extended maintenance fill for Hybrid sets. (+$5 after 5:00 PM & weekends)',
      price: '$95.00',
      duration: '1 HR 25 MIN',
    },
    {
      id: 'hybrid-fill-60',
      category: 'fills',
      title: 'Hybrid Fill (60 Mins)',
      description:
        'Standard maintenance fill for Hybrid sets. (+$5 after 5:00 PM & weekends)',
      price: '$75.00',
      duration: '55 MIN',
    },
    {
      id: 'wet-look-fill-90',
      category: 'fills',
      title: 'Wet Look Fill (90 Mins)',
      description:
        'Extended maintenance fill for Wet Look sets. (+$5 after 5:00 PM & weekends)',
      price: '$90.00',
      duration: '1 HR 25 MIN',
    },
    {
      id: 'wet-look-fill-60',
      category: 'fills',
      title: 'Wet Look Fill (60 Mins)',
      description:
        'Standard maintenance fill for Wet Look sets. (+$5 after 5:00 PM & weekends)',
      price: '$70.00',
      duration: '55 MIN',
    },
    {
      id: 'touch-up-fill',
      category: 'fills',
      title: 'Touch Up Fill',
      description:
        'A quick mini-fill ideal before a special event, vacation, or photoshoot—typically booked 3 to 8 days after your last appointment.',
      price: '$50.00',
      duration: '25 MIN',
    },
  ];

  const servicesList = document.getElementById('services-list');
  const tabsContainer = document.getElementById('service-tabs');
  const tabUnderline = document.getElementById('service-tab-underline');
  const tabButtons = tabsContainer
    ? Array.from(tabsContainer.querySelectorAll('.service-tab'))
    : [];

  let activeFilter = 'all';
  let hoveredServiceId = null;

  const updateTabUnderline = () => {
    if (!tabUnderline || !tabsContainer) return;
    const activeBtn = tabButtons.find((btn) =>
      btn.classList.contains('is-active')
    );
    if (!activeBtn) return;
    tabUnderline.style.width = `${activeBtn.offsetWidth}px`;
    tabUnderline.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  };

  const syncServiceRowStates = () => {
    if (!servicesList) return;
    const rows = servicesList.querySelectorAll('.service-row');
    rows.forEach((row) => {
      const id = row.dataset.serviceId;
      const isHovered = hoveredServiceId === id;
      const isDimmed = hoveredServiceId !== null && !isHovered;
      row.classList.toggle('is-active', isHovered);
      row.classList.toggle('is-dimmed', isDimmed);
    });
  };

  const renderServices = () => {
    if (!servicesList) return;
    servicesList.innerHTML = '';

    const visible =
      activeFilter === 'all'
        ? SERVICES
        : SERVICES.filter((s) => s.category === activeFilter);

    visible.forEach((service) => {
      const row = document.createElement('div');
      row.className = 'service-row';
      row.dataset.serviceId = service.id;

      const accent = document.createElement('span');
      accent.className = 'service-accent';
      accent.setAttribute('aria-hidden', 'true');

      const info = document.createElement('div');
      info.className = 'service-info';

      const title = document.createElement('h3');
      title.className = 'service-name';
      title.textContent = service.title;

      const desc = document.createElement('p');
      desc.className = 'service-desc';
      desc.textContent = service.description;

      info.append(title, desc);

      const meta = document.createElement('div');
      meta.className = 'service-meta';

      const price = document.createElement('span');
      price.className = 'service-price';
      price.textContent = service.price;

      const duration = document.createElement('span');
      duration.className = 'service-duration';
      duration.textContent = `• ${service.duration}`;

      meta.append(price, duration);
      row.append(accent, info, meta);

      row.addEventListener('mouseenter', () => {
        hoveredServiceId = service.id;
        syncServiceRowStates();
      });

      row.addEventListener('mouseleave', () => {
        hoveredServiceId = null;
        syncServiceRowStates();
      });

      row.addEventListener('click', () => {
        hoveredServiceId = hoveredServiceId === service.id ? null : service.id;
        syncServiceRowStates();
      });

      servicesList.appendChild(row);
    });
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      hoveredServiceId = null;
      tabButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateTabUnderline();
      renderServices();
    });
  });

  renderServices();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateTabUnderline);
  } else {
    updateTabUnderline();
  }
  window.addEventListener('resize', updateTabUnderline, { passive: true });

  // =========================================================================
  // 5. Lookbook (10-Card Horizontal-Cycling Stack Deck)
  // =========================================================================
  const DECK_LOOKS = [
    { id: '01', image: './assets/look-01.png', width: 1080, height: 1353 },
    { id: '02', image: './assets/look-02.png', width: 1080, height: 1347 },
    { id: '03', image: './assets/look-03.png', width: 1080, height: 1337 },
    { id: '04', image: './assets/look-04.png', width: 1080, height: 1336 },
    { id: '05', image: './assets/look-05.png', width: 1080, height: 1336 },
    { id: '06', image: './assets/look-06.png', width: 1080, height: 1333 },
    { id: '07', image: './assets/look-07.png', width: 1080, height: 1343 },
    { id: '08', image: './assets/look-08.png', width: 1080, height: 1338 },
    { id: '09', image: './assets/look-09.png', width: 1080, height: 1329 },
    { id: '10', image: './assets/look-10.png', width: 1080, height: 1336 },
  ];

  const stageEl = document.getElementById('lookbook-stage');
  const counterEl = document.getElementById('lookbook-counter');
  const indicesEl = document.getElementById('lookbook-indices');

  if (stageEl && counterEl && indicesEl) {
    const total = DECK_LOOKS.length;
    const offset = total - 1.5;

    let rawProgress = 0;
    let targetProgress = 0;
    let springProgress = 0;
    let springVel = 0;
    let isSpringAnimating = false;
    let isDragging = false;
    let dragPointerId = null;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragLastX = 0;
    let dragDeltaX = 0;
    let dragDeltaY = 0;
    let dragLastTime = 0;
    let dragVelocityX = 0;
    let movedDuringPointer = false;
    let wheelTimeout = null;
    let rafId = null;
    let activeIndex = 0;

    const cardEls = [];
    const indexBtnEls = [];

    const interpolatePiecewise = (val, inputStops, outputStops) => {
      if (val <= inputStops[0]) return outputStops[0];
      const lastIdx = inputStops.length - 1;
      if (val >= inputStops[lastIdx]) return outputStops[lastIdx];

      for (let i = 0; i < lastIdx; i++) {
        const a = inputStops[i];
        const b = inputStops[i + 1];
        if (val >= a && val <= b) {
          const t = (val - a) / (b - a);
          return outputStops[i] + (outputStops[i + 1] - outputStops[i]) * t;
        }
      }
      return outputStops[lastIdx];
    };

    const updateCounterAndIndices = () => {
      const normalized = ((Math.round(rawProgress) % total) + total) % total;
      if (normalized !== activeIndex || counterEl.textContent === '') {
        activeIndex = normalized;
        counterEl.textContent = `${String(activeIndex + 1).padStart(
          2,
          '0'
        )} / ${String(total).padStart(2, '0')}`;
        indexBtnEls.forEach((btn, idx) => {
          const current = idx === activeIndex;
          btn.classList.toggle('is-current', current);
          if (current) {
            btn.setAttribute('aria-current', 'step');
          } else {
            btn.removeAttribute('aria-current');
          }
        });
      }
    };

    const renderDeck = () => {
      const mobile = isMobileViewport();
      const swingRightX = mobile ? 130 : 215;
      const stepLeftX = mobile ? 10 : 16;

      const xStops = [-offset, -3, -2, -1, 0, 0.5, 1, 1.5];
      const xVals = [
        -stepLeftX * 3,
        -stepLeftX * 3,
        -stepLeftX * 2,
        -stepLeftX,
        0,
        swingRightX,
        stepLeftX,
        0,
      ];
      const yVals = [12, 12, 8, 4, -8, -20, 4, 12];
      const scaleVals = [0.86, 0.86, 0.91, 0.96, 1.02, 1.0, 0.95, 0.86];
      const rotVals = [-4.5, -4.5, -3, -1.5, 0, 5.5, 1.8, 0];
      const brightVals = [0.75, 0.75, 0.83, 0.91, 1, 0.98, 0.9, 0.75];

      cardEls.forEach((card, index) => {
        const raw = index - springProgress;
        const pos = ((((raw + offset) % total) + total) % total) - offset;

        const x = interpolatePiecewise(pos, xStops, xVals);
        const y = interpolatePiecewise(pos, xStops, yVals);
        const s = interpolatePiecewise(pos, xStops, scaleVals);
        const r = interpolatePiecewise(pos, xStops, rotVals);
        const b = interpolatePiecewise(pos, xStops, brightVals);

        let z = 2;
        if (pos > 1.15) z = 4;
        else if (pos > 0.25) z = 25;
        else if (pos > -0.35) z = 20;
        else if (pos > -1.35) z = 15;
        else if (pos > -2.35) z = 10;

        card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
          2
        )}px, 0) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}deg)`;
        card.style.zIndex = String(z);
        card.style.filter = `brightness(${b.toFixed(3)})`;
      });
    };

    const tick = () => {
      if (prefersReducedMotion) {
        rawProgress = targetProgress;
        springProgress = targetProgress;
        springVel = 0;
        isSpringAnimating = false;
        renderDeck();
        updateCounterAndIndices();
        rafId = null;
        return;
      }

      if (isSpringAnimating) {
        const diffRaw = targetProgress - rawProgress;
        rawProgress += diffRaw * 0.22;
        if (Math.abs(diffRaw) < 0.002) {
          rawProgress = targetProgress;
          isSpringAnimating = false;
        }
      }

      const force = (rawProgress - springProgress) * 0.22;
      springVel = (springVel + force) * 0.72;
      springProgress += springVel;

      renderDeck();
      updateCounterAndIndices();

      const settled =
        !isSpringAnimating &&
        Math.abs(rawProgress - springProgress) < 0.001 &&
        Math.abs(springVel) < 0.001;

      if (settled) {
        springProgress = rawProgress;
        springVel = 0;
        renderDeck();
        rafId = null;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const snapToStep = (step) => {
      targetProgress = step;
      isSpringAnimating = true;
      startLoop();
    };

    const goToIndex = (targetIdx) => {
      const current = Math.round(rawProgress);
      const currentMod = ((current % total) + total) % total;
      let diff = targetIdx - currentMod;
      if (diff < 0) diff += total;
      snapToStep(current + diff);
    };

    DECK_LOOKS.forEach((look, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'deck-card';
      card.dataset.cursor = 'TAP';
      card.setAttribute(
        'aria-label',
        `Lash Transformation ${look.id} — advance to next look`
      );

      const img = document.createElement('img');
      img.src = look.image;
      img.alt = `Lash Transformation ${look.id}`;
      img.width = look.width;
      img.height = look.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;

      card.appendChild(img);
      card.addEventListener('click', () => {
        if (movedDuringPointer) {
          movedDuringPointer = false;
          return;
        }
        snapToStep(Math.round(rawProgress) + 1);
      });

      stageEl.appendChild(card);
      cardEls.push(card);

      const idxBtn = document.createElement('button');
      idxBtn.type = 'button';
      idxBtn.className =
        idx === 0 ? 'lookbook-index-btn is-current' : 'lookbook-index-btn';
      idxBtn.textContent = look.id;
      if (idx === 0) idxBtn.setAttribute('aria-current', 'step');
      idxBtn.addEventListener('click', () => goToIndex(idx));

      indicesEl.appendChild(idxBtn);
      indexBtnEls.push(idxBtn);
    });

    stageEl.addEventListener(
      'wheel',
      (e) => {
        const absX = Math.abs(e.deltaX);
        const absY = Math.abs(e.deltaY);
        if (absX > absY && absX > 2) {
          e.preventDefault();
          isSpringAnimating = false;
          rawProgress += e.deltaX * 0.0032;
          targetProgress = rawProgress;
          startLoop();

          if (wheelTimeout !== null) {
            window.clearTimeout(wheelTimeout);
          }
          wheelTimeout = window.setTimeout(() => {
            snapToStep(Math.round(rawProgress));
          }, 140);
        }
      },
      { passive: false }
    );

    stageEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragLastX = e.clientX;
      dragDeltaX = 0;
      dragDeltaY = 0;
      dragLastTime = performance.now();
      dragVelocityX = 0;
      movedDuringPointer = false;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      const now = performance.now();
      const dt = Math.max(now - dragLastTime, 8);
      const dx = e.clientX - dragLastX;

      dragDeltaX = e.clientX - dragStartX;
      dragDeltaY = e.clientY - dragStartY;

      if (Math.abs(dragDeltaX) > 6) {
        movedDuringPointer = true;
      }

      if (Math.abs(dragDeltaX) > Math.abs(dragDeltaY)) {
        isSpringAnimating = false;
        rawProgress -= dx * 0.0045;
        targetProgress = rawProgress;
        dragVelocityX = (dx / dt) * 1000;
        startLoop();
      }

      dragLastX = e.clientX;
      dragLastTime = now;
    });

    const endDrag = (e) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      isDragging = false;
      dragPointerId = null;

      if (Math.abs(dragDeltaX) > Math.abs(dragDeltaY) && Math.abs(dragDeltaX) > 4) {
        if (dragVelocityX < -250) {
          snapToStep(Math.ceil(rawProgress));
        } else if (dragVelocityX > 250) {
          snapToStep(Math.floor(rawProgress));
        } else {
          snapToStep(Math.round(rawProgress));
        }
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', renderDeck, { passive: true });

    renderDeck();
    updateCounterAndIndices();
  }

  // =========================================================================
  // 6. Dynamic Footer Year
  // =========================================================================
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
