/* ==========================================================================
   TEDxBramaTargowa — Skrypt główny (SPA Router, Odliczanie, Bilet CTA, TRANS PL/EN)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. KONFIGURACJA WYDARZENIA (EVENT_CONFIG)
     ------------------------------------------------------------------------ */
  const EVENT_CONFIG = {
    // Docelowa data wydarzenia: 12 czerwca 2026, godz. 10:00 (CEST)
    targetDateISO: '2026-06-12T10:00:00+02:00',

    // Utrzymuje dynamiczne odliczanie do najbliższego 12 czerwca, jeśli data minęła w zegarze systemowym
    rollForwardIfPast: true,

    // Wklej tutaj pełny link (z https://) do zewnętrznego sklepu z biletami (np. Evenea, Going, Biletomat).
    // Dopóki wartość to '#', kliknięcie przycisku pokazuje komunikat "Sprzedaż biletów rusza wkrótce",
    // a po wklejeniu właściwego linku otworzy sklep w nowej karcie.
    ticketShopUrl: '#',

    // Bezpośredni adres e-mail organizatorów
    contactEmail: 'kontakt@tedxbramatargowa.pl'
  };

  /* ------------------------------------------------------------------------
     2. SŁOWNIK TŁUMACZEŃ (TRANS: PL i EN)
     ------------------------------------------------------------------------ */
  const TRANS = {
    pl: {
      meta: {
        title: 'TEDxBramaTargowa | 12 czerwca 2026 • Elbląg',
        description:
          'TEDxBramaTargowa – niezależne wydarzenie na licencji TED w Elblągu. Zarezerwuj datę: 12 czerwca 2026.',
        toggleAria: 'Przełącz język na angielski (Switch to English)'
      },
      a11y: {
        skip: 'Przejdź do treści głównej'
      },
      nav: {
        start: 'Start',
        about: 'O nas',
        city: 'Elbląg',
        speakers: 'Prelegenci',
        program: 'Program',
        contact: 'Kontakt',
        buyTicket: 'Kup Bilet',
        menuAria: 'Otwórz lub zamknij menu mobilne'
      },
      common: {
        comingSoon: 'Już wkrótce'
      },
      start: {
        comingSoon: 'JUŻ WKRÓTCE',
        firstClaim: 'PIERWSZY NIEZALEŻNY TEDx W ELBLĄGU',
        tagline: 'Idee warte rozpowszechniania',
        dateLabel: 'Data',
        dateValue: '12 czerwca 2026',
        venueLabel: 'Miejsce',
        venueValue: 'Biblioteka w Elblągu',
        countdownAria: 'Odliczanie czasu do wydarzenia TEDxBramaTargowa',
        learnMore: 'Poznaj ideę',
        gateAlt: 'Stylizowana grafika Bramy Targowej z czerwonym neonowym znakiem X'
      },
      countdown: {
        days: 'Dni',
        hours: 'Godziny',
        minutes: 'Minuty',
        seconds: 'Sekundy'
      },
      about: {
        eyebrow: 'IDEA WYDARZENIA',
        title: 'O TEDxBramaTargowa',
        lead:
          'TEDxBramaTargowa to niezależna inicjatywa organizowana w Elblągu na licencji TED, w duchu hasła „Ideas worth spreading”. Tworzymy kameralną przestrzeń spotkań wokół nauki, kultury i nowoczesnych idei w murach Biblioteki w Elblągu.',
        photoHint: 'Miejsce na zdjęcie',
        slot1Caption: 'Miejsce wydarzenia • Biblioteka w Elblągu',
        slot2Caption: 'Zespół organizacyjny TEDxBramaTargowa',
        slot3Caption: 'Kulisy przygotowań • Elbląg',
        whatIsTedxTitle: 'Czym jest TEDx?',
        whatIsTedxBody:
          'W duchu idei wartych rozpowszechniania TED stworzył program TEDx – lokalnych, niezależnie organizowanych wydarzeń, które gromadzą ludzi, aby dzielić się doświadczeniem w stylu konferencji TED. Podczas wydarzenia TEDx połączenie nagrań TED Talks oraz wystąpień na żywo staje się impulsem do pogłębionych rozmów w lokalnej społeczności. Wydarzenie TEDxBramaTargowa jest organizowane niezależnie na podstawie bezpłatnej licencji udzielonej przez TED.',
        tedxProgramLink: 'Poznaj oficjalny program TEDx na TED.com',
        aboutTedTitle: 'O organizacji TED',
        aboutTedBody:
          'TED to organizacja non-profit poświęcona ideom wartym rozpowszechniania, najczęściej w formie krótkich, inspirujących wystąpień wygłaszanych przez czołowych myślicieli i praktyków. Wiele z tych prelekcji odbywa się podczas konferencji TED, warsztatów oraz tysięcy niezależnie organizowanych wydarzeń TEDx na całym świecie i jest udostępnianych bezpłatnie na stronie TED.com.',
        tedMainLink: 'Odwiedź oficjalną stronę TED.com'
      },
      city: {
        eyebrow: 'MIASTO GOSPODARZ • ELBLĄG',
        title: 'Elbląg i symbolika Bramy Targowej',
        lead:
          'Jedno z najstarszych miast w Polsce staje się przestrzenią dla rozmów o przyszłości. Nieprzypadkowo w nazwie naszego wydarzenia znalazła się historyczna Brama Targowa.',
        gateTitle: 'Brama Targowa — próg spotkania idei',
        gateBody:
          'Wzniesiona w XIV wieku gotycka Brama Targowa to najbardziej rozpoznawalny symbol Elbląga i świadek wielowiekowej historii miasta – w tym słynnej legendy o Piekarczyku. Przez stulecia stanowiła otwarty próg, przez który do miasta napływali kupcy, podróżnicy oraz nowe myśli. Dla TEDxBramaTargowa jest metaforą otwartości na dialog i przekraczania utartych schematów.',
        elblagTitle: 'Elbląg i Biblioteka na Starym Mieście',
        elblagBody:
          'Założony w 1237 roku Elbląg od wieków rozwijał się dzięki hanzeatyckiej tradycji współpracy i wymiany doświadczeń. Dziś na urokliwym, odbudowanym Starym Mieście – tuż obok Bramy Targowej – w murach Biblioteki w Elblągu spotkają się prelegenci i uczestnicy gotowi dzielić się ideami wartymi rozpowszechniania.',
        photo1Caption: 'XIV-wieczna Brama Targowa w Elblągu',
        photo2Caption: 'Stare Miasto i Biblioteka w Elblągu'
      },
      speakers: {
        title: 'Prelegenci',
        lead: 'Sylwetki mówców tegorocznej edycji będziemy ogłaszać stopniowo.',
        slotName: 'Ogłoszenie wkrótce',
        slotTopic: 'Temat wystąpienia — w przygotowaniu'
      },
      program: {
        title: 'Program wydarzenia',
        lead: 'Szczegółowy harmonogram dnia 12 czerwca 2026 opublikujemy przed otwarciem rejestracji.',
        slot1Title: 'Sesja I — Otwarcie i wystąpienia',
        slot2Title: 'Przerwa networkingowa',
        slot3Title: 'Sesja II — Wystąpienia i finał',
        slotPlaceholder: 'Szczegóły bloku pojawią się wkrótce'
      },
      tickets: {
        eyebrow: 'REJESTRACJA UCZESTNIKÓW',
        title: 'Bilety na TEDxBramaTargowa',
        desc:
          'Liczba miejsc na wydarzeniu licencyjnym TEDx jest ograniczona. Poniżej przejdziesz bezpośrednio do oficjalnego systemu sprzedaży biletów.',
        cta: 'Przejdź do zakupu biletu',
        soonNotice: 'Sprzedaż biletów rusza wkrótce'
      },
      contact: {
        eyebrow: 'KONTAKT',
        title: 'Napisz do nas',
        lead:
          'Masz pytanie dotyczące wydarzenia, partnerstwa lub udziału w zespole? Skontaktuj się z nami bezpośrednio.',
        emailLabel: 'Bezpośredni adres e-mail',
        copyBtn: 'Kopiuj adres',
        copiedBtn: 'Skopiowano!',
        city: 'Elbląg, Polska',
        venue: 'Biblioteka w Elblągu'
      },
      form: {
        nameLabel: 'Imię i nazwisko',
        namePlaceholder: 'Jan Kowalski',
        emailLabel: 'Adres e-mail',
        emailPlaceholder: 'jan@przyklad.pl',
        messageLabel: 'Wiadomość',
        messagePlaceholder: 'Twoja wiadomość...',
        submit: 'Wyślij wiadomość',
        errorMsg: 'Prosimy o uzupełnienie imienia, poprawnego adresu e-mail oraz treści wiadomości.',
        successMsg: 'Dziękujemy! Wiadomość została zapisana — odpowiemy najszybciej jak to możliwe.'
      },
      footer: {
        licenseSub:
          'To niezależne wydarzenie TEDx jest organizowane na podstawie licencji udzielonej przez TED.',
        tedxLink: 'Program TEDx (TED.com)',
        copyright: '© 2026 TEDxBramaTargowa. Wszelkie prawa zastrzeżone.'
      }
    },

    en: {
      meta: {
        title: 'TEDxBramaTargowa | 12 June 2026 • Elbląg',
        description:
          'TEDxBramaTargowa – an independently organized TEDx event in Elbląg, Poland. Save the date: 12 June 2026.',
        toggleAria: 'Switch language to Polish (Przełącz na polski)'
      },
      a11y: {
        skip: 'Skip to main content'
      },
      nav: {
        start: 'Start',
        about: 'About Us',
        city: 'Elbląg',
        speakers: 'Speakers',
        program: 'Program',
        contact: 'Contact',
        buyTicket: 'Buy Ticket',
        menuAria: 'Toggle mobile navigation menu'
      },
      common: {
        comingSoon: 'Coming soon'
      },
      start: {
        comingSoon: 'COMING SOON',
        firstClaim: 'THE FIRST INDEPENDENT TEDx IN ELBLĄG',
        tagline: 'Ideas worth spreading',
        dateLabel: 'Date',
        dateValue: '12 June 2026',
        venueLabel: 'Venue',
        venueValue: 'Library in Elbląg',
        countdownAria: 'Countdown timer to TEDxBramaTargowa',
        learnMore: 'About the idea',
        gateAlt: 'Stylized Market Gate emblem with a glowing red neon X'
      },
      countdown: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds'
      },
      about: {
        eyebrow: 'EVENT IDEA',
        title: 'About TEDxBramaTargowa',
        lead:
          'TEDxBramaTargowa is an independent initiative organized in Elbląg under license from TED, driven by the mission of “Ideas worth spreading.” We are creating an inspiring space for science, culture, and fresh perspectives at the Library in Elbląg.',
        photoHint: 'Photo placeholder',
        slot1Caption: 'Event Venue • Library in Elbląg',
        slot2Caption: 'TEDxBramaTargowa Organizing Team',
        slot3Caption: 'Behind the Scenes • Elbląg',
        whatIsTedxTitle: 'What is TEDx?',
        whatIsTedxBody:
          'In the spirit of ideas worth spreading, TED has created a program called TEDx. TEDx is a program of local, self-organized events that bring people together to share a TED-like experience. At our TEDxBramaTargowa event, TED Talks video and live speakers will combine to spark deep discussion and connection in a small group. The TED Conference provides general guidance for the TEDx program, but individual TEDx events, including ours, are self-organized under a free license from TED.',
        tedxProgramLink: 'Learn more about the TEDx Program on TED.com',
        aboutTedTitle: 'About TED',
        aboutTedBody:
          'TED is a nonprofit, nonpartisan organization dedicated to discovering, debating and spreading ideas that spark conversation, deepen understanding and drive meaningful change. Everything TED does is driven by curiosity and made freely available via TED Talks on TED.com and through thousands of independently organized TEDx events around the world.',
        tedMainLink: 'Visit official TED.com'
      },
      city: {
        eyebrow: 'HOST CITY • ELBLĄG',
        title: 'Elbląg & The Market Gate',
        lead:
          'One of Poland’s oldest cities becomes a stage for conversations about the future. Naming our event after Elbląg’s historic Market Gate (Brama Targowa) is a deliberate tribute to local heritage.',
        gateTitle: 'Brama Targowa — A Threshold for Ideas',
        gateBody:
          'Built in the 14th century, the Gothic Market Gate (Brama Targowa) is Elbląg’s most iconic landmark and home to the famous legend of the Baker’s Apprentice. For centuries it served as an open gateway welcoming merchants, travelers, and fresh perspectives. For TEDxBramaTargowa, it symbolizes openness to dialogue and bold new thinking.',
        elblagTitle: 'Elbląg & The Old Town Library',
        elblagBody:
          'Founded in 1237, Elbląg grew through Hanseatic traditions of collaboration and cultural exchange. Today, right in the beautifully rebuilt Old Town steps away from the Market Gate, the Library in Elbląg brings together speakers and curious minds ready to share ideas worth spreading.',
        photo1Caption: '14th-century Market Gate (Brama Targowa) in Elbląg',
        photo2Caption: 'Old Town & Library in Elbląg'
      },
      speakers: {
        title: 'Speakers',
        lead: 'Our lineup of speakers for this edition will be announced gradually.',
        slotName: 'To be announced',
        slotTopic: 'Talk topic — in preparation'
      },
      program: {
        title: 'Event Program',
        lead: 'The detailed schedule for 12 June 2026 will be published ahead of registration.',
        slot1Title: 'Session I — Opening & Talks',
        slot2Title: 'Networking Break',
        slot3Title: 'Session II — Talks & Finale',
        slotPlaceholder: 'Session details coming soon'
      },
      tickets: {
        eyebrow: 'ATTENDEE REGISTRATION',
        title: 'TEDxBramaTargowa Tickets',
        desc:
          'Seating at our licensed TEDx event is limited. Use the button below to proceed directly to the official ticket store.',
        cta: 'Proceed to ticket shop',
        soonNotice: 'Ticket sales start soon'
      },
      contact: {
        eyebrow: 'CONTACT',
        title: 'Get in touch',
        lead:
          'Have a question about the event, partnerships, or joining our team? Reach out to us directly.',
        emailLabel: 'Direct email address',
        copyBtn: 'Copy email',
        copiedBtn: 'Copied!',
        city: 'Elbląg, Poland',
        venue: 'Library in Elbląg'
      },
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'Alex Morgan',
        emailLabel: 'Email address',
        emailPlaceholder: 'alex@example.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Your message...',
        submit: 'Send message',
        errorMsg: 'Please provide your name, a valid email address, and a message.',
        successMsg: 'Thank you! Your message has been received — we will get back to you soon.'
      },
      footer: {
        licenseSub:
          'Independent local event organized in Elbląg under official license from TED.',
        tedxLink: 'TEDx Program (TED.com)',
        copyright: '© 2026 TEDxBramaTargowa. All rights reserved.'
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. STAN APLIKACJI I PRZEŁĄCZANIE JĘZYKÓW (PL / EN)
     ------------------------------------------------------------------------ */
  const VALID_VIEWS = ['start', 'about', 'city', 'speakers', 'program', 'tickets', 'contact'];
  let currentLang = 'pl';
  let currentView = 'start';
  let isCopiedState = false;
  let lastFormState = null; // 'error' | 'success' | null

  function resolveKey(lang, path) {
    return path.split('.').reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : null),
      TRANS[lang]
    );
  }

  function applyLanguage(lang, animate = false) {
    if (!TRANS[lang]) return;
    currentLang = lang;

    const updateDOM = () => {
      document.documentElement.lang = lang;
      document.title = TRANS[lang].meta.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', TRANS[lang].meta.description);
      }

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        if (el.id === 'copy-email-btn' && isCopiedState) {
          el.textContent = TRANS[lang].contact.copiedBtn;
          return;
        }
        const val = resolveKey(lang, el.getAttribute('data-i18n'));
        if (val !== null) {
          el.textContent = val;
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const val = resolveKey(lang, el.getAttribute('data-i18n-placeholder'));
        if (val !== null) {
          el.setAttribute('placeholder', val);
        }
      });

      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const val = resolveKey(lang, el.getAttribute('data-i18n-aria'));
        if (val !== null) {
          el.setAttribute('aria-label', val);
        }
      });

      document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const val = resolveKey(lang, el.getAttribute('data-i18n-alt'));
        if (val !== null) {
          el.setAttribute('alt', val);
        }
      });

      const langToggleBtn = document.getElementById('lang-toggle');
      if (langToggleBtn) {
        langToggleBtn.setAttribute('aria-label', TRANS[lang].meta.toggleAria);
      }

      document.querySelectorAll('[data-lang-indicator]').forEach((ind) => {
        ind.classList.toggle('active', ind.getAttribute('data-lang-indicator') === lang);
      });

      // Aktualizacja widocznego komunikatu biletowego przy zmianie języka
      const ticketNotice = document.getElementById('ticket-status-notice');
      if (ticketNotice && !ticketNotice.hidden) {
        ticketNotice.textContent = TRANS[lang].tickets.soonNotice;
      }

      // Aktualizacja widocznego komunikatu formularza przy zmianie języka
      const formFeedback = document.getElementById('form-feedback');
      if (formFeedback && !formFeedback.hidden && lastFormState) {
        formFeedback.textContent =
          lastFormState === 'success' ? TRANS[lang].form.successMsg : TRANS[lang].form.errorMsg;
      }

      try {
        sessionStorage.setItem('tedx_lang', lang);
      } catch (_) {
        // Bezpieczny fallback
      }
    };

    if (animate) {
      document.body.classList.add('lang-fading');
      window.setTimeout(() => {
        updateDOM();
        document.body.classList.remove('lang-fading');
      }, 130);
    } else {
      updateDOM();
    }
  }

  /* ------------------------------------------------------------------------
     4. ROUTER WIELOZAKŁADKOWY SPA (BEZ PRZEŁADOWANIA STRONY)
     ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    if (mobileBtn && mainNav) {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    }
  }

  function switchView(targetView, updateHash = true) {
    const viewName = VALID_VIEWS.includes(targetView) ? targetView : 'start';
    currentView = viewName;

    // Ukryj pozostałe sekcje i pokaż wyłącznie wybrany widok z płynną animacją
    document.querySelectorAll('.tab-view').forEach((section) => {
      const isMatch = section.getAttribute('data-view') === viewName;
      if (isMatch) {
        section.hidden = false;
        section.classList.remove('is-active');
        // Wymuszenie reflow dla płynnego odtworzenia animacji wejścia
        void section.offsetWidth;
        section.classList.add('is-active');
      } else {
        section.hidden = true;
        section.classList.remove('is-active');
      }
    });

    // Podświetlenie aktywnej zakładki czerwoną linią LED
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const isActive = tab.getAttribute('data-tab-target') === viewName;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    // Stan aktywności przycisku CTA "Kup Bilet"
    document.querySelectorAll('.btn-buy-cta').forEach((cta) => {
      cta.classList.toggle('is-active', viewName === 'tickets');
    });

    if (updateHash && window.location.hash !== `#${viewName}`) {
      try {
        history.replaceState(null, '', `#${viewName}`);
      } catch (_) {
        // Ignoruj w środowiskach blokujących history API
      }
    }

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initRouter() {
    document.querySelectorAll('[data-tab-target]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const target = trigger.getAttribute('data-tab-target');
        switchView(target, true);
      });
    });

    window.addEventListener('hashchange', () => {
      const hashView = window.location.hash.replace('#', '').trim();
      if (VALID_VIEWS.includes(hashView) && hashView !== currentView) {
        switchView(hashView, false);
      }
    });

    // Obsługa menu mobilnego (hamburger)
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener('click', () => {
        const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', String(!expanded));
        mainNav.classList.toggle('is-open', !expanded);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
      });
    }

    // Odczyt początkowej zakładki z adresu URL (domyślnie 'start')
    const initialHash = window.location.hash.replace('#', '').trim();
    switchView(VALID_VIEWS.includes(initialHash) ? initialHash : 'start', false);
  }

  /* ------------------------------------------------------------------------
     5. ODLICZANIE DO WYDARZENIA (COUNTDOWN)
     ------------------------------------------------------------------------ */
  function getEffectiveTargetTime(nowMs) {
    const primary = new Date(EVENT_CONFIG.targetDateISO);
    if (!EVENT_CONFIG.rollForwardIfPast || primary.getTime() > nowMs) {
      return primary.getTime();
    }

    let year = new Date(nowMs).getFullYear();
    let nextEdition = new Date(`${year}-06-12T10:00:00+02:00`);
    while (nextEdition.getTime() <= nowMs) {
      year += 1;
      nextEdition = new Date(`${year}-06-12T10:00:00+02:00`);
    }
    return nextEdition.getTime();
  }

  function initCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const pad = (n) => String(n).padStart(2, '0');

    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, getEffectiveTargetTime(now) - now);

      daysEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
      hoursEl.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
      minutesEl.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
      secondsEl.textContent = pad(Math.floor((diff / 1000) % 60));
    };

    tick();
    window.setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     6. OBSŁUGA ZAKUPU BILETÓW ORAZ KONTAKTU
     ------------------------------------------------------------------------ */
  function initTicketsAndContact() {
    // Przycisk zakupu w zakładce "Bilety"
    const purchaseBtn = document.getElementById('ticket-purchase-btn');
    const ticketNotice = document.getElementById('ticket-status-notice');

    if (purchaseBtn) {
      purchaseBtn.addEventListener('click', () => {
        const url = (EVENT_CONFIG.ticketShopUrl || '').trim();
        if (!url || url === '#') {
          if (ticketNotice) {
            ticketNotice.textContent = TRANS[currentLang].tickets.soonNotice;
            ticketNotice.hidden = false;
          }
          return;
        }
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }

    // Kopiowanie adresu e-mail
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(EVENT_CONFIG.contactEmail);
          }
          isCopiedState = true;
          copyBtn.textContent = TRANS[currentLang].contact.copiedBtn;
          window.setTimeout(() => {
            isCopiedState = false;
            copyBtn.textContent = TRANS[currentLang].contact.copyBtn;
          }, 2200);
        } catch (_) {
          window.location.href = `mailto:${EVENT_CONFIG.contactEmail}`;
        }
      });
    }

    // Formularz kontaktowy
    const form = document.getElementById('contact-form');
    const feedbackEl = document.getElementById('form-feedback');

    if (form && feedbackEl) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameVal = form.elements.name.value.trim();
        const emailVal = form.elements.email.value.trim();
        const msgVal = form.elements.message.value.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

        feedbackEl.hidden = false;

        if (!nameVal || !validEmail || !msgVal) {
          lastFormState = 'error';
          feedbackEl.className = 'form-feedback is-error';
          feedbackEl.textContent = TRANS[currentLang].form.errorMsg;
          return;
        }

        lastFormState = 'success';
        feedbackEl.className = 'form-feedback is-success';
        feedbackEl.textContent = TRANS[currentLang].form.successMsg;
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. PEŁNOEKRANOWE KINOWE TŁO IMAX LED NA STRONIE GŁÓWNEJ (60FPS CANVAS)
     ------------------------------------------------------------------------ */
  function initImaxBackground(gateDataUri) {
    const canvas = document.getElementById('imax-bg-canvas');
    if (!canvas || !gateDataUri) return;

    const ctx = canvas.getContext('2d');
    const W = canvas.width;  // 1600
    const H = canvas.height; // 900
    const DURATION = 16000;  // 16-sekundowa płynna pętla przenikania ujęć w tle

    // Przygotowanie wyciętej sylwetki bramy AI na buforze offscreen
    const gateBuffer = document.createElement('canvas');
    gateBuffer.width = 600;
    gateBuffer.height = 428;
    let gateReady = false;

    const rawImg = new Image();
    rawImg.onload = () => {
      const gCtx = gateBuffer.getContext('2d');
      const poly = [
        [300, 33], [397, 175], [432, 198], [416, 216], [416, 226],
        [451, 260], [451, 409], [148, 409], [148, 260], [183, 226],
        [183, 216], [167, 198], [203, 175]
      ];
      gCtx.save();
      gCtx.beginPath();
      poly.forEach(([px, py], i) => (i === 0 ? gCtx.moveTo(px, py) : gCtx.lineTo(px, py)));
      gCtx.closePath();
      gCtx.clip();
      gCtx.drawImage(rawImg, 0, 0, 600, 428);
      gCtx.restore();
      gateReady = true;
    };
    rawImg.src = gateDataUri;

    // 96 pływających czerwonych kropek LED w 3 warstwach głębi (mikro-iskry, jasne diody LED i miękki bokeh IMAX)
    const embers = Array.from({ length: 96 }, (_, i) => {
      const layer = i % 8 === 0 ? 2 : i % 3 === 0 ? 1 : 0; // 2: bokeh, 1: jasna kropka LED, 0: daleka iskra
      return {
        x: (i * 173.7) % W,
        y: (i * 97.3) % H,
        layer,
        r: layer === 2 ? 5.5 + (i % 4) * 2.2 : layer === 1 ? 1.8 + (i % 3) * 0.75 : 0.9 + (i % 3) * 0.4,
        vx: (layer === 2 ? 0.12 : 0.16 + (i % 5) * 0.06) * (i % 2 === 0 ? 1 : -0.7),
        vy: -(0.16 + layer * 0.08 + (i % 4) * 0.09),
        swayAmp: 0.25 + (i % 4) * 0.18,
        swayFreq: 0.0008 + (i % 5) * 0.00035,
        pulseFreq: 0.0015 + (i % 6) * 0.0006,
        phase: i * 1.37,
        baseAlpha: layer === 2 ? 0.22 : layer === 1 ? 0.68 : 0.36
      };
    });

    // Delikatna paralaksa kursora dla efektu głębi przestrzennej IMAX
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    window.addEventListener(
      'pointermove',
      (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 28;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 18;
      },
      { passive: true }
    );

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const smoothstep = (e0, e1, x) => {
      const t = clamp01((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };

    // Anamorficzna czerwona flara soczewkowa IMAX przemykająca przez tło
    function drawAnamorphicFlare(cx, cy, halfWidth, intensity) {
      if (intensity <= 0.01) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const beam = ctx.createLinearGradient(cx - halfWidth, cy, cx + halfWidth, cy);
      beam.addColorStop(0, 'rgba(230, 43, 30, 0)');
      beam.addColorStop(0.3, `rgba(230, 43, 30, ${(0.42 * intensity).toFixed(3)})`);
      beam.addColorStop(0.5, `rgba(255, 215, 210, ${(0.85 * intensity).toFixed(3)})`);
      beam.addColorStop(0.7, `rgba(230, 43, 30, ${(0.42 * intensity).toFixed(3)})`);
      beam.addColorStop(1, 'rgba(230, 43, 30, 0)');

      ctx.fillStyle = beam;
      ctx.fillRect(cx - halfWidth, cy - 2.5, halfWidth * 2, 5);

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, halfWidth * 0.48);
      glow.addColorStop(0, `rgba(230, 43, 30, ${(0.34 * intensity).toFixed(3)})`);
      glow.addColorStop(0.5, `rgba(180, 18, 12, ${(0.12 * intensity).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.restore();
    }

    // Rysowanie przenikającego kadru kamery z grafiką AI Bramy Targowej w tle
    function drawAtmosphericGateShot(alpha, screenX, screenY, zoom, focusX, focusY) {
      if (alpha <= 0.005 || !gateReady) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      const aura = ctx.createRadialGradient(screenX, screenY, 20, screenX, screenY, H * 0.68);
      aura.addColorStop(0, 'rgba(230, 43, 30, 0.3)');
      aura.addColorStop(0.55, 'rgba(130, 10, 6, 0.1)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      ctx.translate(screenX, screenY);
      ctx.scale(zoom, zoom);
      ctx.translate(-focusX, -focusY);
      ctx.drawImage(gateBuffer, 0, 0);
      ctx.restore();
    }

    // Wielki świetlny znak X przemykający w głębi tła
    function drawBackgroundNeonX(cx, cy, scale, alpha) {
      if (alpha <= 0.005) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;

      const xPath = new Path2D(
        'M-260 -230 H-150 L0 -22 L150 -230 H260 L68 0 L268 230 H158 L0 22 L-158 230 H-268 L-68 0 Z'
      );

      ctx.shadowColor = '#E62B1E';
      ctx.shadowBlur = 48;
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#E62B1E';
      ctx.stroke(xPath);

      ctx.shadowBlur = 14;
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#ff9e96';
      ctx.stroke(xPath);
      ctx.restore();
    }

    let elapsed = 0;
    let lastTs = performance.now();
    let gatePresence = 1.0;

    function renderBg(now) {
      const dt = Math.min(80, now - lastTs);
      lastTs = now;

      elapsed = (elapsed + dt) % DURATION;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

      // Na zakładkach tekstowych sylwetka bramy w tle łagodnie przygasa, a flary IMAX i pływające kropki LED działają wszędzie w pełni
      const targetPresence = currentView === 'start' ? 1.0 : 0.35;
      gatePresence += (targetPresence - gatePresence) * 0.04;

      const t = elapsed / 1000; // 0..16s

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      // Ujęcie 1 (0.0 - 6.2s) + końcówka pętli (14.4 - 16.0s): Powolny kinowy najazd makro na stalowe żebra i szczyt bramy
      const a1 = (1 - smoothstep(4.6, 6.2, t)) + smoothstep(14.4, 16.0, t);
      if (a1 > 0) {
        const prog1 = t < 8 ? t / 6.2 : (t - 14.4) / 7.8;
        drawAtmosphericGateShot(
          clamp01(a1) * 0.62 * gatePresence,
          W * 0.44 - smoothMouseX * 0.5,
          H * 0.5 - smoothMouseY * 0.5,
          3.05 - prog1 * 0.38,
          300,
          135 + prog1 * 80
        );
        drawAnamorphicFlare(W * (0.25 + prog1 * 0.35), H * 0.32, W * 0.44, clamp01(a1) * 0.52);
      }

      // Ujęcie 2 (4.6 - 11.2s): Płynne przenikanie do zbliżenia na czerwony neon "X" i przejazd flary IMAX przez ekran
      const a2 = smoothstep(4.6, 6.2, t) * (1 - smoothstep(9.6, 11.2, t));
      if (a2 > 0) {
        const prog2 = clamp01((t - 4.6) / 6.6);
        drawAtmosphericGateShot(
          a2 * 0.66 * gatePresence,
          W * (0.38 + prog2 * 0.14) - smoothMouseX * 0.5,
          H * 0.52 - smoothMouseY * 0.5,
          2.55 - prog2 * 0.42,
          300,
          245
        );
        drawAnamorphicFlare(W * (0.18 + prog2 * 0.64), H * 0.52, W * 0.54, a2 * 0.8);
      }

      // Ujęcie 3 (9.6 - 16.0s): Panoramiczny odjazd z rozbłyskiem monumentalnego czerwonego LED "X" w głębi sceny
      const a3 = smoothstep(9.6, 11.2, t) * (1 - smoothstep(14.4, 16.0, t));
      if (a3 > 0) {
        const prog3 = clamp01((t - 9.6) / 6.4);
        drawBackgroundNeonX(W * 0.46, H * 0.5, 1.35 + prog3 * 0.22, a3 * 0.52 * gatePresence);
        drawAtmosphericGateShot(
          a3 * 0.58 * gatePresence,
          W * 0.46 - smoothMouseX * 0.5,
          H * 0.54 - smoothMouseY * 0.5,
          1.75 + prog3 * 0.2,
          300,
          230
        );
        drawAnamorphicFlare(W * 0.48, H * (0.68 - prog3 * 0.22), W * 0.55, a3 * 0.65);
      }

      // Pływające czerwone kropki LED i miękkie kule bokeh IMAX na całej stronie
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      embers.forEach((p) => {
        const sway = Math.sin(now * p.swayFreq + p.phase) * p.swayAmp;
        p.x = (p.x + p.vx + sway + W) % W;
        p.y = (p.y + p.vy + H) % H;

        const px = (p.x + smoothMouseX * (0.4 + p.layer * 0.45) + W) % W;
        const py = (p.y + smoothMouseY * (0.4 + p.layer * 0.45) + H) % H;
        const pulse = 0.68 + 0.32 * Math.sin(now * p.pulseFreq + p.phase);
        const alpha = p.baseAlpha * pulse;

        if (p.layer === 2) {
          // Miękka kinowa kula bokeh LED
          const bokeh = ctx.createRadialGradient(px, py, 0, px, py, p.r * 2.4);
          bokeh.addColorStop(0, `rgba(255, 95, 80, ${alpha.toFixed(3)})`);
          bokeh.addColorStop(0.45, `rgba(230, 43, 30, ${(alpha * 0.45).toFixed(3)})`);
          bokeh.addColorStop(1, 'rgba(230, 43, 30, 0)');
          ctx.fillStyle = bokeh;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.layer === 1) {
          // Wyrazista świecąca kropka LED z poświatą i jasnym rdzeniem
          const halo = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.2);
          halo.addColorStop(0, `rgba(255, 195, 188, ${alpha.toFixed(3)})`);
          halo.addColorStop(0.35, `rgba(230, 43, 30, ${(alpha * 0.75).toFixed(3)})`);
          halo.addColorStop(1, 'rgba(230, 43, 30, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Drobna iskra w głębi planu
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 62, 48, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      });
      ctx.restore();

      window.requestAnimationFrame(renderBg);
    }

    window.requestAnimationFrame(renderBg);
  }

  /* ------------------------------------------------------------------------
     8. START APLIKACJI
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    let initialLang = 'pl';
    try {
      const saved = sessionStorage.getItem('tedx_lang');
      if (saved === 'pl' || saved === 'en') {
        initialLang = saved;
      }
    } catch (_) {
      initialLang = 'pl';
    }

    applyLanguage(initialLang, false);

    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'pl' ? 'en' : 'pl', true);
      });
    }

    initRouter();
    initCountdown();
    initTicketsAndContact();

    // Wczytanie zaszytej w kodzie grafiki Bramy Targowej do sekcji Hero oraz kinowego tła IMAX
    const gateSvgImg = document.getElementById('hero-gate-svg-img');
    const embeddedUri = typeof GATE_ARTWORK_DATA_URI === 'string' ? GATE_ARTWORK_DATA_URI : '';
    if (gateSvgImg && embeddedUri) {
      gateSvgImg.setAttribute('href', embeddedUri);
    }
    initImaxBackground(embeddedUri);
  });
})();

/* ==========================================================================
   8. ZASZYTA GRAFIKA BRAMY TARGOWEJ (DATA URI — BRAK OSOBNYCH PLIKÓW OBRAZKÓW)
   ========================================================================== */
const GATE_ARTWORK_DATA_URI = 'data:image/jpeg;base64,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';
