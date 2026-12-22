(() => {
  'use strict';

  const REFERRAL_URL = 'https://syntx.ai/welcome/GS0yTd3X';

  /* =======================================================
     Данные слайдов 3–8
     ======================================================= */

  const slides = [
    {
      number: 3,
      title: 'Одна панорама',
      source:
        'Хамелеон находится в нижней правой части и карабкается вверх по каменной стене.',
      explanation:
        'Хамелеон делает один осторожный шаг вверх, слегка двигает головой и моргает. Текст слева остаётся полностью неподвижным.',
      text: `СЕКРЕТ В ТОМ, ЧТО ЭТО НЕ ДВА ФОТО. ЭТО ОДНА ПАНОРАМА!

Нейросеть создает целую сцену,

а мы превращаем её
в бесшовную карусель`,
      motion:
        `The chameleon climbs very slowly upward along the stone wall. It moves one front foot to a slightly higher grip, then adjusts one rear foot naturally. Keep the entire head visible. Add one realistic blink and a very small head movement. The curled tail moves only slightly. Keep the animal in the lower-right area and never let it overlap the text.`
    },
    {
      number: 4,
      title: 'Ещё эффектнее',
      source:
        'Крупный хамелеон находится на каменных ступенях в нижней правой или нижней центральной части кадра.',
      explanation:
        'Хамелеон делает небольшой шаг по ступеням. Свет остаётся мягким, а заголовок и основной текст не меняются.',
      text: `А МОЖНО СДЕЛАТЬ ЕЩЁ ЭФФЕКТНЕЕ!

Оживить видео
и превратить обычную карусель
в маленький видеосюжет.`,
      motion:
        `The chameleon takes one slow, believable step across the stone steps. Its front leg reaches forward, the body follows naturally, and the rear legs maintain a correct grip. Preserve the head and curled tail clearly. Add a subtle blink and a tiny shift of attention toward the viewer. Keep the chameleon in the lower portion of the frame and away from all typography.`
    },
    {
      number: 5,
      title: 'Не нужно быть дизайнером',
      source:
        'Небольшой хамелеон находится в нижней левой части и карабкается по каменной стене.',
      explanation:
        'Движение спокойное и минимальное: один небольшой шаг и лёгкий поворот головы. Правая часть с текстом остаётся свободной.',
      text: `НИ ФОТОГРАФОМ, НИ ДИЗАЙНЕРОМ БЫТЬ НЕ НУЖНО!

Покажу, какие нейросети
использовать, что написать
в промпте и как получить
готовые слайды`,
      motion:
        `The smaller chameleon in the lower-left area climbs slowly upward along the stone wall. It moves one front foot to a new grip and makes a tiny natural head turn. Its feet remain anatomically correct and its curled tail stays recognizable. Keep the animal small and entirely on the left. The right side and all text areas must remain untouched.`
    },
    {
      number: 6,
      title: 'Заставь подписчиков остановиться',
      source:
        'Хамелеон бежит горизонтально слева направо по каменной поверхности в нижней трети кадра.',
      explanation:
        'Это самый динамичный слайд: хамелеон бежит слева направо, но не покидает кадр и не заходит на текст.',
      text: `ЗАСТАВЬ
ПОДПИСЧИКОВ
ОСТАНОВИТЬСЯ!

Необычный визуал вызывает любопытство.
Хочется узнать, что будет на следующем слайде.
Создавай карусели, которые интересно листать,
рассматривать и которыми хочется поделиться.`,
      motion:
        `The chameleon runs horizontally from LEFT TO RIGHT along the flat stone ground in the lower third of the image. Create a short, energetic but anatomically correct running cycle: the front legs reach forward, the rear legs push off, and all four legs remain coherent. Its body stays horizontal. The head is slightly raised toward the viewer, the expressive eyes remain visible, and the pink tongue and spiral tail are preserved. The tail follows naturally behind. Do not let the chameleon leave the frame, climb a wall, become vertical or enter the text area. Keep the character sharp without motion blur. Only the distant background may have a very subtle sense of movement.`
    },
    {
      number: 7,
      title: 'Развитие блога и заработок',
      source:
        'Хамелеон ползёт горизонтально справа налево в нижней части кадра. Его голова находится слева, а закрученный хвост — справа.',
      explanation:
        'Хамелеон движется справа налево. Направление нельзя менять: голова остаётся слева, а закрученный хвост — справа.',
      text: `Хочешь, чтобы твой блог приносил не только лайки, но и ДЕНЬГИ?

Создай визуальный контент, который привлекает подписчиков и растит аккаунт.

И открой для себя возможности заработка в Instagram.`,
      motion:
        `The chameleon crawls horizontally from RIGHT TO LEFT across the flat stone ground in the lower part of the image. Its head remains on the LEFT, facing left and slightly toward the viewer. Its front legs reach toward the left while the rear legs push from the stone surface. All four legs stay anatomically correct. The long curled spiral tail remains on the RIGHT and follows naturally behind. Keep the body horizontal, the movement calm and deliberate, and the character sharp. Do not reverse the direction, climb a wall or overlap the text.`
    },
    {
      number: 8,
      title: 'Призыв к действию',
      source:
        'Крупный хамелеон находится справа и карабкается по каменной архитектуре. Призыв к действию расположен слева.',
      explanation:
        'Финальное движение спокойное: небольшой шаг, поворот головы к зрителю и моргание. Новый логотип Telegram добавлять не нужно.',
      text: `ПЕРВЫЙ ШАГ — ЗА ВАМИ!

Переходи в телеграм в шапке профиля`,
      motion:
        `The large chameleon on the RIGHT side climbs slowly along the stone architecture. It moves one front foot upward, makes a small natural head turn toward the viewer and blinks once. Keep the head and curled tail clearly visible. The animal must remain on the right and must not approach the call-to-action text on the left. Do not add a Telegram logo or any additional graphic element.`
    }
  ];

  /* =======================================================
     Создание английского промпта
     ======================================================= */

  function createSlidePrompt(slide) {
    return `Animate the ONE uploaded vertical 3:4 image into a short premium Instagram carousel video. This is IMAGE-TO-VIDEO animation of an existing finished slide, not a new image generation.

PRESERVE THE ORIGINAL DESIGN:
Keep the exact original composition, framing, aspect ratio, perspective, Mediterranean architecture, colors, lighting, shadows and all textures. Do not crop the image, change the layout or create a new scene.

CHARACTER IDENTITY:
Preserve the exact same chameleon from the uploaded image: identical head shape, anatomy, proportions, eyes, colors, scale pattern, skin texture, four legs and curled tail. Do not redesign, stylize, duplicate or replace the animal.

TEXT — EXTREMELY IMPORTANT:
All Russian text is already part of the finished image. Preserve every letter, word, punctuation mark, line break, font shape, color, size and position. Keep all typography perfectly static, sharp and readable throughout the video. Do not rewrite, regenerate, translate, move, stretch, animate, remove or distort the text.

PRESERVE THIS EXACT TEXT:
${slide.text}

MOTION:
${slide.motion}

CAMERA AND LIGHT:
Use a stable locked camera with no zoom, crop or reframing. Preserve the original warm sunlight and natural shadows. Only very subtle environmental movement is allowed. Do not move the background architecture.

QUALITY AND RESTRICTIONS:
Premium photorealistic editorial advertising, stable detailed textures, realistic movement and natural shadows. No morphing, no duplicated limbs, no extra toes, no changing facial features, no flickering text, no new captions, no logos, no watermark, no scene transition and no additional animals.`;
  }

  /* =======================================================
     Безопасная вставка текста
     ======================================================= */

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* =======================================================
     Создание учебных блоков слайдов 3–8
     ======================================================= */

  function renderSlides() {
    const container = document.getElementById('slide-lessons');

    if (!container) return;

    container.replaceChildren();

    slides.forEach((slide, index) => {
      const fileNumber = String(slide.number).padStart(2, '0');
      const prompt = createSlidePrompt(slide);

      const nextLink = index < slides.length - 1
        ? `
          <a
            class="next-link"
            href="#slide-${slides[index + 1].number}"
          >
            Следующий слайд →
          </a>
        `
        : `
          <a class="next-link" href="#publish">
            Перейти к публикации →
          </a>
        `;

      const section = document.createElement('section');

      section.className = 'lesson-section slide-section';
      section.id = `slide-${slide.number}`;

      section.innerHTML = `
        <span class="slide-number">${fileNumber}</span>

        <div class="section-heading">
          <p class="eyebrow">Слайд ${slide.number} из 8</p>
          <h2>${escapeHTML(slide.title)}</h2>
        </div>

        <aside class="callout">
          <strong>Что загрузить</strong>
          <p>
            ${escapeHTML(slide.source)}
            Загрузите только одно исходное изображение этого слайда.
            Дополнительные референсы не нужны.
          </p>
        </aside>

        <figure class="lesson-figure">
          <div
            class="media-slot media-slot--vertical"
            data-image="assets/images/slide-${fileNumber}"
            data-label="Исходное изображение слайда ${slide.number}"
          ></div>

          <figcaption>
            Исходное изображение, которое нужно оживить в Kling 3.0.
          </figcaption>
        </figure>

        <h3>Текст, который должен сохраниться</h3>

        <pre class="slide-text">${escapeHTML(slide.text)}</pre>

        <div class="prompt-card">
          <div class="prompt-card__top">
            <div>
              <span class="lang-badge">EN</span>
              <strong>
                Промпт для оживления слайда ${slide.number}
              </strong>
            </div>

            <button
              class="copy-button"
              type="button"
              data-copy-target="slide-prompt-${slide.number}"
            >
              Скопировать
            </button>
          </div>

          <pre
            class="prompt-card__text"
            id="slide-prompt-${slide.number}"
            tabindex="0"
          ></pre>
        </div>

        <details class="prompt-explanation">
          <summary>Что должен сделать этот промпт</summary>
          <p>${escapeHTML(slide.explanation)}</p>
        </details>

        <h3 class="result-title">
          После этого промпта у вас должен получиться такой видеослайд ${slide.number}
        </h3>

        <p class="muted">
          Это пример ожидаемого результата. Свой слайд нужно создать
          самостоятельно по промпту выше.
        </p>

        <figure class="lesson-figure">
          <div
            class="media-slot media-slot--vertical"
            data-video="assets/videos/slide-${fileNumber}"
            data-label="Оживлённый видеослайд ${slide.number}"
          ></div>

          <figcaption>
            Пример оживлённого слайда ${slide.number}.
            Нажмите ▶ на видео, чтобы начать воспроизведение.
          </figcaption>
        </figure>

        ${nextLink}
      `;

      container.appendChild(section);

      const promptElement = section.querySelector(
        `#slide-prompt-${slide.number}`
      );

      if (promptElement) {
        promptElement.textContent = prompt;
      }
    });
  }

  /* =======================================================
     Заглушки
     ======================================================= */

  function createPlaceholder(slot, label, path, type) {
    const icon = type === 'video' ? '▶' : '▧';
    const description = type === 'video'
      ? 'Загрузка видео'
      : 'Загрузка изображения';

    slot.innerHTML = `
      <div class="media-placeholder">
        <span class="media-placeholder__icon" aria-hidden="true">
          ${icon}
        </span>

        <strong>${escapeHTML(label)}</strong>

        <p>${description}:</p>

        <code>${escapeHTML(path)}</code>
      </div>
    `;
  }

  /* =======================================================
     Изображения
     ======================================================= */

  function mountImages() {
    const extensions = ['png', 'webp', 'jpg', 'jpeg'];

    document.querySelectorAll('[data-image]').forEach((slot) => {
      const basePath = slot.dataset.image;
      const label = slot.dataset.label || 'Изображение урока';

      let extensionIndex = 0;
      let loaded = false;

      createPlaceholder(
        slot,
        label,
        `${basePath}.png`,
        'image'
      );

      function tryNextImage() {
        if (loaded || extensionIndex >= extensions.length) {
          return;
        }

        const extension = extensions[extensionIndex];
        extensionIndex += 1;

        const path = `${basePath}.${extension}`;
        const image = new Image();

        image.addEventListener('load', () => {
          if (loaded) return;

          loaded = true;

          image.alt = label;
          image.loading = 'lazy';
          image.decoding = 'async';
          image.style.display = 'block';
          image.style.width = '100%';
          image.style.height = 'auto';

          slot.replaceChildren(image);
          slot.classList.add('is-loaded');
        }, { once: true });

        image.addEventListener('error', () => {
          if (!loaded) {
            tryNextImage();
          }
        }, { once: true });

        image.src = path;
      }

      tryNextImage();
    });
  }

  /* =======================================================
     Видео — исправленный загрузчик

     1. MP4 вставляется на страницу сразу.
     2. Не нужно ждать loadedmetadata.
     3. Видео не заменяется исходной картинкой.
     4. Элемент всегда имеет controls и playsinline.
     5. При ошибке показывается сообщение и прямая ссылка.
     ======================================================= */

  function mountVideos() {
    document.querySelectorAll('[data-video]').forEach((slot) => {
      const basePath = slot.dataset.video.trim();
      const label = slot.dataset.label || 'Видео урока';

      const hasExtension = /\.(mp4|webm|mov)$/i.test(basePath);

      const videoPath = hasExtension
        ? basePath
        : `${basePath}.mp4`;

      createPlaceholder(
        slot,
        label,
        videoPath,
        'video'
      );

      const video = document.createElement('video');

      video.src = videoPath;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.autoplay = false;
      video.loop = false;

      video.setAttribute('aria-label', label);
      video.setAttribute('controlslist', 'nodownload');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');

      video.title =
        'Видео MP4. Нажмите кнопку воспроизведения.';

      video.style.cssText = `
        display: block;
        width: 100%;
        max-width: 100%;
        height: auto;
        min-height: 120px;
        margin: 0;
        background: #171321;
        object-fit: contain;
      `;

      /*
        Вставляем видео немедленно.
        Даже пока загружаются метаданные, это уже VIDEO,
        а не изображение и не заглушка.
      */
      slot.replaceChildren(video);
      slot.classList.add('is-loaded', 'contains-video');
      slot.dataset.mediaMounted = 'video';

      video.addEventListener('loadedmetadata', () => {
        slot.classList.add('is-video-ready');
        slot.dataset.videoState = 'ready';
      });

      video.addEventListener('loadeddata', () => {
        slot.classList.add('is-video-ready');
        slot.dataset.videoState = 'ready';
      });

      video.addEventListener('play', () => {
        slot.dataset.videoState = 'playing';
      });

      video.addEventListener('pause', () => {
        if (slot.dataset.videoState !== 'error') {
          slot.dataset.videoState = 'paused';
        }
      });

      video.addEventListener('error', () => {
        slot.dataset.videoState = 'error';
        slot.classList.add('has-video-error');

        const message = document.createElement('div');

        message.style.cssText = `
          padding: 14px;
          color: #6b2637;
          background: #fff2f4;
          font-size: 14px;
          line-height: 1.5;
        `;

        message.innerHTML = `
          Браузер не смог загрузить видео внутри страницы.
          <br>
          <a
            href="${escapeHTML(videoPath)}"
            target="_blank"
            rel="noopener"
          >
            Открыть MP4-файл напрямую →
          </a>
        `;

        slot.replaceChildren(message);
      }, { once: true });

      video.load();
    });
  }

  /* =======================================================
     Копирование промптов
     ======================================================= */

  let toastTimer;

  function showToast(message) {
    const toast = document.getElementById('copy-toast');

    if (!toast) return;

    window.clearTimeout(toastTimer);

    toast.textContent = message;
    toast.classList.add('is-visible');

    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');

    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let copied = false;

    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }

    textarea.remove();

    return copied;
  }

  async function copyText(text) {
    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        return fallbackCopy(text);
      }
    }

    return fallbackCopy(text);
  }

  function setupCopyButtons() {
    document.querySelectorAll('[data-copy-target]').forEach((button) => {
      button.addEventListener('click', async () => {
        const target = document.getElementById(
          button.dataset.copyTarget
        );

        if (!target) return;

        const originalText = button.textContent;
        const copied = await copyText(target.textContent);

        if (copied) {
          button.textContent = 'Скопировано ✓';
          button.classList.add('is-copied');
          showToast('Промпт скопирован');
        } else {
          button.textContent = 'Выделите текст вручную';

          showToast(
            'Не удалось скопировать автоматически. Выделите текст промпта вручную.'
          );
        }

        window.setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('is-copied');
        }, 2000);
      });
    });
  }

  /* =======================================================
     Мобильное меню
     ======================================================= */

  function setupMobileMenu() {
    const button = document.querySelector('.menu-button');
    const navigation = document.getElementById('mobile-navigation');

    if (!button || !navigation) return;

    function closeMenu() {
      navigation.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    }

    function openMenu() {
      navigation.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    }

    button.addEventListener('click', () => {
      if (navigation.hidden) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        !navigation.hidden &&
        !navigation.contains(event.target) &&
        !button.contains(event.target)
      ) {
        closeMenu();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 901px)');

    function handleDesktopChange(event) {
      if (event.matches) {
        closeMenu();
      }
    }

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktopChange);
    }
  }

  /* =======================================================
     Реферальные ссылки Syntx AI
     ======================================================= */

  function setupSyntxLinks() {
    document.querySelectorAll('a.syntx-link').forEach((link) => {
      link.href = REFERRAL_URL;
      link.target = '_blank';
      link.rel = 'sponsored noopener noreferrer';
    });
  }

  /* =======================================================
     Запуск
     ======================================================= */

  function init() {
    renderSlides();
    setupSyntxLinks();
    setupCopyButtons();
    setupMobileMenu();
    mountImages();
    mountVideos();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {
      once: true
    });
  } else {
    init();
  }
})();