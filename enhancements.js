(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  /* =======================================================
     Состояние шапки и прогресс чтения
     ======================================================= */

  function setupScrollInterface() {
    const header = document.querySelector('.site-header');
    const progressBar = document.getElementById('reading-progress-bar');
    const root = document.documentElement;

    let frameRequested = false;

    function updateScrollInterface() {
      frameRequested = false;

      const scrollTop = Math.max(
        window.scrollY || 0,
        root.scrollTop || 0
      );

      if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 12);
      }

      if (progressBar) {
        const pageHeight = Math.max(
          document.body.scrollHeight,
          document.body.offsetHeight,
          root.clientHeight,
          root.scrollHeight,
          root.offsetHeight
        );

        const viewportHeight = window.innerHeight;
        const scrollableHeight = Math.max(
          pageHeight - viewportHeight,
          1
        );

        const progress = Math.min(
          Math.max(scrollTop / scrollableHeight, 0),
          1
        );

        progressBar.style.transform = `scaleX(${progress})`;
      }
    }

    function requestUpdate() {
      if (frameRequested) return;

      frameRequested = true;
      window.requestAnimationFrame(updateScrollInterface);
    }

    window.addEventListener('scroll', requestUpdate, {
      passive: true
    });

    window.addEventListener('resize', requestUpdate, {
      passive: true
    });

    window.addEventListener('load', requestUpdate, {
      once: true
    });

    // Пересчитываем высоту страницы после появления изображений,
    // видео и сгенерированных блоков слайдов.
    if ('ResizeObserver' in window) {
      const pageObserver = new ResizeObserver(requestUpdate);
      pageObserver.observe(document.body);
    }

    updateScrollInterface();
  }

  /* =======================================================
     Выделение текущего раздела в навигации
     ======================================================= */

  function setupActiveNavigation() {
    const navigationLinks = Array.from(
      document.querySelectorAll(
        '.desktop-nav a[href^="#"], ' +
        '.sidebar-nav a[href^="#"], ' +
        '.mobile-navigation a[href^="#"]'
      )
    );

    if (!navigationLinks.length) return;

    let frameRequested = false;
    let sectionPositions = [];

    function getSections() {
      const ids = new Set(
        navigationLinks.map((link) => link.hash.slice(1))
      );

      document
        .querySelectorAll('.slide-section[id]')
        .forEach((section) => ids.add(section.id));

      ids.add('slides');
      ids.add('publish');

      return Array.from(ids)
        .map((id) => document.getElementById(id))
        .filter(Boolean);
    }

    function calculatePositions() {
      sectionPositions = getSections()
        .map((section) => ({
          id: section.id,
          top:
            section.getBoundingClientRect().top +
            window.scrollY
        }))
        .sort((a, b) => a.top - b.top);
    }

    function setActiveLink(sectionId) {
      navigationLinks.forEach((link) => {
        const linkTarget = link.hash.slice(1);
        const isActive = linkTarget === sectionId;

        link.classList.toggle('is-active', isActive);

        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function updateActiveNavigation() {
      frameRequested = false;

      if (!sectionPositions.length) return;

      const header = document.querySelector('.site-header');
      const headerHeight = header
        ? header.getBoundingClientRect().height
        : 0;

      // Линия, по которой определяется текущий раздел
      const readingLine =
        window.scrollY + headerHeight + 110;

      let currentSection = sectionPositions[0].id;

      sectionPositions.forEach((section) => {
        if (section.top <= readingLine) {
          currentSection = section.id;
        }
      });

      // Раздел-заставка перед отдельными слайдами
      // подсвечивает общий пункт «Слайды 3–8».
      if (currentSection === 'slides') {
        currentSection = 'slide-3';
      }

      setActiveLink(currentSection);
    }

    function requestUpdate() {
      if (frameRequested) return;

      frameRequested = true;

      window.requestAnimationFrame(() => {
        updateActiveNavigation();
      });
    }

    function recalculate() {
      calculatePositions();
      requestUpdate();
    }

    window.addEventListener('scroll', requestUpdate, {
      passive: true
    });

    window.addEventListener('resize', recalculate, {
      passive: true
    });

    window.addEventListener('load', recalculate, {
      once: true
    });

    window.addEventListener('hashchange', recalculate);

    navigationLinks.forEach((link) => {
      link.addEventListener('click', () => {
        window.setTimeout(recalculate, 100);
      });
    });

    // script.js создаёт блоки слайдов динамически
    const lessonsContainer = document.getElementById(
      'slide-lessons'
    );

    if (lessonsContainer && 'MutationObserver' in window) {
      const slidesObserver = new MutationObserver(recalculate);

      slidesObserver.observe(lessonsContainer, {
        childList: true,
        subtree: false
      });
    }

    if ('ResizeObserver' in window) {
      const layoutObserver = new ResizeObserver(() => {
        window.requestAnimationFrame(recalculate);
      });

      layoutObserver.observe(document.body);
    }

    recalculate();
  }

  /* =======================================================
     Управление видео
     ======================================================= */

  function setupVideoBehavior() {
    // При запуске одного ролика остальные ставятся на паузу.
    // Это предотвращает одновременное воспроизведение нескольких видео.
    document.addEventListener(
      'play',
      (event) => {
        const currentVideo = event.target;

        if (
          !(currentVideo instanceof HTMLVideoElement)
        ) {
          return;
        }

        document.querySelectorAll('video').forEach((video) => {
          if (video !== currentVideo && !video.paused) {
            video.pause();
          }
        });
      },
      true
    );

    // При уходе со страницы видео не продолжают играть в фоне.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;

      document.querySelectorAll('video').forEach((video) => {
        if (!video.paused) {
          video.pause();
        }
      });
    });
  }

  /* =======================================================
     Безопасность внешних ссылок
     ======================================================= */

  function setupExternalLinks() {
    document
      .querySelectorAll('a[target="_blank"]')
      .forEach((link) => {
        const relValues = new Set(
          (link.getAttribute('rel') || '')
            .split(/\s+/)
            .filter(Boolean)
        );

        relValues.add('noopener');
        relValues.add('noreferrer');

        link.setAttribute(
          'rel',
          Array.from(relValues).join(' ')
        );
      });
  }

  /* =======================================================
     Корректный переход по внутренним ссылкам
     ======================================================= */

  function setupAnchorAccessibility() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');

      if (!link) return;

      const hash = link.getAttribute('href');

      if (!hash || hash === '#') return;

      let target;

      try {
        target = document.querySelector(hash);
      } catch (error) {
        return;
      }

      if (!target) return;

      // Даём браузеру выполнить обычный переход.
      // Дополнительная анимация здесь не нужна.
      window.setTimeout(() => {
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }

        target.focus({
          preventScroll: true
        });
      }, reducedMotionQuery.matches ? 0 : 350);
    });
  }

  /* =======================================================
     Запуск
     ======================================================= */

  function init() {
    setupScrollInterface();
    setupActiveNavigation();
    setupVideoBehavior();
    setupExternalLinks();
    setupAnchorAccessibility();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {
      once: true
    });
  } else {
    init();
  }
})();