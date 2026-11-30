(() => {
  'use strict';

  const root = document.documentElement;
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeKey = 'evera-theme';
  const directionKey = 'evera-direction';

  function readPreference(key, allowedValues) {
    try {
      const value = localStorage.getItem(key);
      return allowedValues.includes(value) ? value : null;
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Keep the current page usable when storage is unavailable.
    }
  }

  let themePreference = readPreference(themeKey, ['light', 'dark']);
  let directionPreference = readPreference(directionKey, ['ltr', 'rtl']);

  function applyPreferences() {
    root.dataset.theme = themePreference ?? (systemDark.matches ? 'dark' : 'light');
    root.dir = directionPreference ?? 'ltr';
  }

  // This file loads before the stylesheets so the first paint uses the saved settings.
  applyPreferences();

  function initializePreferenceControls() {
    const themeControls = [...document.querySelectorAll('[data-theme-toggle]')];
    const directionControls = [...document.querySelectorAll('[data-direction-toggle]')];

    function updateControls() {
      applyPreferences();
      const themeLabel = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      const directionLabel = root.dir === 'rtl'
        ? 'Switch to left-to-right layout'
        : 'Switch to right-to-left layout';

      for (const button of themeControls) {
        button.setAttribute('aria-label', themeLabel);
        button.title = themeLabel;
      }

      for (const button of directionControls) {
        button.setAttribute('aria-label', directionLabel);
        button.title = directionLabel;
      }
    }

    for (const button of themeControls) {
      button.addEventListener('click', () => {
        themePreference = root.dataset.theme === 'dark' ? 'light' : 'dark';
        savePreference(themeKey, themePreference);
        updateControls();
      });
    }

    for (const button of directionControls) {
      button.addEventListener('click', () => {
        directionPreference = root.dir === 'rtl' ? 'ltr' : 'rtl';
        savePreference(directionKey, directionPreference);
        updateControls();
      });
    }

    systemDark.addEventListener('change', updateControls);
    window.addEventListener('storage', (event) => {
      if (event.key === themeKey || event.key === null) {
        themePreference = readPreference(themeKey, ['light', 'dark']);
      }
      if (event.key === directionKey || event.key === null) {
        directionPreference = readPreference(directionKey, ['ltr', 'rtl']);
      }
      if ([themeKey, directionKey, null].includes(event.key)) {
        updateControls();
      }
    });

    updateControls();
  }

  function initializeRecoveryBack(link) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      // Only use history when the preceding entry and referrer agree on a page within this site.
      const navigation = window.navigation;
      const previous = navigation?.entries().find(({ index }) => index === navigation.currentEntry?.index - 1);
      if (!previous?.url || !document.referrer) return;

      const prior = new URL(previous.url);
      const referrer = new URL(document.referrer);
      const site = new URL('../', document.baseURI);
      if (prior.origin !== site.origin || !prior.pathname.startsWith(site.pathname) ||
          prior.origin !== referrer.origin || prior.pathname !== referrer.pathname || prior.search !== referrer.search ||
          prior.pathname === window.location.pathname || prior.pathname === new URL('404.html', document.baseURI).pathname) return;

      event.preventDefault();
      window.history.back();
    });
  }

  const launchFeatures = new Map([
    ['invitation-designer', 'Online Wedding Invitations'],
    ['advanced-seating-planner', 'Advanced Seating Planner'],
    ['virtual-venue-tours', 'Virtual Venue Tours'],
    ['live-wedding-streaming', 'Live Wedding Streaming'],
  ]);

  function launchTimestamp(value) {
    const dateTime = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:Z|[+-]\d{2}:[0-5]\d)$/.exec(value.trim());
    if (!dateTime) return NaN;

    const calendarDate = new Date(dateTime[1] + 'T00:00:00Z');
    if (!Number.isFinite(calendarDate.getTime()) || !calendarDate.toISOString().startsWith(dateTime[1] + 'T')) return NaN;
    return Date.parse(dateTime[0]);
  }

  function initializeLaunch(panel) {
    const feature = panel.querySelector('[data-launch-feature]');
    const featureName = launchFeatures.get(new URLSearchParams(window.location.search).get('feature'));
    if (feature && featureName) {
      feature.textContent = featureName;
      feature.hidden = false;
    }

    const launchAt = launchTimestamp(panel.dataset.launchAt);
    const countdown = panel.querySelector('[data-launch-countdown]');
    const status = panel.querySelector('[data-launch-status]');
    const units = countdown?.querySelectorAll('[data-countdown-unit]');
    if (!Number.isFinite(launchAt) || !status || units?.length !== 4) return;

    let interval = null;
    let finished = false;

    function stop() {
      if (interval === null) return;
      window.clearInterval(interval);
      interval = null;
    }

    function update() {
      const remaining = Math.max(0, Math.ceil((launchAt - Date.now()) / 1000));
      if (remaining === 0) {
        stop();
        finished = true;
        countdown.hidden = true;
        status.textContent = 'Our Next Chapter Is Here.';
        return;
      }

      const values = [
        Math.floor(remaining / 86400),
        Math.floor(remaining / 3600) % 24,
        Math.floor(remaining / 60) % 60,
        remaining % 60,
      ];
      units.forEach((unit, index) => {
        const value = String(values[index]).padStart(2, '0');
        if (unit.textContent !== value) unit.textContent = value;
      });
      if (countdown.hidden) {
        status.textContent = '';
        countdown.hidden = false;
      }
    }

    function resume() {
      if (interval !== null || finished) return;
      update();
      if (!finished && !document.hidden) interval = window.setInterval(update, 1000);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else resume();
    });
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', resume);
    resume();
  }

  function setCurrentNavigation(nav) {
    const currentPath = window.location.pathname.replace(/\/$/, '/index.html');

    for (const link of nav.querySelectorAll('a[href]')) {
      if (link.pathname !== currentPath) continue;

      link.setAttribute('aria-current', 'page');
      const parentTrigger = link.closest('.site-dropdown')?.previousElementSibling;
      parentTrigger?.classList.add('is-current');
    }
  }

  function setScrollLock(locked) {
    const hasScrollbar = window.innerWidth > root.clientWidth;
    root.toggleAttribute('data-retain-scrollbar', locked && hasScrollbar);
    root.classList.toggle('is-scroll-locked', locked);
  }

  function initializeHeader(header) {
    const nav = header.querySelector('.site-nav');
    const desktopSlot = header.querySelector('.site-header__nav-slot');
    const login = header.querySelector('.site-actions__login');
    const menuToggle = header.querySelector('.site-actions__menu');
    const drawer = header.querySelector('.site-drawer');
    const drawerNav = drawer?.querySelector('.site-drawer__nav');
    const drawerLogin = drawer?.querySelector('.site-drawer__login');
    const drawerClose = drawer?.querySelector('.site-drawer__close');
    if (!nav || !desktopSlot || !login || !menuToggle || !drawerNav || !drawerLogin || !drawerClose) return;

    // The breakpoint also controls the header layout in style.css.
    const desktop = window.matchMedia('(min-width: 1024px)');
    let activeDropdown = null;
    let pointerStartedOnBackdrop = false;

    function closeDropdown(restoreFocus = false) {
      if (!activeDropdown) return;

      const { trigger, list } = activeDropdown;
      activeDropdown = null;
      trigger.setAttribute('aria-expanded', 'false');
      list.hidden = true;
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    function openDropdown(dropdown) {
      if (activeDropdown === dropdown) return;

      closeDropdown();
      dropdown.trigger.setAttribute('aria-expanded', 'true');
      dropdown.list.hidden = false;
      activeDropdown = dropdown;
    }

    function focusDropdownLink(link) {
      if (desktop.matches || reducedMotion.matches) {
        link.focus();
        return;
      }

      link.focus({ preventScroll: true });
      link.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }

    function initializeDropdown(trigger) {
      const list = document.getElementById(trigger.getAttribute('aria-controls'));
      if (!list || list.parentElement !== trigger.parentElement) return;

      const links = [...list.querySelectorAll('a[href]')];
      if (!links.length) return;

      const dropdown = { trigger, list, item: list.parentElement };
      trigger.addEventListener('click', () => {
        if (activeDropdown === dropdown) closeDropdown();
        else openDropdown(dropdown);
      });

      trigger.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

        event.preventDefault();
        openDropdown(dropdown);
        focusDropdownLink(event.key === 'ArrowDown' ? links[0] : links.at(-1));
      });

      list.addEventListener('keydown', (event) => {
        const index = links.indexOf(event.target);
        if (index === -1) return;

        let nextIndex;
        switch (event.key) {
          case 'ArrowDown':
            nextIndex = (index + 1) % links.length;
            break;
          case 'ArrowUp':
            nextIndex = (index + links.length - 1) % links.length;
            break;
          case 'Home':
            nextIndex = 0;
            break;
          case 'End':
            nextIndex = links.length - 1;
            break;
          default:
            return;
        }

        event.preventDefault();
        focusDropdownLink(links[nextIndex]);
      });
    }

    function openDrawer() {
      if (desktop.matches || drawer.open) return;

      drawer.scrollTop = 0;
      drawer.inert = false;
      drawer.showModal();
      menuToggle.setAttribute('aria-expanded', 'true');
      setScrollLock(true);
    }

    function closeDrawer(restoreFocus = true) {
      if (!drawer.open) return;

      closeDropdown();
      drawer.close();
      drawer.inert = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      setScrollLock(false);
      if (restoreFocus) menuToggle.focus({ preventScroll: true });
    }

    function syncNavigationLayout() {
      const focused = document.activeElement;
      const wasInDrawer = drawer.open && drawer.contains(focused);
      const wasInNavigation = nav.contains(focused) || focused === login;

      closeDrawer(false);
      closeDropdown();

      // Move the same links and Login button between the inline header and drawer.
      if (desktop.matches) {
        desktopSlot.append(nav);
        menuToggle.before(login);
        if (wasInDrawer || focused === menuToggle) {
          nav.querySelector('.site-nav__link')?.focus({ preventScroll: true });
        }
      } else {
        drawerNav.append(nav);
        drawerLogin.append(login);
        if (wasInNavigation) menuToggle.focus({ preventScroll: true });
      }
    }

    for (const trigger of nav.querySelectorAll('[data-dropdown-toggle]')) {
      initializeDropdown(trigger);
    }
    setCurrentNavigation(nav);
    syncNavigationLayout();
    desktop.addEventListener('change', syncNavigationLayout);

    menuToggle.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', () => closeDrawer());
    drawer.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDrawer();
    });

    function isBackdrop(event) {
      if (event.target !== drawer) return false;
      const { left, right } = drawer.getBoundingClientRect();
      return event.clientX < left || event.clientX >= right;
    }

    drawer.addEventListener('pointerdown', (event) => {
      pointerStartedOnBackdrop = isBackdrop(event);
    });
    drawer.addEventListener('click', (event) => {
      if (pointerStartedOnBackdrop && isBackdrop(event)) closeDrawer();
      pointerStartedOnBackdrop = false;
    });

    drawer.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab' || !drawer.open) return;

      const tabbable = [...drawer.querySelectorAll('a[href], button')]
        .filter((element) => !element.disabled && element.getClientRects().length);
      const first = tabbable[0];
      const last = tabbable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    header.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeDropdown) {
        event.preventDefault();
        closeDropdown(true);
      }
    });

    nav.addEventListener('focusout', (event) => {
      if (desktop.matches && activeDropdown && !activeDropdown.item.contains(event.relatedTarget)) {
        closeDropdown();
      }
    });

    document.addEventListener('click', (event) => {
      if (activeDropdown && !activeDropdown.item.contains(event.target)) closeDropdown();
    });
  }

  function initializeGallery(gallery) {
    const dialog = gallery.querySelector('[data-gallery-lightbox]');
    const triggers = [...gallery.querySelectorAll('[data-gallery-item]')];
    const preview = dialog?.querySelector('[data-gallery-image]');
    const caption = dialog?.querySelector('[data-gallery-preview-caption]');
    const count = dialog?.querySelector('[data-gallery-count]');
    const close = dialog?.querySelector('[data-gallery-close]');
    const previous = dialog?.querySelector('[data-gallery-previous]');
    const next = dialog?.querySelector('[data-gallery-next]');
    if (!triggers.length || !preview || !caption || !count || !close || !previous || !next) return;

    let active = 0;
    let opener;

    function showPhoto(index) {
      active = (index + triggers.length) % triggers.length;
      const trigger = triggers[active];
      const image = trigger.querySelector('img');
      preview.src = image.currentSrc || image.src;
      preview.alt = image.alt;
      preview.width = Number(image.getAttribute('width'));
      preview.height = Number(image.getAttribute('height'));
      caption.textContent = trigger.querySelector('[data-gallery-caption]').textContent;
      count.textContent = `${active + 1} / ${triggers.length}`;
    }

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => {
        if (dialog.open) return;
        opener = trigger;
        showPhoto(index);
        dialog.showModal();
        setScrollLock(true);
      });
    });

    close.addEventListener('click', () => dialog.close());
    previous.addEventListener('click', () => showPhoto(active - 1));
    next.addEventListener('click', () => showPhoto(active + 1));
    dialog.addEventListener('close', () => {
      setScrollLock(false);
      opener?.focus({ preventScroll: true });
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') {
        if (event.shiftKey && document.activeElement === close) {
          event.preventDefault();
          next.focus();
        } else if (!event.shiftKey && document.activeElement === next) {
          event.preventDefault();
          close.focus();
        }
      }

      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const forward = root.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      showPhoto(active + (event.key === forward ? 1 : -1));
    });
  }

  function initializeTestimonialCarousel(carousel) {
    const track = carousel.querySelector('[data-carousel-track]');
    const controls = carousel.querySelector('[data-carousel-controls]');
    const playback = carousel.querySelector('[data-carousel-playback]');
    const dots = [...carousel.querySelectorAll('[data-carousel-dot]')];
    const slides = track ? [...track.children] : [];
    if (!track || !controls || !playback || slides.length < 3 || dots.length !== slides.length) return;

    // Two copies at each end keep the two-card view continuous across the loop.
    const copyCount = 2;
    function copySlide(slide) {
      const copy = slide.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      return copy;
    }

    track.prepend(...slides.slice(-copyCount).map(copySlide));
    track.append(...slides.slice(0, copyCount).map(copySlide));

    let active = 0;
    let direction = root.dir;
    let playbackOverride;
    let visible = false;
    let hovering = false;
    let activePointer = null;
    let settleTimer;

    function isPlaying() {
      return playbackOverride ?? !reducedMotion.matches;
    }

    function updatePlayback() {
      const playing = isPlaying();
      const label = playing ? 'Pause testimonials' : 'Play testimonials';
      playback.toggleAttribute('data-playing', playing);
      playback.setAttribute('aria-label', label);
      playback.title = label;
    }

    function scrollToCard(position, behavior = 'instant') {
      const card = track.children[position].getBoundingClientRect();
      const viewport = track.getBoundingClientRect();
      const distance = direction === 'rtl' ? card.right - viewport.right : card.left - viewport.left;
      track.scrollTo({ left: track.scrollLeft + distance, behavior });
    }

    function settleScroll() {
      window.clearTimeout(settleTimer);
      const first = track.children[0].getBoundingClientRect();
      const second = track.children[1].getBoundingClientRect();
      const step = Math.abs(second.left - first.left);
      if (!step) return;

      const position = Math.round(Math.abs(track.scrollLeft) / step);
      const index = (position - copyCount + slides.length) % slides.length;
      if (index !== active) {
        dots[active].removeAttribute('aria-current');
        active = index;
        dots[active].setAttribute('aria-current', 'true');
      }
      if (position < copyCount || position >= copyCount + slides.length) {
        scrollToCard(active + copyCount);
      }
    }

    function moveTo(position) {
      scrollToCard(position, reducedMotion.matches ? 'instant' : 'smooth');
    }

    function realign() {
      window.clearTimeout(settleTimer);
      scrollToCard(active + copyCount);
    }

    controls.hidden = false;
    playback.hidden = false;
    realign();
    updatePlayback();

    track.addEventListener('scroll', () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settleScroll, 150);
    }, { passive: true });
    track.addEventListener('scrollend', settleScroll);
    new ResizeObserver(realign).observe(track);
    new MutationObserver(() => {
      if (direction === root.dir) return;
      direction = root.dir;
      realign();
    }).observe(root, { attributes: true, attributeFilter: ['dir'] });

    track.addEventListener('keydown', (event) => {
      const forward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const backward = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
      if (event.key === forward) moveTo(active + copyCount + 1);
      else if (event.key === backward) moveTo(active + copyCount - 1);
      else if (event.key === 'Home') moveTo(copyCount);
      else if (event.key === 'End') moveTo(copyCount + slides.length - 1);
      else return;
      event.preventDefault();
    });

    dots.forEach((dot, index) => dot.addEventListener('click', () => moveTo(index + copyCount)));
    playback.addEventListener('click', () => {
      playbackOverride = !isPlaying();
      updatePlayback();
    });
    carousel.addEventListener('focusin', (event) => {
      if (carousel.contains(event.relatedTarget) || !event.target.matches(':focus-visible')) return;
      playbackOverride = false;
      updatePlayback();
    });
    reducedMotion.addEventListener('change', () => {
      playbackOverride = undefined;
      updatePlayback();
    });

    carousel.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hovering = true;
    });
    carousel.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') hovering = false;
    });

    // Keep swipe scrolling native and suspend automatic movement while a gesture is active.
    track.addEventListener('pointerdown', (event) => { activePointer = event.pointerId; });
    function endInteraction(event) {
      if (event.pointerId === activePointer) activePointer = null;
    }
    window.addEventListener('pointerup', endInteraction);
    window.addEventListener('pointercancel', endInteraction);

    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
    }, { threshold: 0.25 }).observe(track);

    window.setInterval(() => {
      if (
        !isPlaying() || !visible || document.hidden || hovering || activePointer !== null ||
        carousel.contains(document.activeElement) || root.classList.contains('is-scroll-locked')
      ) return;
      moveTo(active + copyCount + 1);
    }, 5000);
  }

  function initializeAtelierServices(atelier) {
    const index = atelier.querySelector('[data-atelier-tablist]');
    const entries = [...atelier.querySelectorAll('[data-atelier-service]')].map((entry) => ({
      heading: entry.querySelector('[data-atelier-trigger]'),
      button: entry.querySelector('[data-atelier-service-button]'),
      panel: entry.querySelector('[data-atelier-service-panel]'),
    }));
    if (!index || !entries.length || entries.some(({ heading, button, panel }) => !heading || !button || !panel)) return;

    const desktopTabs = window.matchMedia('(min-width: 640px)');
    let selected = 0;

    function updateSelection() {
      entries.forEach(({ button, panel }, position) => {
        const active = position === selected;
        panel.inert = !active;
        panel.setAttribute('aria-hidden', String(!active));

        if (desktopTabs.matches) {
          button.setAttribute('aria-selected', String(active));
          button.tabIndex = active ? 0 : -1;
        } else {
          button.setAttribute('aria-expanded', String(active));
        }
      });
    }

    function updateLayout() {
      const tabs = desktopTabs.matches;
      const focused = document.activeElement;
      const restoreFocus = entries.some(({ button }) => button === focused);
      atelier.toggleAttribute('data-tabs', tabs);
      atelier.toggleAttribute('data-accordion', !tabs);
      index.hidden = !tabs;
      index.setAttribute('role', 'tablist');
      index.setAttribute('aria-label', 'Wedding services');
      index.setAttribute('aria-orientation', 'vertical');

      entries.forEach(({ heading, button, panel }) => {
        heading.hidden = tabs;
        if (tabs) {
          index.append(button);
          button.setAttribute('role', 'tab');
          button.removeAttribute('aria-expanded');
        } else {
          heading.append(button);
          button.removeAttribute('role');
          button.removeAttribute('aria-selected');
          button.removeAttribute('tabindex');
        }
        panel.setAttribute('role', tabs ? 'tabpanel' : 'region');
        panel.setAttribute('aria-labelledby', button.id);
      });
      updateSelection();
      if (restoreFocus) focused.focus({ preventScroll: true });
    }

    entries.forEach(({ button }, position) => {
      button.addEventListener('click', () => {
        if (selected === position) return;
        selected = position;
        updateSelection();

        if (!desktopTabs.matches) {
          const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
          if (button.getBoundingClientRect().top < headerBottom) {
            button.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        }
      });
    });

    index.addEventListener('keydown', (event) => {
      const position = entries.findIndex(({ button }) => button === event.target);
      if (position < 0) return;
      const last = entries.length - 1;
      let next;
      switch (event.key) {
        case 'ArrowDown': next = position === last ? 0 : position + 1; break;
        case 'ArrowUp': next = position === 0 ? last : position - 1; break;
        case 'Home': next = 0; break;
        case 'End': next = last; break;
        default: return;
      }
      event.preventDefault();
      entries[position].button.tabIndex = -1;
      entries[next].button.tabIndex = 0;
      entries[next].button.focus();
    });

    index.addEventListener('focusout', (event) => {
      if (!desktopTabs.matches || index.contains(event.relatedTarget)) return;
      entries.forEach(({ button }, position) => { button.tabIndex = position === selected ? 0 : -1; });
    });

    desktopTabs.addEventListener('change', updateLayout);
    updateLayout();
  }

  function initializeEditorialRail(rail) {
    const track = rail.querySelector('[data-atelier-track]');
    const previous = rail.querySelector('[data-atelier-prev]');
    const next = rail.querySelector('[data-atelier-next]');
    const count = rail.querySelector('[data-atelier-count]');
    const progress = rail.querySelector('[data-atelier-progress]');
    const playback = rail.querySelector('[data-atelier-playback]');
    const slides = track ? [...track.children] : [];
    if (!track || !previous || !next || !count || slides.length < 2) return;

    // Match the copies at each end to the maximum number of visible slides.
    const loop = rail.hasAttribute('data-atelier-autoplay') && Boolean(playback);
    const edge = loop ? Math.min(slides.length, Math.max(1, Number.parseInt(rail.dataset.railLoopSize, 10) || 1)) : 0;
    if (loop) {
      const copySlide = (slide) => {
        const copy = slide.cloneNode(true);
        copy.inert = true;
        copy.setAttribute('aria-hidden', 'true');
        return copy;
      };
      track.prepend(...slides.slice(-edge).map(copySlide));
      track.append(...slides.slice(0, edge).map(copySlide));
    }

    const numbered = (position) => String(position).padStart(2, '0');
    let current = 0;
    let direction = root.dir;
    let settling = null;

    function visibleCount() {
      return Number(getComputedStyle(track).getPropertyValue('--rail-columns')) || 1;
    }

    function lastPosition() {
      return slides.length - (loop ? 1 : visibleCount());
    }

    function updateControls() {
      const first = numbered(current + 1);
      const last = numbered(current + (loop ? 1 : visibleCount()));
      const text = first === last ? first : `${first}–${last}`;
      const label = `${text} / ${numbered(slides.length)}`;
      if (count.textContent !== label) count.textContent = label;
      previous.setAttribute('aria-disabled', String(!loop && current === 0));
      next.setAttribute('aria-disabled', String(!loop && current === lastPosition()));
      if (progress) progress.value = current + visibleCount();
    }

    function align(physicalPosition, behavior = 'instant') {
      const slide = track.children[physicalPosition].getBoundingClientRect();
      const viewport = track.getBoundingClientRect();
      const distance = direction === 'rtl' ? slide.right - viewport.right : slide.left - viewport.left;
      track.scrollTo({ left: track.scrollLeft + distance, behavior });
    }

    function settle() {
      window.clearTimeout(settling);
      settling = null;
      const first = track.children[0].getBoundingClientRect();
      const second = track.children[1].getBoundingClientRect();
      const distance = Math.abs(second.left - first.left);
      if (!distance) return;

      const physicalPosition = Math.round(Math.abs(track.scrollLeft) / distance);
      const logicalPosition = physicalPosition - edge;
      current = loop
        ? (logicalPosition + slides.length) % slides.length
        : Math.min(lastPosition(), logicalPosition);
      if (loop && logicalPosition !== current) align(current + edge);
      updateControls();
    }

    function move(position) {
      const target = loop ? position : Math.min(Math.max(position, 0), lastPosition());
      if (target === current) return;
      align(target + edge, reducedMotion.matches ? 'instant' : 'smooth');
    }

    function realign() {
      window.clearTimeout(settling);
      settling = null;
      current = Math.min(current, lastPosition());
      align(current + edge);
      updateControls();
    }

    rail.querySelectorAll('[data-atelier-controls]').forEach((control) => { control.hidden = false; });
    count.hidden = false;
    realign();
    track.addEventListener('scroll', () => {
      window.clearTimeout(settling);
      settling = window.setTimeout(settle, 150);
    }, { passive: true });
    track.addEventListener('scrollend', settle);
    new ResizeObserver(realign).observe(track);
    new MutationObserver(() => {
      if (root.dir === direction) return;
      direction = root.dir;
      realign();
    }).observe(root, { attributes: true, attributeFilter: ['dir'] });

    previous.addEventListener('click', () => move(current - 1));
    next.addEventListener('click', () => move(current + 1));
    track.addEventListener('keydown', (event) => {
      const forward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const backward = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
      if (event.key === forward) move(current + 1);
      else if (event.key === backward) move(current - 1);
      else if (event.key === 'Home') move(0);
      else if (event.key === 'End') move(lastPosition());
      else return;
      event.preventDefault();
    });

    if (!loop) return;

    let playing = !reducedMotion.matches;
    let inView = false;
    let hovering = false;
    let pointer = null;
    const subject = rail.dataset.railSubject || 'testimonials';

    function updatePlayback() {
      const label = `${playing ? 'Pause' : 'Play'} ${subject}`;
      playback.toggleAttribute('data-playing', playing);
      playback.setAttribute('aria-label', label);
      playback.title = label;
      count.setAttribute('aria-live', playing ? 'off' : 'polite');
    }

    playback.hidden = false;
    updatePlayback();
    playback.addEventListener('click', () => {
      playing = !playing;
      updatePlayback();
    });
    reducedMotion.addEventListener('change', () => {
      playing = !reducedMotion.matches;
      updatePlayback();
    });
    rail.addEventListener('focusin', (event) => {
      if (rail.contains(event.relatedTarget) || !event.target.matches(':focus-visible')) return;
      playing = false;
      updatePlayback();
    });
    rail.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hovering = true;
    });
    rail.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') hovering = false;
    });
    track.addEventListener('pointerdown', (event) => { pointer = event.pointerId; });
    function endGesture(event) {
      if (event.pointerId === pointer) pointer = null;
    }
    window.addEventListener('pointerup', endGesture);
    window.addEventListener('pointercancel', endGesture);
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.25;
    }, { threshold: 0.25 }).observe(track);

    window.setInterval(() => {
      if (playing && inView && !hovering && pointer === null && settling === null &&
          !document.hidden && !rail.contains(document.activeElement) && !root.classList.contains('is-scroll-locked')) {
        move(current + 1);
      }
    }, 6000);
  }

  function initializeServiceDestinations(section) {
    const tabletDetail = section.querySelector('[data-service-destination-tablet]');
    const entries = [...section.querySelectorAll('[data-service-destination]')].map((panel) => ({
      panel,
      content: panel.querySelector('[data-service-destination-detail]'),
    }));
    if (!tabletDetail || !entries.length || entries.some(({ content }) => !content)) return;

    const wide = window.matchMedia('(min-width: 640px)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    let displayed;

    function updateLayout() {
      let active = entries.find(({ panel }) => panel.open);
      if (!active && wide.matches) {
        active = entries[0];
        active.panel.open = true;
      }

      // Move the original content so the tablet grid can keep all four images aligned.
      const requested = wide.matches && !desktop.matches ? active : null;
      if (displayed === requested) return;
      if (displayed) displayed.panel.append(displayed.content);
      if (requested) tabletDetail.append(requested.content);
      displayed = requested;
      tabletDetail.hidden = !displayed;
    }

    section.addEventListener('click', (event) => {
      const summary = event.target.closest('.services-destination > summary');
      if (wide.matches && summary?.parentElement.open) event.preventDefault();
    });

    section.addEventListener('toggle', (event) => {
      if (!entries.some(({ panel }) => panel === event.target)) return;
      if (event.target.open) {
        for (const { panel } of entries) {
          if (panel !== event.target) panel.open = false;
        }
      }
      updateLayout();
    }, true);

    wide.addEventListener('change', updateLayout);
    desktop.addEventListener('change', updateLayout);
    updateLayout();
  }

  function initializeServicesPage(page) {
    const destinations = page.querySelector('[data-service-destinations]');
    if (destinations) initializeServiceDestinations(destinations);

    function synchronizeDisclosure(disclosure) {
      disclosure.querySelector('summary')?.setAttribute('aria-expanded', String(disclosure.open));
    }

    page.querySelectorAll('details').forEach(synchronizeDisclosure);
    page.addEventListener('toggle', (event) => {
      if (event.target instanceof HTMLDetailsElement) synchronizeDisclosure(event.target);
    }, true);

    function anchorTarget(hash) {
      const target = document.getElementById(hash.slice(1));
      return page.contains(target) && target?.hasAttribute('data-service-anchor') ? target : null;
    }

    function reveal(target, animate) {
      let focusTarget = target;
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        synchronizeDisclosure(target);
        focusTarget = target.querySelector('summary') ?? target;
      }
      focusTarget.focus({ preventScroll: true });
      target.scrollIntoView({
        block: 'start',
        behavior: animate && !reducedMotion.matches ? 'smooth' : 'instant',
      });
    }

    function revealCurrentAnchor() {
      const target = anchorTarget(window.location.hash);
      if (target) reveal(target, false);
    }

    page.addEventListener('click', (event) => {
      const link = event.target.closest('a[data-service-link]');
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = anchorTarget(link.hash);
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
      reveal(target, true);
    });

    window.addEventListener('hashchange', revealCurrentAnchor);
    revealCurrentAnchor();
  }

  const weddingOptions = {
    package: {"essential": "The Essential", "signature": "The Signature", "prestige": "The Prestige", "bespoke": "Fully Bespoke Experience"},
    style: {"traditional": "Traditional Wedding", "palace": "Royal Palace Wedding", "garden": "Garden Wedding", "destination": "Destination Wedding", "modern": "Modern Luxury Wedding", "intimate": "Intimate Celebration"},
    guests: {"under50": "Under 50 guests", "50-100": "50–100 guests", "101-250": "101–250 guests", "251-500": "251–500 guests", "over500": "More than 500 guests"},
    duration: {"single": "Single-day celebration", "two": "Two-day celebration", "three": "Three-day celebration", "multi": "Multi-day bespoke celebration"},
    budget: {"undecided": "Budget not yet decided", "consultation": "Prefer to discuss during consultation", "custom": "Custom budget amount"},
  };

  const weddingEnhancements = {
    floral: "Premium Floral Installations",
    cinematic: "Cinematic Photography",
    entertainment: "Live Entertainment",
    hospitality: "Luxury Guest Hospitality",
    stationery: "Bespoke Wedding Stationery",
    prewedding: "Pre-Wedding Celebrations",
  };

  const weddingSummaryLabels = {"package": "Wedding package", "style": "Wedding style", "guests": "Estimated guests", "date": "Preferred date", "duration": "Celebration duration", "budget": "Budget preference", "enhancements": "Selected enhancements"};

  function earliestWeddingDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return [tomorrow.getFullYear(), tomorrow.getMonth() + 1, tomorrow.getDate()]
      .map((part) => String(part).padStart(2, '0')).join('-');
  }

  function validWeddingDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '') || value < earliestWeddingDate()) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function validBudgetAmount(value) {
    const amount = Number(value);
    return /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value ?? '') &&
      amount > 0 && amount <= Number.MAX_SAFE_INTEGER;
  }

  function enhancementIncluded(tier, key) {
    return tier === 'prestige' && (key === 'floral' || key === 'hospitality');
  }

  function readWeddingPreferences(parameters) {
    const preferences = {};
    for (const [field, choices] of Object.entries(weddingOptions)) {
      const selection = parameters.get(field);
      if (Object.hasOwn(choices, selection)) preferences[field] = selection;
    }

    const date = parameters.get('date');
    if (validWeddingDate(date)) preferences.date = date;

    const amount = parameters.get('amount');
    if (preferences.budget === 'custom' && validBudgetAmount(amount)) {
      preferences.amount = String(Number(amount));
    }

    preferences.enhancements = [...new Set(parameters.getAll('enhancement'))]
      .filter((key) => Object.hasOwn(weddingEnhancements, key) && !enhancementIncluded(preferences.package, key));
    return preferences;
  }

  function weddingPreferenceText(preferences) {
    const summary = {};
    for (const [field, choices] of Object.entries(weddingOptions)) {
      summary[field] = choices[preferences[field]];
    }
    if (preferences.date) {
      const format = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });
      summary.date = format.format(new Date(`${preferences.date}T00:00:00Z`));
    }
    if (preferences.amount) {
      const format = new Intl.NumberFormat('en', { maximumFractionDigits: 20 });
      summary.budget = `Custom amount · ${format.format(Number(preferences.amount))}`;
    }
    summary.enhancements = preferences.enhancements.map((key) => weddingEnhancements[key]).join(', ');
    return summary;
  }

  function weddingPreferenceURL(base, preferences) {
    const url = new URL(base, window.location.href);
    for (const [field, value] of Object.entries(preferences)) {
      if (field === 'enhancements') {
        value.forEach((key) => url.searchParams.append('enhancement', key));
      } else {
        url.searchParams.set(field, value);
      }
    }
    return url;
  }

  function initializePackageComparison(page) {
    const toggle = page.querySelector('[data-package-differences]');
    const controls = page.querySelector('[data-package-comparison-controls]');
    const count = page.querySelector('[data-package-feature-count]');
    const rows = [...page.querySelectorAll('.packages-comparison__table tbody tr')];
    if (!toggle || !controls || !count || !rows.length) return;

    const identical = rows.filter((row) => {
      const states = [...row.querySelectorAll('[data-package-status]')].map((cell) => cell.dataset.packageStatus);
      return states.length === 3 && new Set(states).size === 1;
    });

    function filter() {
      identical.forEach((row) => { row.hidden = toggle.checked; });
      const matches = toggle.checked ? rows.length - identical.length : rows.length;
      count.textContent = toggle.checked ? `${matches} features differ` : `${matches} features shown`;
    }

    controls.hidden = false;
    toggle.addEventListener('change', filter);
    filter();
  }

  function initializeDisclosureState(disclosure) {
    const summary = disclosure.querySelector('summary');
    if (!summary) return;
    const synchronize = () => summary.setAttribute('aria-expanded', String(disclosure.open));
    disclosure.addEventListener('toggle', synchronize);
    synchronize();
  }

  function initializePackageFAQ(page) {
    const controls = page.querySelector('[data-package-faq-controls]');
    const status = page.querySelector('[data-package-faq-status]');
    const questions = [...page.querySelectorAll('[data-package-question]')];
    if (!controls || !status || !questions.length) return;

    const buttons = [...controls.querySelectorAll('[data-package-faq-category]')];
    questions.forEach(initializeDisclosureState);

    controls.hidden = false;
    controls.addEventListener('click', (event) => {
      const picked = event.target.closest('[data-package-faq-category]');
      if (!picked) return;

      const category = picked.dataset.packageFaqCategory;
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === picked)));
      let visible = 0;
      for (const question of questions) {
        question.hidden = category !== 'all' && question.dataset.packageQuestion !== category;
        if (!question.hidden) visible += 1;
      }
      status.textContent = `${visible} questions shown`;
    });
  }

  function initializePackageCustomizer(page) {
    const form = page.querySelector('[data-package-form]');
    const amountField = page.querySelector('[data-package-amount-field]');
    const selectedList = page.querySelector('[data-package-selected-enhancements]');
    const emptyList = page.querySelector('[data-package-no-enhancements]');
    const reset = page.querySelector('[data-package-reset]');
    const notice = page.querySelector('[data-package-summary-status]');
    if (!form || !amountField || !selectedList || !emptyList || !reset || !notice) return;

    const packageInput = form.elements.namedItem('package');
    const date = form.elements.namedItem('date');
    const budget = form.elements.namedItem('budget');
    const amount = form.elements.namedItem('amount');
    if (!packageInput || !date || !budget || !amount) return;

    const enhancementInputs = [...page.querySelectorAll('input[data-package-enhancement]')];
    const includedLabels = [...page.querySelectorAll('[data-package-included]')];
    const values = [...page.querySelectorAll('[data-wedding-summary]:not([data-wedding-summary="enhancements"])')];
    const saved = readWeddingPreferences(new URLSearchParams(window.location.search));
    const selected = new Set(saved.enhancements);
    let renderedEnhancements;

    for (const [key, value] of Object.entries(saved)) {
      if (key === 'enhancements') continue;
      const input = form.elements.namedItem(key);
      if (input) input.value = value;
    }

    function updateRequirements() {
      date.min = earliestWeddingDate();
      const custom = budget.value === 'custom';
      amountField.hidden = !custom;
      amount.disabled = !custom;
      amount.required = custom;
      amount.setCustomValidity(custom && amount.value && !validBudgetAmount(amount.value)
        ? 'Enter a positive budget amount within the supported range.'
        : '');
    }

    function showError(field) {
      const message = form.querySelector(`#pref-${field.name}-error`);
      if (!message) return;
      message.textContent = !field.willValidate || field.validity.valid
        ? ''
        : field === date && field.validity.rangeUnderflow
          ? 'Choose a wedding date after today.'
          : field.validationMessage;
      message.hidden = !message.textContent;
      if (message.hidden) field.removeAttribute('aria-invalid');
      else field.setAttribute('aria-invalid', 'true');
    }

    function updateEnhancementList(keys) {
      const signature = keys.join(',');
      if (renderedEnhancements === signature) return;
      renderedEnhancements = signature;

      const entries = keys.map((key) => {
        const item = document.createElement('li');
        const text = document.createElement('span');
        const remove = document.createElement('button');
        text.textContent = weddingEnhancements[key];
        remove.type = 'button';
        remove.className = 'packages-summary__remove';
        remove.dataset.packageRemove = key;
        remove.setAttribute('aria-label', `Remove ${weddingEnhancements[key]}`);
        item.append(text, remove);
        return item;
      });

      selectedList.replaceChildren(...entries);
      emptyList.hidden = Boolean(keys.length);
      selectedList.hidden = !keys.length;
    }

    function update(changed) {
      updateRequirements();
      for (const input of enhancementInputs) {
        const key = input.dataset.packageEnhancement;
        const included = enhancementIncluded(packageInput.value, key);
        input.disabled = included;
        input.checked = included || selected.has(key);
      }
      for (const label of includedLabels) {
        label.hidden = !enhancementIncluded(packageInput.value, label.dataset.packageIncluded);
      }

      const preferences = readWeddingPreferences(new FormData(form));
      const summary = weddingPreferenceText(preferences);
      for (const value of values) {
        const key = value.dataset.weddingSummary;
        value.textContent = summary[key] || 'Yet to choose';
      }
      updateEnhancementList(preferences.enhancements);

      if (changed === 'enhancements' || changed === 'package') {
        const selection = summary.enhancements || 'None selected';
        const tier = changed === 'package' && summary.package ? `Preferred package is ${summary.package}. ` : '';
        notice.textContent = `${tier}Optional enhancements. ${selection}.`;
      } else if (changed && Object.hasOwn(weddingSummaryLabels, changed)) {
        notice.textContent = `${weddingSummaryLabels[changed]}. ${summary[changed] || 'Yet to choose'}.`;
      }
    }

    page.querySelectorAll('[data-package-preview-choice]').forEach((label) => { label.hidden = false; });
    update();

    page.addEventListener('change', (event) => {
      const field = event.target;
      if (field.matches('input[data-package-enhancement]')) {
        const key = field.dataset.packageEnhancement;
        if (field.checked) selected.add(key);
        else selected.delete(key);
        update('enhancements');
      } else if (form.contains(field)) {
        update(field === amount ? 'budget' : field.name);
        if (field.hasAttribute('aria-invalid')) showError(field);
        if (field === budget && amount.disabled) showError(amount);
      }
    });

    amount.addEventListener('input', () => {
      update();
      if (amount.hasAttribute('aria-invalid')) showError(amount);
    });
    date.addEventListener('focus', updateRequirements);
    form.addEventListener('invalid', (event) => showError(event.target), true);

    selectedList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-package-remove]');
      if (!button) return;
      selected.delete(button.dataset.packageRemove);
      update('enhancements');
      (selectedList.querySelector('button') ?? reset).focus({ preventScroll: true });
    });

    form.addEventListener('reset', () => {
      window.queueMicrotask(() => {
        selected.clear();
        form.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
        form.querySelectorAll('.packages-field__error').forEach((message) => {
          message.hidden = true;
          message.textContent = '';
        });
        const url = new URL(window.location.href);
        for (const key of [...Object.keys(weddingOptions), 'date', 'amount', 'enhancement']) {
          url.searchParams.delete(key);
        }
        if (url.href !== window.location.href) window.history.replaceState(null, '', url);
        update();
        notice.textContent = 'Wedding preferences reset.';
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      updateRequirements();
      if (!form.reportValidity()) return;
      const preferences = readWeddingPreferences(new FormData(form));
      window.location.assign(weddingPreferenceURL(form.action, preferences));
    });
  }

  function validContactPhone(value) {
    const number = value.trim().replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) & 15))
      .replace(/\s*(?:ext\.?|x|#)\s*\d{1,6}$/i, '');
    if (!/^\+?[\d\s().\u2010-\u2015-]+$/.test(number)) return false;

    let digits = number.replace(/\D/g, '');
    const international = number.startsWith('+') || digits.startsWith('00');
    if (!number.startsWith('+') && international) digits = digits.slice(2);
    return digits.length >= 7 && digits.length <= 15 && (!international || !digits.startsWith('0'));
  }

  function contactIntegrationURL(value, localEndpoint = false) {
    if (!value?.trim()) return null;
    try {
      const url = new URL(value, window.location.href);
      if (url.username || url.password) return null;
      if (url.protocol === 'https:' ||
          (localEndpoint && window.isSecureContext && url.protocol === 'http:' && url.origin === window.location.origin)) {
        return url;
      }
    } catch {
      // An incomplete configuration keeps the corresponding demonstration available.
    }
    return null;
  }

  function initializeContactForm(form) {
    const fields = form.elements;
    const date = fields.namedItem('date');
    const budget = fields.namedItem('budget');
    const amount = fields.namedItem('amount');
    const weddingPackage = fields.namedItem('package');
    const vision = fields.namedItem('vision');
    const amountGroup = form.querySelector('[data-contact-custom-budget]');
    const preferencesPanel = form.querySelector('[data-contact-preferences]');
    const enhancementCount = form.querySelector('[data-contact-enhancement-count]');
    const counter = form.querySelector('[data-contact-counter]');
    const submit = form.querySelector('[data-contact-submit]');
    const feedback = form.querySelector('[data-contact-feedback]');
    if (!date || !budget || !amount || !weddingPackage || !vision || !amountGroup ||
        !preferencesPanel || !enhancementCount || !counter || !submit || !feedback) return;

    const endpoint = contactIntegrationURL(form.dataset.contactEndpoint, true);
    const demo = form.querySelector('[data-contact-demo]');
    if (demo) demo.hidden = Boolean(endpoint);
    const errors = new Map([...fields].filter((field) => field.id)
      .map((field) => [field, form.querySelector(`#${field.id}-error`)])
      .filter(([, message]) => message));
    const enhancements = [...form.querySelectorAll('input[name="enhancement"]')];
    const imported = readWeddingPreferences(new URLSearchParams(window.location.search));
    const selected = new Set(imported.enhancements);
    let pending = false;

    for (const [name, value] of Object.entries(imported)) {
      if (name === 'enhancements') continue;
      const field = fields.namedItem(name);
      if (field && (!field.value || (field === budget && field.value === 'undecided'))) {
        field.value = value;
      }
    }
    const transfer = form.querySelector('[data-contact-transfer]');
    if (transfer) transfer.hidden = !Object.keys(imported).some((key) =>
      key === 'enhancements' ? imported.enhancements.length : Boolean(imported[key]));
    if (imported.duration || imported.enhancements.length) preferencesPanel.open = true;
    initializeDisclosureState(preferencesPanel);

    const normalSubmitLabel = submit.textContent;
    const formatCount = new Intl.NumberFormat('en');
    const requiredMessages = {
      'full-name': 'Enter your full name.',
      email: 'Enter your email address.',
      phone: 'Enter a phone number.',
      amount: 'Enter your estimated budget amount.',
      consent: 'Confirm that we can contact you about your inquiry.',
    };

    function validationMessage(field) {
      if (!field.willValidate) return '';
      if (field.validity.badInput) {
        if (field === date) return 'Enter a complete wedding date.';
        if (field === amount) return 'Enter a valid budget amount.';
      }
      if (field.validity.valueMissing) return requiredMessages[field.name] || field.validationMessage;
      if (field.name === 'full-name' && !field.value.trim()) return requiredMessages['full-name'];
      if (field.name === 'email' && field.validity.typeMismatch) return 'Enter a complete email address.';
      if (field.name === 'phone' && !validContactPhone(field.value)) return 'Enter a valid phone number. Include a country code for international numbers.';
      if (field === date && field.value && !validWeddingDate(field.value)) return 'Choose a wedding date after today.';
      if (field === amount && !validBudgetAmount(field.value)) return 'Enter a positive budget amount within the supported range.';
      if (field === vision && field.value.length > field.maxLength) return 'Keep your wedding vision within 2,000 characters.';
      return field.validity.valid ? '' : field.validationMessage;
    }

    function updateError(field) {
      const message = errors.get(field);
      if (!message) return false;
      const text = validationMessage(field);
      message.textContent = text;
      message.hidden = !text;
      if (text) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
      return Boolean(text);
    }

    function updateBudget() {
      const custom = budget.value === 'custom';
      amountGroup.hidden = !custom;
      amount.disabled = !custom;
      amount.required = custom;
      if (!custom) updateError(amount);
    }

    function updateEnhancements() {
      let total = 0;
      for (const choice of enhancements) {
        const included = enhancementIncluded(weddingPackage.value, choice.value);
        choice.disabled = included;
        choice.checked = included || selected.has(choice.value);
        choice.closest('label').toggleAttribute('data-included', included);
        choice.setAttribute('aria-label', included ? `${weddingEnhancements[choice.value]} (included with The Prestige)` : weddingEnhancements[choice.value]);
        if (choice.checked && !included) total += 1;
      }
      enhancementCount.textContent = total ? `${total} optional ${total === 1 ? 'enhancement' : 'enhancements'} selected.` : 'No optional enhancements selected.';
    }

    function updateCounter() {
      counter.textContent = `${formatCount.format(vision.value.length)} / ${formatCount.format(vision.maxLength)} characters`;
    }

    function showFeedback(state, text) {
      feedback.dataset.state = state;
      feedback.textContent = text;
    }

    date.min = earliestWeddingDate();
    updateBudget();
    updateEnhancements();
    updateCounter();
    date.addEventListener('focus', () => { date.min = earliestWeddingDate(); });

    form.addEventListener('input', ({ target: field }) => {
      if (field === budget) updateBudget();
      if (field === vision) updateCounter();
      if (field === weddingPackage) updateEnhancements();
      if (field.name === 'enhancement') {
        if (field.checked) selected.add(field.value);
        else selected.delete(field.value);
        updateEnhancements();
      }
      if (field.hasAttribute('aria-invalid')) updateError(field);
      if (!pending) showFeedback('', '');
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (pending) return;
      date.min = earliestWeddingDate();
      updateBudget();
      const invalid = [...errors.keys()].filter(updateError);
      if (invalid.length) {
        showFeedback('error', `Review ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`} above.`);
        invalid[0].focus();
        return;
      }

      if (!endpoint) {
        showFeedback('demo', 'Your inquiry is ready to review. This demonstration keeps your details on this page.');
        return;
      }

      const body = new FormData(form);
      pending = true;
      submit.disabled = true;
      submit.textContent = 'Sending Your Inquiry…';
      showFeedback('pending', 'Sending your inquiry.');
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body,
          redirect: 'error',
          signal: AbortSignal.timeout(20000),
        });
        if (!response.ok) throw new Error('Inquiry rejected');
        showFeedback('success', 'Your inquiry has been sent. The studio can now review your details.');
      } catch {
        showFeedback('error', 'Your inquiry could not be sent. Your details are ready to retry.');
      } finally {
        pending = false;
        submit.disabled = false;
        submit.textContent = normalSubmitLabel;
      }
    });

    form.noValidate = true;
    submit.disabled = false;
  }

  function initializeContactMap(location) {
    const directions = location.querySelector('[data-contact-directions]');
    const directionsUrl = contactIntegrationURL(location.dataset.mapDirections);
    if (directions && directionsUrl) {
      directions.href = directionsUrl.href;
      directions.hidden = false;
    }

    const embed = contactIntegrationURL(location.dataset.mapEmbed);
    const map = location.querySelector('[data-contact-map]');
    const placeholder = map?.querySelector('[data-contact-map-placeholder]');
    const load = map?.querySelector('[data-contact-map-load]');
    const title = map?.querySelector('[data-contact-map-title]');
    const note = map?.querySelector('[data-contact-map-note]');
    if (!embed || !placeholder || !load || !title || !note) return;

    title.textContent = 'Find Our Atelier';
    note.textContent = 'Load the studio map to explore the surrounding area.';
    load.hidden = false;
    load.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = 'Map showing the ÉVERA Wedding Atelier';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = embed.href;
      map.append(frame);
      placeholder.hidden = true;
      frame.focus({ preventScroll: true });
    }, { once: true });
  }

  function initializeContactPage(page) {
    const form = page.querySelector('[data-contact-form]');
    const location = page.querySelector('[data-contact-location]');
    if (form) initializeContactForm(form);
    if (location) initializeContactMap(location);
    page.querySelectorAll('.contact-faq details').forEach(initializeDisclosureState);
  }

  const journalCategories = {
    all: 'All Stories',
    planning: 'Wedding Planning',
    styling: 'Decoration & Styling',
    destination: 'Destination Weddings',
    real: 'Real Weddings',
    bridal: 'Bridal Inspiration',
    trends: 'Wedding Trends',
    guests: 'Guest Experiences',
  };

  // The names, wedding scenarios, and publication dates are fictional template content.
  const journalArticles = [
    {
      id: 1,
      slug: 'timeless-wedding-planning',
      title: 'The Art of Planning a Timeless Wedding',
      category: 'planning',
      excerpt: 'From defining your creative vision to thoughtfully coordinating every meaningful detail, discover how to create a wedding celebration that feels effortlessly elegant and beautifully personal.',
      image: ['home-service-planning', 1200, 800, 'A couple and their planner review fabric and floral samples at a sunlit estate'],
      author: 'Clara Beaumont', date: '2026-11-26', minutes: 2,
      tags: ['planning', 'timeline', 'vision', 'priorities', 'run of show'],
      content: [
        ['Begin with how you want the day to feel', 'Choose two or three moments you want to remember clearly. It might be the sound of everyone greeting one another on arrival, a ceremony with the doors open to the garden, or a long dinner with room for conversation. Write down the feeling behind each moment. Use those notes to evaluate venue layouts, guest numbers, and design choices as they come up.'],
        ['Give your creative team one visual brief', 'Gather references for light, texture, and atmosphere. Describe what you like about each image so the florist and stationer can interpret it in their own work. An image of a linen napkin may be about the soft shade of oyster or the way it folds. Name the detail that matters and share the brief before vendors start sourcing.'],
        ['Build breathing room into the timeline', 'Walk through the schedule from a guest’s point of view. Allow extra time for transportation, greetings, and a quiet interval after the ceremony. Share a single version of the run of show with each vendor and give one person the authority to make day-of adjustments.'],
      ],
      related: ['intimate-luxury-wedding', 'choosing-your-wedding-venue', 'wedding-color-palette'],
    },
    {
      id: 2,
      slug: 'floral-artistry',
      title: 'Creating Magic Through Floral Artistry',
      category: 'styling',
      excerpt: 'Explore the thoughtful floral details and sophisticated styling techniques that transform wedding spaces into unforgettable experiences.',
      image: ['home-gallery-florals', 1024, 768, 'Ivory and blush garden roses arranged in a textured stone urn'],
      author: 'Iris Bellamy', date: '2026-11-22', minutes: 2,
      tags: ['flowers', 'florist', 'garden roses', 'seasonal blooms', 'installations'],
      content: [
        ['Design for the room', 'Ask your florist to visit the site or work from recent photos and a floor plan. High windows can frame an airy branch installation, while a low-ceilinged dining room often suits small clusters of flowers and candlelight. Photograph the room from the entrance and from a seated guest’s eye level to decide where arrangements will have the most impact.'],
        ['Brief the florist on shape and season', 'Talk about movement, density, and silhouette before requesting particular flowers. The same loose, asymmetric arch can feel generous in spring with flowering branches and lush in autumn with foliage and late-season blooms. Invite your florist to suggest seasonal alternatives and ask how each one will hold up in the room’s heat or breeze.'],
        ['Plan a second life for the flowers', 'Move only pieces designed to travel, and give the floral team enough time between the ceremony and dinner. Small aisle arrangements can gather near the bar or guest book. Ask the venue and florist in advance about collection, composting, or a local donation partner.'],
      ],
      related: ['candlelit-celebrations', 'wedding-color-palette', 'unforgettable-wedding-reception'],
    },
    {
      id: 3,
      slug: 'destination-wedding-ideas',
      title: 'Extraordinary Places to Say I Do',
      category: 'destination',
      excerpt: 'Discover remarkable wedding settings, from romantic gardens to elegant estates and breathtaking coastal destinations.',
      image: ['services-destination-coast', 640, 800, 'A flower-lined ceremony overlooks the sea and cliffs at sunset'],
      author: 'Maren Vale', date: '2026-11-19', minutes: 2,
      tags: ['coast', 'estate', 'garden', 'destination venues', 'travel', 'seaside'],
      content: [
        ['Gardens reward thoughtful timing', 'Consider when the garden looks its best and where the shade falls during your ceremony. If paths are gravel or grass, walk the route in shoes similar to those guests might wear. A nearby covered courtyard makes it possible to move a drinks reception without breaking the flow of the celebration.'],
        ['Estates make room for a wedding weekend', 'Look for rooms with different scales and moods. A library can host a small welcome toast, while a terrace gives everyone room to gather the next day. Walk the route between spaces with the venue manager and ask how the plan would change if the ground were wet.'],
        ['Coastal venues call for a wind plan', 'During a site visit, ask the team about typical wind direction at the ceremony hour. Plan for weighted stationery, a stable floral structure, and microphones suited to outdoor conditions. If the sea is the main attraction, find a sheltered alternative with a similar view.'],
      ],
      related: ['destination-wedding-checklist', 'choosing-your-wedding-venue', 'intimate-luxury-wedding'],
    },
    {
      id: 4,
      slug: 'intimate-luxury-wedding',
      title: 'Designing an Intimate Luxury Wedding',
      category: 'planning',
      excerpt: 'Create a small celebration with generous hospitality, a memorable table, and time to share the day with the people closest to you.',
      image: ['packages-essential', 820, 615, 'A small wedding ceremony in a sunlit garden courtyard'],
      author: 'Clara Beaumont', date: '2026-11-15', minutes: 2,
      tags: ['micro wedding', 'small wedding', 'guest list', 'long table', 'dinner'],
      content: [
        ['Choose a room that fits the gathering', 'Visit the venue with the estimated guest count and ask for a floor plan with the real table dimensions. A courtyard or private dining room can make a small group feel at home. Think about conversation, too. One long table feels inclusive while several smaller rounds can make it easier for guests to hear one another.'],
        ['Spend time on personal details', 'Use a smaller guest list to write place cards with a memory or a reason you are glad each person is there. Give your caterer enough notice to handle dietary needs with the same attention as the main menu. Bring the photographer into the planning early if you want relaxed portraits of every household.'],
        ['Leave a little space in the evening', 'Choose a few moments you want to formally gather everyone for and let the rest of the night develop naturally. A late dinner and an unhurried toast may be all the structure your group needs. Let guests know how to get home and where they can find a quieter seat.'],
      ],
      related: ['timeless-wedding-planning', 'guest-experience-details', 'candlelit-celebrations'],
    },
    {
      id: 5,
      slug: 'choosing-your-wedding-venue',
      title: 'A Guide to Choosing Your Wedding Venue',
      category: 'planning',
      excerpt: 'Look beyond the first impression with practical questions about layout, guest comfort, weather plans, and what the venue includes.',
      image: ['about-hero-estate', 1760, 760, 'Ivory flowers line a wedding aisle beneath an open limestone colonnade'],
      author: 'Clara Beaumont', date: '2026-11-13', minutes: 2,
      tags: ['venue', 'site visit', 'floor plan', 'weather', 'accessibility', 'vendors'],
      content: [
        ['Walk the day in order', 'Start at the drop-off point and follow the entire route as a guest. Check for stairs, uneven ground, dim passages, and distances between seating and restrooms. Ask where guests with access needs can rest or be dropped close to the ceremony. A short walk on paper can feel very different in heels or in rain.'],
        ['Ask to see the wet-weather setup', 'Stand in the alternative ceremony spot and ask the team to show you a seating plan for your full guest count. Find out when the weather call is made, who makes it, and which vendors need extra setup time. Ask if changing spaces affects the dinner service or the available sound equipment.'],
        ['Compare inclusions on the same basis', 'Ask for an itemized list of furniture, staffing, equipment, and access hours. Use the same list when comparing venues. Check which suppliers are mandatory, how deliveries work, and whether there is space to store crates or move furniture during the event.'],
      ],
      related: ['timeless-wedding-planning', 'destination-wedding-ideas', 'unforgettable-wedding-reception'],
    },
    {
      id: 6,
      slug: 'candlelit-celebrations',
      title: 'The Beauty of Candlelit Celebrations',
      category: 'styling',
      excerpt: 'Layer candlelight, reflective materials, and soft ambient lighting to bring an intimate glow to the entire room.',
      image: ['atelier-theme-candlelit', 600, 800, 'Warm candlelight across formally laid wedding tables'],
      author: 'Iris Bellamy', date: '2026-11-10', minutes: 2,
      tags: ['candles', 'lighting', 'tablescape', 'reception', 'floral styling'],
      content: [
        ['Think in layers of light', 'Let candlelight draw the eye to faces and the table. Use subdued lighting in nearby rooms so the change in brightness feels comfortable. A gentle wash on a stone wall or a pair of uplights near the bar can give the whole space enough definition while keeping the dinner intimate.'],
        ['Build a table sample after dark', 'Test the intended linens, menus, and glassware with your florist in the room where guests will dine. Read a menu from a seated position, check whether stems block sightlines, and ask the photographer how the light reads through their lens. Adjust the height and spacing of holders before placing orders.'],
        ['Confirm the venue’s candle rules', 'Ask whether enclosed flames are allowed and how much clearance they need from flowers, fabric, and branches. A venue that uses flameless candles can still achieve a warm glow. Test the color and intensity in a real holder and plan for spare batteries or replacements.'],
      ],
      related: ['floral-artistry', 'wedding-color-palette', 'unforgettable-wedding-reception'],
    },
    {
      id: 7,
      slug: 'guest-experience-details',
      title: 'Thoughtful Wedding Details Your Guests Will Remember',
      category: 'guests',
      excerpt: 'A clear arrival plan, meaningful place settings, and small comforts make guests feel genuinely welcomed throughout the day.',
      image: ['packages-enhancement-stationery', 360, 270, 'Ivory wedding stationery with a wax seal and burgundy ribbon'],
      author: 'Maren Vale', date: '2026-11-07', minutes: 2,
      tags: ['hospitality', 'guest comfort', 'welcome', 'stationery', 'accessibility', 'dietary needs'],
      content: [
        ['Make arriving easy', 'Put the address, drop-off point, and expected walking time in guests’ hands before the wedding. Ask someone to welcome arrivals and show them where to find water, a seat, and the restrooms. At a large venue, use the same wording on signs, printed notes, and any travel information.'],
        ['Place small comforts where guests need them', 'Think about the conditions at the ceremony hour. Provide shade and water for an outdoor service in warm weather, or a sheltered spot for anyone waiting for transport after dinner. Share mobility and dietary requirements privately with the teams that will handle them and confirm how those guests will be supported.'],
        ['Give one detail a personal meaning', 'Write a sentence in the program about a reading, a family dish, or the song that opens dinner. Guests can better appreciate the moment when they know its place in the celebration. Mention the people who helped make it happen if they are comfortable being named.'],
      ],
      related: ['intimate-luxury-wedding', 'destination-wedding-checklist', 'unforgettable-wedding-reception'],
    },
    {
      id: 8,
      slug: 'modern-traditional-wedding',
      title: 'A Modern Approach to Traditional Weddings',
      category: 'real',
      excerpt: 'A fictional courtyard wedding shows how a couple can honor family rituals and make thoughtful choices about the rest of the day.',
      image: ['atelier-theme-tradition', 600, 800, 'A carved South Asian wedding pavilion dressed with jasmine and burgundy roses'],
      author: 'Iris Bellamy', date: '2026-11-04', minutes: 2,
      tags: ['tradition', 'family rituals', 'ceremony', 'mandap', 'fictional wedding'],
      content: [
        ['Start with the parts of the ceremony that carry meaning', 'In this fictional wedding, Leena and Arun meet with their families and officiant before choosing the ceremony layout. Together they discuss the order, meaning, and practical needs of each ritual. They ask an elder from each family to check the wording of a short program that will explain the proceedings to guests.'],
        ['Let the architecture support the ceremony', 'The team places the mandap so the pillars do not interrupt the sightline from the back of the courtyard. Jasmine and burgundy roses pick up colors in the family textiles. The florist leaves the approach clear for the procession and for guests needing extra space near the aisle.'],
        ['Make the transitions easy to follow', 'After the ceremony, the families have time for photographs while guests are invited to a shaded terrace. A host gives a brief explanation of what comes next. At dinner, the couple credits their families for shaping the ceremony and serves two dishes connected to their childhood celebrations.'],
      ],
      related: ['intimate-luxury-wedding', 'floral-artistry', 'guest-experience-details'],
    },
    {
      id: 9,
      slug: 'wedding-color-palette',
      title: 'Choosing the Perfect Wedding Color Palette',
      category: 'trends',
      excerpt: 'Build a palette around the colors already present in your venue, then test how materials, florals, and candlelight change them.',
      image: ['services-directory-detail', 620, 775, 'Cream stationery, silk ribbon, and a silver napkin ring on a place setting'],
      author: 'Iris Bellamy', date: '2026-11-01', minutes: 2,
      tags: ['color palette', 'colour', 'fabric', 'invitation', 'linen', 'champagne'],
      content: [
        ['Begin with the fixed colors', 'Photograph the floor, walls, chairs, and other surfaces that will stay in place. Put a neutral swatch next to each one and see which undertones appear. Warm stone may make a cream linen feel surprisingly yellow, while soft green foliage can bring a pink tone out of a tablecloth.'],
        ['Assign each color a job', 'Pick a background tone to carry the larger surfaces and a second shade that adds depth through napkins or flowers. Bring in an accent through a few details guests see at close range. The invitation, program, and menu can share one accent in different proportions.'],
        ['Review a sample in the right light', 'Arrange the actual materials together at the venue and look at them during daylight and dinner lighting. Ask your stationer for a printed proof and your florist for a few representative stems. For menus and signs, confirm that lettering is distinct from its background under both conditions.'],
      ],
      related: ['floral-artistry', 'candlelit-celebrations', 'bridal-inspiration'],
    },
    {
      id: 10,
      slug: 'destination-wedding-checklist',
      title: 'The Ultimate Destination Wedding Checklist',
      category: 'destination',
      excerpt: 'Plan the essentials for a wedding away, from venue visits and local vendors to guest travel, welcome notes, and weather contingencies.',
      image: ['services-destination-garden', 640, 800, 'An elegant destination wedding ceremony in a garden'],
      author: 'Maren Vale', date: '2026-10-29', minutes: 2,
      tags: ['checklist', 'travel', 'guest transportation', 'room blocks', 'local vendors', 'planning'],
      content: [
        ['Set up the site visit', 'Confirm accommodation options, travel times in the relevant season, and how vendors can access the property. Walk the alternative ceremony route and taste the menu while you are there. Ask suppliers about customs, deliveries, electrical needs, and where extra equipment can be rented locally.'],
        ['Send one clear travel note', 'Give guests a single location for airport options, likely transfer times, accommodation, and wedding-day travel. Mark optional events clearly and explain which journeys the wedding team has arranged. If guests need to book a shuttle seat, share the deadline and a contact for changes.'],
        ['Prepare the documents guests and vendors need', 'Give the on-site lead the full schedule, supplier contacts, and a clear weather decision plan. Print a short version for the welcome desk and make sure someone has a copy available offline. Confirm who will return rentals and collect personal items after the final event.'],
      ],
      related: ['destination-wedding-ideas', 'choosing-your-wedding-venue', 'guest-experience-details'],
    },
    {
      id: 11,
      slug: 'bridal-inspiration',
      title: 'Bridal Inspiration for a Timeless Celebration',
      category: 'bridal',
      excerpt: 'Explore shape, fabric, and meaningful accessories while building a bridal look that feels comfortable from the ceremony through dinner.',
      image: ['packages-hero-bridal', 540, 720, 'An ivory bridal veil and garden roses near a limestone doorway'],
      author: 'Iris Bellamy', date: '2026-10-25', minutes: 2,
      tags: ['bridal', 'dress', 'veil', 'accessories', 'fittings', 'portraits'],
      content: [
        ['Choose the shape in motion', 'At a fitting, take a few steps, sit down, and lift your arms as you would for a hug. Watch where the fabric shifts and how much support you want. Tell your fitter about stairs, grass, or a long aisle so the length and bustle suit the setting.'],
        ['Wear the accessories together at least once', 'Try on the veil, jewelry, and shoes with the dress during the same appointment. Notice what catches the light and which pieces you’ll want to take off before dinner. Photograph a family keepsake or a sentimental touch so you can remember where it was placed.'],
        ['Set aside a calm moment for portraits', 'Show the photographer the details you care about and choose a spot with light you like. Ask how much time they need and build that into the schedule. A friend or attendant who knows the dress can help place the train and keep the walk between locations comfortable.'],
      ],
      related: ['wedding-color-palette', 'timeless-wedding-planning', 'floral-artistry'],
    },
    {
      id: 12,
      slug: 'unforgettable-wedding-reception',
      title: 'Creating an Unforgettable Wedding Reception',
      category: 'guests',
      excerpt: 'Plan a reception that flows naturally from the first drink to dinner, toasts, and a dance floor guests can join easily.',
      image: ['packages-signature', 820, 615, 'Candlelit wedding tables beneath a floral installation in an orangery'],
      author: 'Clara Beaumont', date: '2026-10-21', minutes: 2,
      tags: ['dinner', 'toasts', 'reception', 'dance floor', 'seating', 'entertainment'],
      content: [
        ['Imagine the transition into dinner', 'Ask the caterer how long it takes to seat everyone and serve the first course. Give guests a clear place to find their table before they enter the dining room. Keep wide paths between the entrance, seats, restrooms, and dance floor so everyone can move easily throughout the evening.'],
        ['Time speeches with the service team', 'Tell speakers the approximate order and length before the day. Ask catering when servers will have a natural pause and arrange a microphone check while the room is quiet. Placing a toast between courses lets everyone hear it while the food arrives at the right temperature.'],
        ['Offer several ways to spend the evening', 'Open the dance floor with an inviting song and leave a nearby area where guests can talk comfortably. Ask the band how they will announce the last song and share the transport plan ahead of time. A small late-night bite works well when it is easy to find and quick to serve.'],
      ],
      related: ['guest-experience-details', 'candlelit-celebrations', 'choosing-your-wedding-venue'],
    },
  ];

  const journalBySlug = new Map(journalArticles.map((article) => [article.slug, article]));
  const journalDate = new Intl.DateTimeFormat('en', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });

  function journalElement(tag, classes, text) {
    const element = document.createElement(tag);
    if (classes) element.className = classes;
    if (text) element.textContent = text;
    return element;
  }

  function journalLink(article, label, classes) {
    const link = journalElement('a', classes, label);
    link.href = `blog-details.html?article=${encodeURIComponent(article.slug)}`;
    return link;
  }

  function journalImage([file, width, height, alt], eager = false) {
    const image = journalElement('img', 'blog-story__image');
    image.width = width;
    image.height = height;
    image.alt = alt;
    image.loading = eager ? 'eager' : 'lazy';
    image.decoding = 'async';
    if (eager) image.fetchPriority = 'high';
    image.src = `../assets/images/${file}.webp`;
    return image;
  }

  function journalMetadata(article, showDate, showAuthor = false) {
    const meta = journalElement('ul', 'blog-story__metadata');
    meta.setAttribute('role', 'list');
    function append(item) {
      item.dir = 'ltr';
      const row = document.createElement('li');
      row.append(item);
      meta.append(row);
    }
    if (showAuthor) append(journalElement('bdi', '', `By ${article.author} (fictional byline)`));
    if (showDate) {
      const date = journalElement('time', '', journalDate.format(new Date(article.date)));
      date.dateTime = article.date;
      append(date);
    }
    append(journalElement('bdi', '', `${article.minutes} min read`));
    return meta;
  }

  function journalCard(article, kind, image = article.image) {
    const card = journalElement('article', `blog-story blog-story--${kind}`);
    card.dataset.storyId = article.id;
    const featured = kind === 'lead';
    const carousel = kind === 'carousel';
    const title = journalElement('h3', 'blog-story__title', article.title);
    card.append(journalImage(image), journalElement('p', 'blog-story__category', journalCategories[article.category]), title);
    if (!carousel) card.append(journalElement('p', 'blog-story__excerpt', article.excerpt));
    card.append(journalMetadata(article, featured || kind === 'collection' || kind === 'related', featured));
    const label = featured ? 'Read the Story' : 'Read Article';
    const link = journalLink(article, label, 'blog-story__link');
    link.setAttribute('aria-label', `${label}: ${article.title}`);
    card.append(link);
    return card;
  }

  function initializeJournalCollection(page) {
    const toolbar = page.querySelector('[data-blog-toolbar]');
    const categories = page.querySelector('[data-blog-categories]');
    const searchForm = page.querySelector('[data-blog-search-form]');
    const search = searchForm?.querySelector('[data-blog-search]');
    const clearSearch = searchForm?.querySelector('[data-blog-clear-search]');
    const count = page.querySelector('[data-blog-results-count]');
    const collection = page.querySelector('[data-blog-collection]');
    const empty = page.querySelector('[data-blog-empty]');
    const clearFilters = empty?.querySelector('[data-blog-clear-filters]');
    const pagination = page.querySelector('[data-blog-pagination]');
    const heading = page.querySelector('#journal-stories-title');
    if (!toolbar || !categories || !search || !clearSearch || !count || !collection ||
        !empty || !clearFilters || !pagination || !heading) return;

    const pageSize = 8;
    let category = 'all';
    let pageNumber = 1;

    function normalize(text) {
      return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('en')
        .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    }

    const searchableStories = journalArticles.map((story) => ({
      story,
      text: normalize([story.title, journalCategories[story.category], story.excerpt, ...story.tags].join(' ')),
    }));

    const categoryButtons = Object.entries(journalCategories).map(([key, label]) => {
      const button = journalElement('button', 'blog-categories__button', label);
      button.type = 'button';
      button.dataset.category = key;
      button.setAttribute('aria-controls', 'journal-stories');
      return button;
    });
    categories.append(...categoryButtons);

    function renderPagination(pageCount) {
      pagination.hidden = pageCount < 2;
      pagination.replaceChildren();
      if (pageCount < 2) return;

      function pageButton(label, target, accessibleLabel) {
        const button = journalElement('button', 'blog-pagination__button', label);
        button.type = 'button';
        button.dataset.page = target;
        button.setAttribute('aria-label', accessibleLabel || label);
        button.disabled = target < 1 || target > pageCount;
        if (target === pageNumber) button.setAttribute('aria-current', 'page');
        return button;
      }

      pagination.append(pageButton('Previous', pageNumber - 1, 'Previous page'));
      for (let number = 1; number <= pageCount; number += 1) {
        pagination.append(pageButton(String(number), number, `Page ${number}`));
      }
      pagination.append(pageButton('Next', pageNumber + 1, 'Next page'));
    }

    function render() {
      const terms = normalize(search.value).split(' ').filter(Boolean);
      const matches = searchableStories.filter(({ story, text }) =>
        (category === 'all' || category === story.category) && terms.every((term) => text.includes(term))
      );
      const pageCount = Math.ceil(matches.length / pageSize);
      const start = (pageNumber - 1) * pageSize;
      const cards = matches.slice(start, start + pageSize).map(({ story }) => journalCard(story, 'collection'));
      collection.replaceChildren(...cards);
      collection.hidden = !cards.length;
      empty.hidden = Boolean(cards.length);
      clearSearch.hidden = !search.value;
      const resultCount = `${matches.length} ${matches.length === 1 ? 'story' : 'stories'}`;
      count.textContent = pageCount > 1 ? `${resultCount} · Page ${pageNumber} of ${pageCount}` : resultCount;
      categoryButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
      renderPagination(pageCount);
    }

    // Filtering always begins at the first result page.
    function filter() {
      pageNumber = 1;
      render();
    }

    categories.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-category]');
      if (!button || button.dataset.category === category) return;
      category = button.dataset.category;
      filter();
    });
    searchForm.addEventListener('submit', (event) => event.preventDefault());
    search.addEventListener('input', filter);
    clearSearch.addEventListener('click', () => {
      search.value = '';
      search.focus();
      filter();
    });
    clearFilters.addEventListener('click', () => {
      category = 'all';
      search.value = '';
      search.focus();
      filter();
    });
    pagination.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-page]');
      if (!button || button.disabled || Number(button.dataset.page) === pageNumber) return;
      pageNumber = Number(button.dataset.page);
      render();
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });

    toolbar.hidden = false;
    render();
  }

  function initializeJournalNewsletter(form) {
    const email = form.querySelector('input[type="email"]');
    const error = form.querySelector('#journal-email-error');
    const status = form.querySelector('[data-blog-newsletter-status]');
    if (!email || !error || !status) return;

    function renderError() {
      error.textContent = email.validity.valueMissing ? 'Enter your email address.'
        : email.validity.typeMismatch ? 'Enter a complete email address.' : '';
      error.hidden = !error.textContent;
      if (error.hidden) email.removeAttribute('aria-invalid');
      else email.setAttribute('aria-invalid', 'true');
    }

    email.addEventListener('invalid', () => {
      renderError();
      status.textContent = '';
    });
    email.addEventListener('input', () => {
      if (!error.hidden) renderError();
      status.textContent = '';
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      renderError();
      status.textContent = 'Email format verified. This form is a preview.';
    });
    form.hidden = false;
  }

  function initializeJournal(page) {
    const featured = page.querySelector('[data-blog-featured]');
    const planning = page.querySelector('[data-blog-planning]');
    const carousel = page.querySelector('[data-blog-carousel]');
    const track = carousel?.querySelector('[data-atelier-track]');
    const newsletter = page.querySelector('[data-blog-newsletter]');

    if (featured) {
      const lead = journalCard(journalBySlug.get('timeless-wedding-planning'), 'lead',
        ['journal-editor-planning', 1040, 780, 'Wedding designer studies a tablescape in a sunlit estate room']);
      const companions = journalElement('div', 'blog-featured__companions');
      companions.append(
        journalCard(journalBySlug.get('floral-artistry'), 'companion',
          ['journal-editor-florals', 720, 480, 'Trailing blush and ivory flowers arranged by a sunlit limestone window']),
        journalCard(journalBySlug.get('destination-wedding-ideas'), 'companion',
          ['journal-editor-destination', 720, 480, 'An elegant ceremony terrace set high above the sea']),
      );
      featured.append(lead, companions);
    }

    if (planning) {
      const recommendations = ['choosing-your-wedding-venue', 'destination-wedding-checklist',
        'wedding-color-palette', 'guest-experience-details'];
      planning.append(...recommendations.map((slug, index) => {
        const article = journalBySlug.get(slug);
        const number = journalElement('span', 'blog-planning__number', String(index + 1).padStart(2, '0'));
        number.setAttribute('aria-hidden', 'true');
        const title = journalElement('h3', '', article.title);
        const copy = journalElement('div', 'blog-planning__summary');
        copy.append(title, journalElement('p', '', article.excerpt));
        const arrow = journalElement('span', 'blog-planning__arrow');
        arrow.setAttribute('aria-hidden', 'true');
        const link = journalLink(article, '', 'blog-planning__link');
        link.setAttribute('aria-label', article.title);
        link.append(number, copy, arrow);
        const item = document.createElement('li');
        item.append(link);
        return item;
      }));
    }

    if (track) {
      const picks = [
        ['floral-artistry', ['journal-carousel-floral', 600, 750, 'Ivory orchids and rust-red flowers in an airy historic room']],
        ['destination-wedding-ideas', ['services-destination-mountains', 640, 800, 'An outdoor wedding ceremony against a mountain backdrop']],
        ['bridal-inspiration', ['atelier-manifesto-veil', 560, 720, 'A cathedral veil draping toward a sunlit limestone doorway']],
        ['candlelit-celebrations', ['services-styling-candlelight', 640, 480, 'Tall candle flames among ivory flowers and trailing ribbons']],
        ['guest-experience-details', ['packages-enhancement-hospitality', 360, 270, 'A welcome basket of fruit and linen in a guest suite']],
        ['unforgettable-wedding-reception', ['home-gallery-grand', 1000, 1250, 'A grand wedding hall with stone arches and an ivory floral aisle']],
      ];
      track.append(...picks.map(([slug, image]) => journalCard(journalBySlug.get(slug), 'carousel', image)));
      initializeEditorialRail(carousel);
    }

    initializeJournalCollection(page);
    if (newsletter) initializeJournalNewsletter(newsletter);
  }

  function initializeJournalArticle(page) {
    const mount = page.querySelector('[data-blog-article]');
    if (!mount) return;

    // The existing navigation links to Blog Details without a query string.
    const slug = new URLSearchParams(window.location.search).get('article') ?? 'timeless-wedding-planning';
    const article = journalBySlug.get(slug);
    const updateMeta = (title, description) => {
      document.title = `${title} | ÉVERA`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    };

    if (!article) {
      const title = 'We couldn’t find that story.';
      const description = 'Explore the Wedding Journal for more wedding inspiration and planning advice.';
      mount.append(journalElement('h1', '', title), journalElement('p', '', description));
      const back = journalElement('a', 'btn btn-outline', 'Return to the Journal');
      back.href = 'blog.html';
      mount.append(back);
      mount.classList.add('blog-details__missing');
      updateMeta('Story Not Found', description);
      const robots = document.querySelector('meta[name="robots"]') ?? document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      if (!robots.isConnected) document.head.append(robots);
      return;
    }

    updateMeta(article.title, article.excerpt);
    const story = journalElement('article', 'blog-details__article');
    const heading = journalElement('header', 'blog-details__heading');
    heading.append(
      journalElement('p', 'section-label', journalCategories[article.category]),
      journalElement('h1', '', article.title),
      journalElement('p', 'blog-details__excerpt', article.excerpt),
      journalMetadata(article, true, true),
    );
    const body = journalElement('div', 'blog-details__body');
    for (const [title, paragraph] of article.content) {
      const section = document.createElement('section');
      section.append(journalElement('h2', '', title), journalElement('p', '', paragraph));
      body.append(section);
    }
    story.append(heading, journalImage(article.image, true), body);
    const related = journalElement('aside', 'blog-details__related');
    related.setAttribute('aria-labelledby', 'journal-related-title');
    const relatedTitle = journalElement('h2', '', 'Related Stories');
    relatedTitle.id = 'journal-related-title';
    const list = journalElement('div', 'blog-details__related-grid');
    list.append(...article.related.map((reference) => journalCard(journalBySlug.get(reference), 'related')));
    related.append(relatedTitle, list);
    mount.append(story, related);
  }

  function cycleModalFocus(event) {
    if (event.key !== 'Tab') return;

    const controls = [...event.currentTarget.querySelectorAll('a[href], button, input')]
      .filter(control => !control.disabled && control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    const edge = event.shiftKey ? first : last;
    if (!edge || document.activeElement !== edge) return;

    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }

  function initializeFooter(footer) {
    const year = footer.querySelector('[data-footer-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    for (const trigger of footer.querySelectorAll('.footer-legal [commandfor]')) {
      const dialog = document.getElementById(trigger.getAttribute('commandfor'));
      if (!dialog || !footer.contains(dialog) || typeof dialog.showModal !== 'function') continue;

      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        if (dialog.open) return;
        dialog.showModal();
        setScrollLock(true);
      });

      dialog.addEventListener('close', () => {
        setScrollLock(false);
        trigger.focus({ preventScroll: true });
      });

      dialog.addEventListener('keydown', cycleModalFocus);
    }
  }

  const AUTH_PASSWORD_MIN = 12;
  const AUTH_DEMO_RESULTS = {
    login: 'Sign-in fields checked. Open a demo dashboard below to explore the suite.',
    register: 'Registration fields checked. Account creation requires a connected authentication service.',
    recovery: 'Reset request checked. Email delivery requires a connected authentication service.'
  };

  function updateAuthPasswordVisibility(button, input, visible) {
    input.type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
  }

  function authFieldMessage(field, fields, kind) {
    switch (field.dataset.authField) {
      case 'name':
        return field.value.trim() ? '' : 'Enter your full name.';
      case 'email':
        if (!field.value) return 'Enter your email address.';
        return field.validity.typeMismatch ? 'Enter an email address with a name and domain.' : '';
      case 'phone':
        if (!field.value.trim()) return 'Enter your phone number.';
        return validContactPhone(field.value) ? '' : 'Enter a valid phone number, including the country code for international numbers.';
      case 'password':
        if (!field.value) return 'Enter your password.';
        return kind === 'register' && [...field.value].length < AUTH_PASSWORD_MIN
          ? `Use at least ${AUTH_PASSWORD_MIN} characters.`
          : '';
      case 'confirm':
        if (!field.value) return 'Enter your password again.';
        return field.value !== fields.password.value ? 'Passwords must match.' : '';
      case 'terms':
        return field.checked ? '' : 'Agree to the Terms of Service and Privacy Policy to continue.';
      default:
        return '';
    }
  }

  function initializeAuthForm(form) {
    const { authForm: kind } = form.dataset;
    const fields = Object.fromEntries(Array.from(form.querySelectorAll('[data-auth-field]'),
      field => [field.dataset.authField, field]));
    const errors = Object.fromEntries(Array.from(form.querySelectorAll('[data-auth-error]'),
      error => [error.dataset.authError, error]));
    const submit = form.querySelector('[data-auth-submit]');
    const feedback = form.querySelector('[data-auth-feedback]');
    const strength = form.querySelector('[data-auth-strength]');
    const meter = strength?.querySelector('meter');
    const strengthText = strength?.querySelector('[data-auth-strength-text]');
    const matchMessage = form.querySelector('[data-auth-match]');
    const buttonLabel = submit.textContent;
    const touched = new Set();
    let timer = null;

    function showError(field, message) {
      const error = errors[field.dataset.authField];
      error.textContent = message;
      error.hidden = !message;
      if (message) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }

    function validate(field) {
      const message = authFieldMessage(field, fields, kind);
      showError(field, message);
      return !message;
    }

    function updatePasswordGuidance(showStrength = false) {
      if (!strength || !matchMessage) return;
      const password = fields.password.value;
      const confirmation = fields.confirm.value;
      const length = [...password].length;
      const distinct = new Set(password).size;
      const score = length >= 20 && distinct >= 10 ? 4
        : length >= 16 && distinct >= 8 ? 3
        : length >= AUTH_PASSWORD_MIN && distinct >= 6 ? 2
        : Number(Boolean(length));
      strength.hidden = !length && !showStrength;
      meter.value = score;
      const grade = ['', 'Basic', 'Developing', 'Good', 'Strong'][score];
      const count = `${length} ${length === 1 ? 'character' : 'characters'}`;
      strengthText.textContent = length < AUTH_PASSWORD_MIN
        ? `${count} · minimum ${AUTH_PASSWORD_MIN}`
        : `${count} · estimated strength ${grade}`;
      const matches = password === confirmation;
      matchMessage.hidden = !confirmation || fields.confirm.getAttribute('aria-invalid') === 'true';
      matchMessage.dataset.match = matches ? 'match' : 'different';
      matchMessage.textContent = matches ? 'Passwords match.' : 'Passwords do not match yet.';
    }

    function stopChecking() {
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
      submit.removeAttribute('aria-busy');
      submit.removeAttribute('aria-disabled');
      submit.textContent = buttonLabel;
    }

    function clearPasswords() {
      for (const button of form.querySelectorAll('[data-auth-visibility]')) {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        input.value = '';
        updateAuthPasswordVisibility(button, input, false);
        touched.delete(input);
      }
    }

    form.addEventListener('input', ({ target }) => {
      if (!target.matches('[data-auth-field]')) return;
      if (timer !== null) stopChecking();
      feedback.textContent = '';
      if (touched.has(target)) validate(target);
      if (kind !== 'register') return;
      if (target === fields.password && touched.has(fields.confirm)) validate(fields.confirm);
      updatePasswordGuidance(target === fields.password);
    });

    form.addEventListener('focusin', ({ target }) => {
      if (kind === 'register' && target === fields.password) updatePasswordGuidance(true);
    });

    form.addEventListener('focusout', ({ target }) => {
      if (!target.matches('[data-auth-field]') || target.type === 'checkbox') return;
      if (target.value || touched.has(target)) {
        touched.add(target);
        validate(target);
      }
      if (kind === 'register') updatePasswordGuidance();
    });

    form.addEventListener('reset', () => {
      stopChecking();
      touched.clear();
      feedback.textContent = '';
      for (const field of Object.values(fields)) showError(field, '');
      queueMicrotask(() => {
        clearPasswords();
        updatePasswordGuidance();
      });
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (timer !== null) return;
      const invalid = Object.values(fields).filter(field => {
        touched.add(field);
        return !validate(field);
      });
      updatePasswordGuidance();
      if (invalid.length) {
        feedback.textContent = 'Review the highlighted fields.';
        invalid[0].focus();
        return;
      }

      feedback.textContent = '';
      submit.setAttribute('aria-busy', 'true');
      submit.setAttribute('aria-disabled', 'true');
      submit.textContent = 'Checking…';
      timer = window.setTimeout(() => {
        stopChecking();
        clearPasswords();
        updatePasswordGuidance();
        feedback.textContent = AUTH_DEMO_RESULTS[kind];
      }, 220);
    });

    submit.disabled = false;
  }

  function initializeAuthentication(page) {
    const openers = new WeakMap();
    const loginEmail = page.querySelector('[data-auth-form="login"] [data-auth-field="email"]');
    page.querySelectorAll('[data-auth-form]').forEach(initializeAuthForm);

    for (const dialog of page.querySelectorAll('[data-auth-dialog]')) {
      dialog.addEventListener('keydown', cycleModalFocus);
      dialog.addEventListener('close', () => {
        setScrollLock(false);
        dialog.querySelector('form')?.reset();
        openers.get(dialog)?.focus();
      });
    }

    page.addEventListener('click', event => {
      const control = event.target.closest('[data-auth-open], [data-auth-close], [data-auth-visibility]');
      if (!control) return;
      if (control.hasAttribute('data-auth-close')) {
        control.closest('dialog')?.close();
        return;
      }
      if (control.hasAttribute('data-auth-visibility')) {
        const input = document.getElementById(control.getAttribute('aria-controls'));
        updateAuthPasswordVisibility(control, input, input.type === 'password');
        return;
      }

      const dialog = document.getElementById(control.dataset.authOpen);
      if (!dialog || dialog.open) return;
      const recoveryEmail = dialog.querySelector('[data-auth-field="email"]');
      if (recoveryEmail) {
        recoveryEmail.value = loginEmail?.validity.valid ? loginEmail.value : '';
      }
      if (control.dataset.authProvider) {
        const { authProvider: provider } = control.dataset;
        dialog.querySelector('h2').textContent = `${provider} Access`;
        dialog.querySelector('[data-auth-provider-copy]').textContent =
          `Connecting ${provider} requires an identity provider setup. This button demonstrates where that option appears.`;
      }
      openers.set(dialog, control);
      dialog.showModal();
      setScrollLock(true);
      (recoveryEmail || dialog.querySelector('[data-auth-dialog-focus]'))?.focus();
    });

    for (const control of page.querySelectorAll('[data-auth-open], [data-auth-visibility]')) {
      control.disabled = false;
    }
  }

  // Opt in with data-validate. Native constraints still provide validation messages.
  function initializeFormValidation(form) {
    const invalidFields = new Set();

    form.addEventListener('invalid', ({ target }) => {
      target.setAttribute('aria-invalid', 'true');
      invalidFields.add(target);
    }, true);

    function clearValidField({ target }) {
      if (!invalidFields.has(target) || !target.validity.valid) return;
      target.removeAttribute('aria-invalid');
      invalidFields.delete(target);
    }

    form.addEventListener('input', clearValidField);
    form.addEventListener('change', clearValidField);
    form.addEventListener('reset', () => {
      for (const field of invalidFields) field.removeAttribute('aria-invalid');
      invalidFields.clear();
    });
  }


  function normalizeGuideText(value) {
    return value.normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function initializeDocumentationSearch(page, sections) {
    const search = page.querySelector('[data-doc-search]');
    const home = page.querySelector('[data-doc-search-slot]');
    const dialog = page.querySelector('[data-doc-search-dialog]');
    const dialogSlot = page.querySelector('[data-doc-search-dialog-slot]');
    const opener = page.querySelector('[data-doc-search-open]');
    const menu = page.querySelector('[data-doc-menu]');
    if (!search || !home || !dialog || !dialogSlot || !opener) return;

    const form = search.querySelector('form');
    const input = search.querySelector('input');
    const results = search.querySelector('[data-doc-search-list]');
    const status = search.querySelector('[data-doc-search-status]');
    const panel = search.querySelector('#docs-search-results');
    const clear = search.querySelector('[data-doc-search-clear]');
    if (!form || !input || !results || !status || !panel || !clear) return;

    const inline = window.matchMedia('(min-width: 768px)');
    function searchEntry(id, title, description, keywords, copy) {
      return {
        id, title, description, copy,
        normalizedTitle: normalizeGuideText(title),
        normalizedKeywords: normalizeGuideText(keywords),
        normalizedCopy: copy.map(normalizeGuideText),
      };
    }

    const index = sections.flatMap((section) => {
      const copy = [...section.querySelectorAll('p, h3, dt, dd, li, th, td, pre')]
        .map((node) => node.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
      const description = section.querySelector('.docs-lede, .docs-hero__description')?.textContent.trim() || '';
      const overview = searchEntry(section.id, section.dataset.docTitle, description, section.dataset.docKeywords, copy);
      const disclosures = [...section.querySelectorAll('.docs-disclosure[id]')].map((item) => {
        const title = item.querySelector('summary').textContent.trim();
        const answer = item.querySelector('p').textContent.trim();
        return searchEntry(item.id, title, answer, '', [answer]);
      });
      return [overview, ...disclosures];
    });

    function render() {
      const query = normalizeGuideText(input.value);
      const words = [...new Set(query.split(' ').filter(Boolean))];
      clear.hidden = !input.value;
      results.replaceChildren();
      panel.hidden = false;

      if (!query) {
        status.textContent = 'Try a topic such as Dark Mode, Chart.js, or custom 404.';
        return;
      }

      const ranked = [];
      for (const item of index) {
        const lines = item.normalizedCopy;
        let score = item.normalizedTitle.includes(query) ? 18 : 0;
        if (item.normalizedKeywords.includes(query)) score += 7;
        if (lines.some((line) => line.includes(query))) score += 4;
        let matches = true;
        for (const word of words) {
          if (item.normalizedTitle.includes(word)) score += 9;
          else if (item.normalizedKeywords.includes(word)) score += 5;
          else if (lines.some((line) => line.includes(word))) score++;
          else { matches = false; break; }
        }
        if (matches) ranked.push({ item, score });
      }

      ranked.sort((a, b) => b.score - a.score);
      if (!ranked.length) {
        status.textContent = 'No matching guides. Try a file name, feature, or shorter keyword.';
        return;
      }

      const shown = ranked.slice(0, 8);
      status.textContent = ranked.length > shown.length
        ? 'Showing ' + shown.length + ' of ' + ranked.length + ' results'
        : ranked.length + (ranked.length === 1 ? ' result' : ' results');

      const items = shown.map(({ item }) => {
        const listItem = document.createElement('li');
        const link = document.createElement('a');
        const title = document.createElement('strong');
        const excerpt = document.createElement('span');
        const line = item.normalizedCopy.findIndex((part) => words.every((word) => part.includes(word)));
        const related = item.normalizedCopy.findIndex((part) => part.includes(words.at(-1)));
        const source = item.copy[line >= 0 ? line : related] || item.description;
        const firstMatch = normalizeGuideText(source).indexOf(words.at(-1));
        const start = Math.max(0, firstMatch - 32);
        const end = start + 148;
        link.href = '#' + item.id;
        title.textContent = item.title;
        excerpt.textContent = (start ? '…' : '') + source.slice(start, end).trim() + (source.length > end ? '…' : '');
        link.append(title, excerpt);
        listItem.append(link);
        return listItem;
      });
      results.replaceChildren(...items);
    }

    function dismiss() {
      panel.hidden = true;
      if (dialog.open) dialog.close();
    }

    function open() {
      if (!inline.matches) {
        if (menu?.open) menu.close();
        if (!dialog.open) dialog.showModal();
        setScrollLock(true);
      }
      input.focus();
      render();
    }

    function place() {
      if (inline.matches) {
        if (dialog.open) dialog.close();
        home.append(search);
      } else {
        dialogSlot.append(search);
      }
      panel.hidden = true;
    }

    search.hidden = false;
    opener.hidden = false;
    place();
    inline.addEventListener('change', place);
    opener.addEventListener('click', open);
    input.addEventListener('focus', render);
    input.addEventListener('input', render);
    clear.addEventListener('click', () => {
      input.value = '';
      input.focus();
      render();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      results.querySelector('a')?.click();
    });

    search.addEventListener('keydown', (event) => {
      const links = [...results.querySelectorAll('a')];
      if (panel.hidden || !links.length || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
      const current = links.indexOf(document.activeElement);
      const next = event.key === 'ArrowDown'
        ? links[(current + 1) % links.length]
        : current > 0 ? links[current - 1] : current === 0 ? input : links.at(-1);
      event.preventDefault();
      next.focus();
    });

    search.addEventListener('click', (event) => {
      if (event.target.closest('.docs-search__list a')) dismiss();
    });
    window.addEventListener('pointerdown', (event) => {
      if (inline.matches && !search.contains(event.target)) panel.hidden = true;
    });
    search.addEventListener('focusout', (event) => {
      if (inline.matches && !search.contains(event.relatedTarget)) panel.hidden = true;
    });
    dialog.addEventListener('close', () => { panel.hidden = true; });

    window.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      } else if (event.key === 'Escape' && (dialog.open || (inline.matches && !panel.hidden))) {
        event.preventDefault();
        if (inline.matches) input.focus();
        dismiss();
      }
    });
  }

  function initializeDocumentationCopy(page) {
    const announcer = page.querySelector('[data-doc-copy-status]');
    if (!announcer) return;

    const timers = new WeakMap();
    for (const button of page.querySelectorAll('[data-doc-copy]')) {
      const content = button.closest('.docs-code, [data-doc-swatch]')?.querySelector('code');
      if (!content) continue;
      const initialLabel = button.textContent;
      button.hidden = false;

      button.addEventListener('click', async () => {
        window.clearTimeout(timers.get(button));
        announcer.textContent = '';
        try {
          await navigator.clipboard.writeText(content.textContent);
          button.textContent = 'Copied';
          announcer.textContent = 'Copied to clipboard.';
        } catch {
          const range = document.createRange();
          range.selectNodeContents(content);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
          button.textContent = 'Selected';
          announcer.textContent = 'The text is selected. Use your browser or device copy command.';
        }
        timers.set(button, window.setTimeout(() => { button.textContent = initialLabel; }, 1800));
      });
    }
  }

  function initializeDocumentation(page) {
    if (page.hasAttribute('data-doc-ready')) return;
    const header = page.querySelector('.docs-header');
    const sidebar = page.querySelector('[data-doc-sidebar]');
    const nav = page.querySelector('[data-doc-nav]');
    const menu = page.querySelector('[data-doc-menu]');
    const menuSlot = page.querySelector('[data-doc-menu-slot]');
    const menuOpener = page.querySelector('[data-doc-menu-open]');
    const topLink = page.querySelector('[data-doc-top]');
    const toc = page.querySelector('[data-doc-toc]');
    const tocTitle = page.querySelector('[data-doc-toc-title]');
    if (!header || !sidebar || !nav || !menu || !menuSlot || !menuOpener || !topLink || !toc || !tocTitle) return;

    const wide = window.matchMedia('(min-width: 1100px)');
    const links = new Map([...nav.querySelectorAll('a[href^="#"]')].map((link) => [link.hash.slice(1), link]));
    const sections = [...page.querySelectorAll('[data-doc-section]')].filter((section) => links.has(section.id));
    const destinations = new Map([...sections, ...page.querySelectorAll('.docs-disclosure[id]')].map((item) => [item.id, item]));
    let activeLink;
    let activeGroup;
    let frame = null;

    function placeNavigation() {
      if (wide.matches) {
        if (menu.open) menu.close();
        sidebar.append(nav);
      } else {
        menuSlot.append(nav);
      }
    }

    function activate(id) {
      const link = links.get(id);
      if (!link || link === activeLink) return;
      activeLink?.removeAttribute('aria-current');
      activeLink = link;
      const group = link.closest('details');
      if (group !== activeGroup) {
        activeGroup?.removeAttribute('data-doc-active');
        activeGroup = group;
        group.setAttribute('data-doc-active', '');
        group.open = true;
        tocTitle.textContent = group.querySelector('summary span').textContent;
        toc.replaceChildren(...[...group.querySelectorAll('li')].map((item) => item.cloneNode(true)));
      }
      link.setAttribute('aria-current', 'location');
      for (const item of toc.querySelectorAll('a')) {
        if (item.hash === link.hash) item.setAttribute('aria-current', 'location');
        else item.removeAttribute('aria-current');
      }
    }

    function updateActive() {
      frame = null;
      const line = header.getBoundingClientRect().height + 76;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= line);
      activate((current || sections[0])?.id);
      topLink.toggleAttribute('data-doc-visible', window.scrollY > 520);
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateActive);
    }

    function reveal(target) {
      const section = target.closest('[data-doc-section]');
      if (section) activate(section.id);
      if (target instanceof HTMLDetailsElement) target.open = true;
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }

    function revealHash() {
      const target = destinations.get(window.location.hash.slice(1));
      if (target) reveal(target);
      scheduleUpdate();
    }

    for (const dialog of page.querySelectorAll('.docs-dialog')) {
      dialog.querySelector('[data-doc-close]')?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => {
        menuOpener.setAttribute('aria-expanded', String(menu.open));
        setScrollLock(Boolean(page.querySelector('.docs-dialog[open]')));
      });
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
    }

    menuOpener.addEventListener('click', () => {
      menu.showModal();
      menuOpener.setAttribute('aria-expanded', 'true');
      setScrollLock(true);
    });

    page.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;

      if (link === topLink) {
        event.preventDefault();
        if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        header.focus({ preventScroll: true });
        return;
      }

      const destination = destinations.get(link.hash.slice(1));
      if (!destination) return;
      if (menu.open) menu.close();
      reveal(destination);
    });

    page.setAttribute('data-doc-ready', '');
    menuOpener.hidden = false;
    placeNavigation();
    wide.addEventListener('change', placeNavigation);
    initializeDocumentationSearch(page, sections);
    initializeDocumentationCopy(page);
    window.addEventListener('hashchange', revealHash);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    revealHash();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initializePreferenceControls();
    const documentation = document.querySelector('.documentation-page');
    if (documentation) initializeDocumentation(documentation);

    const recoveryBack = document.querySelector('.error-page [data-recovery-back]');
    if (recoveryBack) initializeRecoveryBack(recoveryBack);
    const launch = document.querySelector('.coming-soon-page [data-launch-at]');
    if (launch) initializeLaunch(launch);

    const authPage = document.querySelector('[data-auth-page]');
    if (authPage) initializeAuthentication(authPage);
    const header = document.querySelector('.site-header');
    if (header) initializeHeader(header);
    const footer = document.querySelector('.site-footer');
    if (footer) initializeFooter(footer);

    const gallery = document.querySelector('[data-home-gallery]');
    if (gallery) initializeGallery(gallery);

    const testimonialCarousel = document.querySelector('[data-home-carousel]');
    if (testimonialCarousel) initializeTestimonialCarousel(testimonialCarousel);

    const atelier = document.querySelector('.home-two [data-atelier-services]');
    if (atelier) initializeAtelierServices(atelier);
    document.querySelectorAll(':is(.home-two, .about-page) [data-atelier-rail]').forEach(initializeEditorialRail);

    const services = document.querySelector('.services-page');
    if (services) initializeServicesPage(services);

    const packages = document.querySelector('.packages-page');
    if (packages) {
      initializePackageComparison(packages);
      initializePackageFAQ(packages);
      initializePackageCustomizer(packages);
    }

    const contact = document.querySelector('[data-contact-page]');
    if (contact) initializeContactPage(contact);

    const journal = document.querySelector('[data-blog-page]');
    if (journal) initializeJournal(journal);
    const journalArticle = document.querySelector('[data-blog-details]');
    if (journalArticle) initializeJournalArticle(journalArticle);

    for (const form of document.querySelectorAll('form[data-validate]')) {
      initializeFormValidation(form);
    }
  });
})();
