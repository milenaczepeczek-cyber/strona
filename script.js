/* ==========================================================================
   TEDxBramaTargowa — Skrypt główny (Odliczanie, i18n PL/EN, Nawigacja, Kontakt)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. KONFIGURACJA WYDARZENIA
     ------------------------------------------------------------------------ */
  const EVENT_CONFIG = {
    // Docelowa data wydarzenia: 12 czerwca 2026, godz. 10:00 (CEST)
    targetDateISO: '2026-06-12T10:00:00+02:00',
    // Gdy zegar systemowy przekroczy datę z 2026 r., licznik automatycznie
    // odlicza do najbliższego 12 czerwca, zachowując dynamiczną pracę timera.
    rollForwardIfPast: true,
    contactEmail: 'kontakt@tedxbramatargowa.pl'
  };

  /* ------------------------------------------------------------------------
     2. SŁOWNIK TŁUMACZEŃ (PL — domyślny / EN — angielski)
     Łatwy do rozbudowy o kolejne klucze (np. speakers.*, schedule.*, tickets.*)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    pl: {
      meta: {
        title: 'TEDxBramaTargowa | 12 czerwca 2026 • Gdańsk',
        description:
          'TEDxBramaTargowa – niezależne wydarzenie na licencji TED w sercu Gdańska. Zarezerwuj datę: 12 czerwca 2026. Idee warte rozpowszechniania.',
        toggleAria: 'Przełącz język na angielski (Switch to English)'
      },
      a11y: {
        skip: 'Przejdź do treści głównej'
      },
      nav: {
        home: 'Start',
        about: 'O wydarzeniu',
        involved: 'Dołącz',
        contact: 'Kontakt',
        menuAria: 'Otwórz lub zamknij menu nawigacji'
      },
      hero: {
        badge: 'WKRÓTCE • SAVE THE DATE • GDAŃSK',
        subtitle: 'Idee warte rozpowszechniania',
        lead:
          'Spotkanie odważnych myśli, nauki, kultury i innowacji w historycznym sercu Gdańska. Przygotowujemy przestrzeń dla rozmów, które inspirują do działania.',
        dateLabel: 'Data wydarzenia',
        dateValue: '12 czerwca 2026',
        locationLabel: 'Lokalizacja',
        locationValue: 'Gdańsk • Brama Targowa',
        countdownAria: 'Odliczanie czasu do wydarzenia TEDxBramaTargowa',
        ctaPrimary: 'Zostań na bieżąco',
        ctaSecondary: 'O wydarzeniu'
      },
      countdown: {
        days: 'Dni',
        hours: 'Godziny',
        minutes: 'Minuty',
        seconds: 'Sekundy'
      },
      about: {
        tag: 'O WYDARZENIU',
        title: 'Nowy rozdział idei w sercu Gdańska',
        p1:
          'Właśnie ruszają przygotowania do wyjątkowej edycji TEDxBramaTargowa w Gdańsku. W bezpośrednim sąsiedztwie historycznej Bramy Targowej – miejsca, w którym od wieków krzyżowały się szlaki handlowe, kultury i śmiałe wizje – tworzymy scenę dla współczesnych odkrywców, twórców oraz liderów zmian.',
        p2:
          'W duchu globalnej misji TED „Ideas worth spreading” pracujemy nad programem pełnym inspirujących wystąpień na żywo i wartościowych rozmów. Już wkrótce opublikujemy motyw przewodni edycji, pierwszych prelegentów oraz otworzymy rejestrację uczestników.',
        whatIsTitle: 'Czym jest TEDx?',
        whatIsBody:
          'W duchu idei wartych rozpowszechniania TED stworzył program TEDx – lokalnych, niezależnie organizowanych wydarzeń, które gromadzą ludzi, aby dzielić się doświadczeniem w stylu konferencji TED. Symbol „x” oznacza niezależnie organizowane wydarzenie TED.',
        stage1Status: 'Teraz',
        stage1Title: 'Start działań i budowa zespołu',
        stage1Desc:
          'Rozpoczęcie przygotowań w Gdańsku, otwarcie rozmów z partnerami, wolontariuszami i kandydatami na prelegentów.',
        stage2Status: 'Wkrótce',
        stage2Title: 'Ogłoszenie prelegentów i motywu',
        stage2Desc:
          'Prezentacja hasła przewodniego edycji oraz sylwetek mówców, którzy wystąpią na czerwonym dywanie TEDx.',
        stage3Status: 'Wiosna 2026',
        stage3Title: 'Rejestracja i pula biletów',
        stage3Desc:
          'Uruchomienie zapisów dla uczestników oraz publikacja szczegółowego harmonogramu dnia wydarzenia.'
      },
      involved: {
        tag: 'DOŁĄCZ DO NAS',
        title: 'Współtwórz TEDxBramaTargowa',
        subtitle:
          'Wielkie wydarzenia powstają dzięki ludziom z pasją. Szukamy głosów, które warto usłyszeć, partnerów gotowych wspierać lokalną społeczność oraz zaangażowanych wolontariuszy.',
        speakerTitle: 'Prelegenci',
        speakerDesc:
          'Masz przełomowy projekt, świeżą perspektywę lub historię, która potrafi zmienić sposób myślenia? Zgłoś propozycję wystąpienia lub nominuj inspirującą osobę.',
        speakerCta: 'Zgłoś ideę',
        partnerTitle: 'Partnerzy',
        partnerDesc:
          'Połącz swoją markę z prestiżowym formatem TEDx w Gdańsku. Wspieraj rozwój nauki, kultury i przedsiębiorczości jako oficjalny partner wydarzenia.',
        partnerCta: 'Zostań partnerem',
        volunteerTitle: 'Wolontariusze',
        volunteerDesc:
          'Chcesz zdobyć doświadczenie przy produkcji wydarzenia od kuchni, poznać niesamowitych ludzi i współtworzyć zespół organizacyjny? Czekamy na Ciebie!',
        volunteerCta: 'Dołącz do zespołu'
      },
      contact: {
        tag: 'KONTAKT BEZPOŚREDNI',
        heading: 'Porozmawiajmy lub zostańmy w kontakcie',
        desc:
          'Zostaw wiadomość przez formularz, zapisz się na powiadomienia o starcie rejestracji albo napisz bezpośrednio do naszego zespołu organizacyjnego.',
        emailLabel: 'Napisz do nas bezpośrednio:',
        copyBtn: 'Kopiuj',
        copiedBtn: 'Skopiowano!',
        cityTitle: 'Gdańsk, Polska',
        citySub: 'Historyczne Główne Miasto • rejon Bramy Targowej'
      },
      form: {
        nameLabel: 'Imię i nazwisko',
        namePlaceholder: 'Jan Kowalski',
        emailLabel: 'Adres e-mail',
        emailPlaceholder: 'jan@przyklad.pl',
        topicLabel: 'W jakiej sprawie piszesz?',
        topicAttendee: 'Chcę otrzymać powiadomienie o biletach (Stay tuned)',
        topicSpeaker: 'Zgłoszenie prelegenta / propozycja idei',
        topicPartner: 'Współpraca partnerska / sponsoring',
        topicVolunteer: 'Wolontariat / dołączenie do zespołu',
        topicOther: 'Inne pytanie',
        messageLabel: 'Wiadomość (opcjonalnie przy zapisie na powiadomienia)',
        messagePlaceholder: 'Opowiedz nam krótko o swoim pomyśle lub propozycji współpracy...',
        submit: 'Wyślij zgłoszenie',
        errorRequired: 'Prosimy o podanie imienia oraz poprawnego adresu e-mail.',
        successMsg:
          'Dziękujemy! Twoje zgłoszenie zostało zapisane. Skontaktujemy się z Tobą wkrótce.'
      },
      footer: {
        tagline: 'Idee warte rozpowszechniania • Gdańsk, 12 czerwca 2026',
        licenseSub:
          'To niezależne wydarzenie TEDx jest organizowane na podstawie licencji udzielonej przez TED.',
        copyright: '© 2026 TEDxBramaTargowa. Wszelkie prawa zastrzeżone.'
      }
    },

    en: {
      meta: {
        title: 'TEDxBramaTargowa | 12 June 2026 • Gdańsk',
        description:
          'TEDxBramaTargowa – an independently organized TEDx event in the heart of Gdańsk, Poland. Save the date: 12 June 2026. Ideas worth spreading.',
        toggleAria: 'Switch language to Polish (Przełącz na polski)'
      },
      a11y: {
        skip: 'Skip to main content'
      },
      nav: {
        home: 'Home',
        about: 'About',
        involved: 'Get Involved',
        contact: 'Contact',
        menuAria: 'Toggle navigation menu'
      },
      hero: {
        badge: 'COMING SOON • SAVE THE DATE • GDAŃSK',
        subtitle: 'Ideas worth spreading',
        lead:
          'A gathering of bold ideas, science, culture, and innovation in the historic heart of Gdańsk. We are crafting a stage for conversations that inspire action.',
        dateLabel: 'Event Date',
        dateValue: '12 June 2026',
        locationLabel: 'Location',
        locationValue: 'Gdańsk • Market Gate (Brama Targowa)',
        countdownAria: 'Countdown timer to TEDxBramaTargowa',
        ctaPrimary: 'Stay tuned',
        ctaSecondary: 'About the event'
      },
      countdown: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds'
      },
      about: {
        tag: 'ABOUT THE EVENT',
        title: 'A new chapter of ideas in the heart of Gdańsk',
        p1:
          'Preparations are officially underway for TEDxBramaTargowa in Gdańsk! Right beside the historic Market Gate (Brama Targowa)—where trade routes, diverse cultures, and bold visions have converged for centuries—we are building a stage for modern explorers, creators, and changemakers.',
        p2:
          'In the spirit of TED’s global mission, “Ideas worth spreading,” our team is curating a lineup of inspiring live talks and meaningful conversations. Stay tuned as we announce our official event theme, first speakers, and attendee registration soon.',
        whatIsTitle: 'What is TEDx?',
        whatIsBody:
          'In the spirit of ideas worth spreading, TED has created a program called TEDx—local, self-organized events that bring people together to share a TED-like experience. In TEDxBramaTargowa, “x” = independently organized TED event.',
        stage1Status: 'Now',
        stage1Title: 'Kickoff & Team Building',
        stage1Desc:
          'Launching preparations in Gdańsk and opening conversations with prospective partners, volunteers, and speaker candidates.',
        stage2Status: 'Coming soon',
        stage2Title: 'Theme & Speaker Announcements',
        stage2Desc:
          'Unveiling our curatorial theme and introducing the speakers who will step onto the iconic TEDx red dot.',
        stage3Status: 'Spring 2026',
        stage3Title: 'Registration & Ticket Release',
        stage3Desc:
          'Opening attendee registration and publishing the full event schedule.'
      },
      involved: {
        tag: 'GET INVOLVED',
        title: 'Co-create TEDxBramaTargowa',
        subtitle:
          'Remarkable events are built by passionate people. We are looking for voices worth hearing, partners ready to empower the local community, and dedicated volunteers.',
        speakerTitle: 'Speakers',
        speakerDesc:
          'Do you have a breakthrough project, a fresh perspective, or a story capable of shifting mindsets? Submit a talk proposal or nominate an inspiring speaker.',
        speakerCta: 'Propose an idea',
        partnerTitle: 'Partners',
        partnerDesc:
          'Align your brand with the prestigious TEDx format in Gdańsk. Support science, culture, and innovation as an official event partner.',
        partnerCta: 'Become a partner',
        volunteerTitle: 'Volunteers',
        volunteerDesc:
          'Want hands-on experience producing an inspiring event behind the scenes while meeting extraordinary people? Join our organizing team!',
        volunteerCta: 'Join the team'
      },
      contact: {
        tag: 'DIRECT CONTACT',
        heading: 'Let’s talk or stay in touch',
        desc:
          'Send us a note via the form, sign up for ticket release updates, or reach out directly to our organizing team via email.',
        emailLabel: 'Email us directly:',
        copyBtn: 'Copy',
        copiedBtn: 'Copied!',
        cityTitle: 'Gdańsk, Poland',
        citySub: 'Historic Main Town • Brama Targowa District'
      },
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Email address',
        emailPlaceholder: 'alex@example.com',
        topicLabel: 'How would you like to connect?',
        topicAttendee: 'Notify me when registration opens (Stay tuned)',
        topicSpeaker: 'Speaker application / idea nomination',
        topicPartner: 'Partnership / sponsorship inquiry',
        topicVolunteer: 'Volunteering / joining the team',
        topicOther: 'General inquiry',
        messageLabel: 'Message (optional for Stay tuned updates)',
        messagePlaceholder: 'Tell us briefly about your idea or collaboration proposal...',
        submit: 'Send message',
        errorRequired: 'Please enter your name and a valid email address.',
        successMsg:
          'Thank you! Your submission has been received. Our team will be in touch soon.'
      },
      footer: {
        tagline: 'Ideas worth spreading • Gdańsk, 12 June 2026',
        licenseSub:
          'Independent local event organized in Gdańsk under official license from TED.',
        copyright: '© 2026 TEDxBramaTargowa. All rights reserved.'
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. STAN APLIKACJI I POMOCNICZE FUNKCJE I18N
     ------------------------------------------------------------------------ */
  let currentLang = 'pl';
  let lastFeedbackType = null; // 'error' | 'success' | null
  let isCopiedState = false;

  function resolveKey(lang, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), TRANSLATIONS[lang]);
  }

  function applyTranslations(lang, animate = false) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;

    const runUpdate = () => {
      document.documentElement.lang = lang;
      document.title = TRANSLATIONS[lang].meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', TRANSLATIONS[lang].meta.description);
      }

      // Wszystkie teksty [data-i18n]
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        // Pomijamy przycisk kopiowania, jeśli akurat wyświetla stan "Skopiowano!"
        if (el.id === 'copy-email-btn' && isCopiedState) {
          el.textContent = TRANSLATIONS[lang].contact.copiedBtn;
          return;
        }
        const value = resolveKey(lang, key);
        if (value !== null) {
          el.textContent = value;
        }
      });

      // Placeholdery formularza [data-i18n-placeholder]
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        const value = resolveKey(lang, key);
        if (value !== null) {
          el.setAttribute('placeholder', value);
        }
      });

      // Atrybuty dostępności [data-i18n-aria]
      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        const value = resolveKey(lang, key);
        if (value !== null) {
          el.setAttribute('aria-label', value);
        }
      });

      // Przycisk PL / EN
      const langToggleBtn = document.getElementById('lang-toggle');
      if (langToggleBtn) {
        langToggleBtn.setAttribute('aria-label', TRANSLATIONS[lang].meta.toggleAria);
      }

      document.querySelectorAll('[data-lang-indicator]').forEach((indicator) => {
        const isCurrent = indicator.getAttribute('data-lang-indicator') === lang;
        indicator.classList.toggle('active', isCurrent);
      });

      // Aktualizacja aktywnego komunikatu formularza (jeśli jest widoczny)
      const feedbackEl = document.getElementById('form-feedback');
      if (feedbackEl && !feedbackEl.hidden && lastFeedbackType) {
        feedbackEl.textContent =
          lastFeedbackType === 'success'
            ? TRANSLATIONS[lang].form.successMsg
            : TRANSLATIONS[lang].form.errorRequired;
      }

      try {
        sessionStorage.setItem('tedx_lang', lang);
      } catch (_) {
        // Ignoruj brak dostępu do sessionStorage w trybach restrykcyjnych
      }
    };

    if (animate) {
      document.body.classList.add('lang-fading');
      window.setTimeout(() => {
        runUpdate();
        document.body.classList.remove('lang-fading');
      }, 130);
    } else {
      runUpdate();
    }
  }

  /* ------------------------------------------------------------------------
     4. DYNAMICZNY LICZNIK CZASU (COUNTDOWN TIMER)
     ------------------------------------------------------------------------ */
  function getEffectiveTargetTime(nowMs) {
    const primaryTarget = new Date(EVENT_CONFIG.targetDateISO);
    if (!EVENT_CONFIG.rollForwardIfPast || primaryTarget.getTime() > nowMs) {
      return primaryTarget.getTime();
    }

    // Jeśli 12 czerwca 2026 już minął w zegarze urządzenia, wyznacz najbliższy 12 czerwca (10:00)
    const nowDate = new Date(nowMs);
    let year = nowDate.getFullYear();
    let candidate = new Date(`${year}-06-12T10:00:00+02:00`);
    while (candidate.getTime() <= nowMs) {
      year += 1;
      candidate = new Date(`${year}-06-12T10:00:00+02:00`);
    }
    return candidate.getTime();
  }

  function initCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const pad = (num) => String(num).padStart(2, '0');

    const updateTimer = () => {
      const now = Date.now();
      const targetTime = getEffectiveTargetTime(now);
      const diff = Math.max(0, targetTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minutesEl.textContent = pad(minutes);
      secondsEl.textContent = pad(seconds);
    };

    updateTimer();
    window.setInterval(updateTimer, 1000);
  }

  /* ------------------------------------------------------------------------
     5. NAWIGACJA, MENU MOBILNE I INTERAKCJE FORMULARZA
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Efekt przyciemnienia paska nawigacji przy przewijaniu
    const onScroll = () => {
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 16);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Menu mobilne
    const closeMobileMenu = () => {
      if (!mobileBtn || !mainNav) return;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    };

    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener('click', () => {
        const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!expanded));
        mainNav.classList.toggle('is-open', !expanded);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
      });
    }

    // Podświetlanie aktywnej sekcji w nawigacji
    if ('IntersectionObserver' in window) {
      const sections = document.querySelectorAll('main section[id]');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                const href = link.getAttribute('href');
                const matches =
                  href === `#${id}` ||
                  (id === 'get-involved' && href === '#get-involved');
                link.classList.toggle('active', matches);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function initContactInteractions() {
    // Automatyczne ustawianie tematu formularza po kliknięciu w kartę / CTA
    const topicSelect = document.getElementById('input-topic');
    const nameInput = document.getElementById('input-name');

    document.querySelectorAll('[data-select-role]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const role = trigger.getAttribute('data-select-role');
        if (topicSelect && role) {
          topicSelect.value = role;
        }
        if (nameInput) {
          window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
        }
      });
    });

    // Kopiowanie adresu e-mail do schowka
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(EVENT_CONFIG.contactEmail);
          }
          isCopiedState = true;
          copyBtn.textContent = TRANSLATIONS[currentLang].contact.copiedBtn;
          window.setTimeout(() => {
            isCopiedState = false;
            copyBtn.textContent = TRANSLATIONS[currentLang].contact.copyBtn;
          }, 2200);
        } catch (_) {
          window.location.href = `mailto:${EVENT_CONFIG.contactEmail}`;
        }
      });
    }

    // Obsługa wysyłki formularza (walidacja po stronie klienta + potwierdzenie)
    const form = document.getElementById('contact-form');
    const feedbackEl = document.getElementById('form-feedback');

    if (form && feedbackEl) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameVal = form.elements.name.value.trim();
        const emailVal = form.elements.email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        feedbackEl.hidden = false;

        if (!nameVal || !emailRegex.test(emailVal)) {
          lastFeedbackType = 'error';
          feedbackEl.className = 'form-feedback is-error';
          feedbackEl.textContent = TRANSLATIONS[currentLang].form.errorRequired;
          return;
        }

        lastFeedbackType = 'success';
        feedbackEl.className = 'form-feedback is-success';
        feedbackEl.textContent = TRANSLATIONS[currentLang].form.successMsg;
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. INICJALIZACJA PO ZAŁADOWANIU DOM
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    // Domyślny język to polski ('pl'), chyba że użytkownik zmienił go w bieżącej sesji
    let savedLang = 'pl';
    try {
      const stored = sessionStorage.getItem('tedx_lang');
      if (stored === 'pl' || stored === 'en') {
        savedLang = stored;
      }
    } catch (_) {
      savedLang = 'pl';
    }

    applyTranslations(savedLang, false);

    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'pl' ? 'en' : 'pl';
        applyTranslations(nextLang, true);
      });
    }

    initCountdown();
    initNavigation();
    initContactInteractions();
  });
})();
