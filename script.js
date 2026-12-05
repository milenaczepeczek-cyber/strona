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
     7. START APLIKACJI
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
  });
})();
