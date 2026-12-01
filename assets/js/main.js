(() => {
  'use strict';

  const monthlyPrice = 199;
  const annualPrice = 1990;
  const monthlyPlanYear = monthlyPrice * 12;
  const annualSavings = monthlyPlanYear - annualPrice;
  const kitMinimum = 3894;
  const kitMaximum = 4720;
  const whatsappBase = 'https://wa.me/51942993152?text=';
  const appBaseUrl = 'https://api-44-218-72-244.sslip.io';

  const nav = document.querySelector('#main-nav');
  const menuButton = document.querySelector('.menu-toggle');
  const toast = document.querySelector('#aviso');
  const numberInput = document.querySelector('#unit-number');
  const slider = document.querySelector('#unit-slider');
  const unitError = document.querySelector('#unit-error');
  const plan = document.querySelector('#quote-plan');
  const kit = document.querySelector('#quote-kit');
  const customProposal = document.querySelector('#quote-custom');
  const mapFrame = document.querySelector('.contact-map iframe');
  const whatsappLinks = document.querySelectorAll('[data-whatsapp]');
  const minUnits = Number(numberInput.min);
  const maxUnits = Number(numberInput.max);
  const result = {
    perUnit: document.querySelector('#result-unit'),
    month: document.querySelector('#result-month'),
    year: document.querySelector('#result-year'),
    install: document.querySelector('#result-install'),
    commitment: document.querySelector('#result-install-note'),
    savings: document.querySelector('#result-saving'),
    savingsRow: document.querySelector('#result-saving-row'),
    kit: document.querySelector('#result-kit'),
    kitRow: document.querySelector('#result-kit-row'),
    kitPerUnit: document.querySelector('#result-kit-unit'),
    kitPerUnitRow: document.querySelector('#result-kit-unit-row'),
  };
  const planSavings = document.querySelector('#plan-saving');
  const planPrices = {
    free: document.querySelector('[data-price="free"]'),
    monthly: document.querySelector('[data-price="monthly"]'),
    annual: document.querySelector('[data-price="annual"]'),
  };
  let units = Number(numberInput.value);
  let language;
  let messages;
  let moneyWithCents;
  let moneyWithoutCents;
  let toastTimeout;

  function money(amount, showCents = true) {
    const formatter = showCents ? moneyWithCents : moneyWithoutCents;
    if (language === 'en') return formatter.format(amount);

    // Match the decimal comma and spaced thousands in Rumi’s Spanish pricing.
    const separators = { decimal: ',', group: '\u202f' };
    return formatter.formatToParts(amount).map(({ type, value }) => separators[type] ?? value).join('');
  }

  function priceRange(minimum, maximum, showCents) {
    return money(minimum, showCents) + ' – ' + money(maximum, showCents);
  }

  function renderQuote() {
    const annual = plan.value === 'annual';
    const annualCost = annual ? annualPrice : monthlyPlanYear;
    const monthlyCost = annual ? annualPrice / 12 : monthlyPrice;
    const perUnit = money(monthlyCost / units);
    const installation = messages[annual ? 'quote.free' : 'quote.toBeQuoted'];

    result.perUnit.textContent = '≈ ' + perUnit;
    result.month.textContent = money(monthlyCost, annual);
    result.year.textContent = money(annualCost, false);
    result.install.textContent = installation;
    result.commitment.hidden = !annual;
    result.savingsRow.hidden = !annual;
    result.savings.textContent = money(annualSavings, false);
    result.kitRow.hidden = !kit.checked;
    result.kitPerUnitRow.hidden = !kit.checked;
    customProposal.hidden = units <= 100;

    const lines = [messages['whatsapp.quote']];
    if (units > 100) lines.push(messages['whatsapp.large']);
    lines.push(
      '',
      messages['quote.units'] + ': ' + units,
      messages['quote.plan'] + ': ' + messages[annual ? 'plans.annual' : 'plans.monthly'],
      messages['quote.buildingMonthly'] + ': ' + result.month.textContent,
      messages['quote.buildingAnnual'] + ': ' + result.year.textContent,
      result.perUnit.textContent + ' ' + messages['quote.unitMonthly'],
      messages['quote.installation'] + ': ' + installation,
    );
    if (annual) {
      lines.push(messages['quote.commitment'], messages['quote.saving'] + ': ' + result.savings.textContent);
    }
    if (kit.checked) {
      result.kit.textContent = priceRange(kitMinimum, kitMaximum, false);
      result.kitPerUnit.textContent = priceRange(kitMinimum / units, kitMaximum / units, true);
      lines.push(
        messages['quote.kitCost'] + ': ' + result.kit.textContent,
        messages['quote.kitUnit'] + ': ' + result.kitPerUnit.textContent,
      );
    } else {
      lines.push(messages['quote.noKit']);
    }

    whatsappLinks.forEach((link) => {
      const kind = link.dataset.whatsapp;
      const message = kind === 'quote' ? lines.join('\n') : messages['whatsapp.' + kind];
      link.href = whatsappBase + encodeURIComponent(message);
    });
  }

  function setNumberError(invalid) {
    unitError.hidden = !invalid;
    numberInput.setAttribute('aria-invalid', String(invalid));
  }

  function readInteger() {
    const raw = numberInput.value;
    const integer = Number(raw);
    return /^\d+$/.test(raw) && Number.isSafeInteger(integer) ? integer : NaN;
  }

  function updateUnits(value, normalizeInput) {
    units = value;
    slider.value = String(value);
    if (normalizeInput) numberInput.value = String(value);
    setNumberError(false);
    renderQuote();
  }

  slider.addEventListener('input', () => updateUnits(Number(slider.value), true));
  numberInput.addEventListener('input', () => {
    const value = readInteger();
    if (!Number.isInteger(value) || value < minUnits || value > maxUnits) {
      setNumberError(true);
      return;
    }
    updateUnits(value, false);
  });
  numberInput.addEventListener('blur', () => {
    const value = readInteger();
    const normalized = Number.isInteger(value) ? Math.min(maxUnits, Math.max(minUnits, value)) : units;
    updateUnits(normalized, true);
  });
  plan.addEventListener('change', renderQuote);
  kit.addEventListener('change', renderQuote);

  function menuIsOpen() {
    return menuButton.getAttribute('aria-expanded') === 'true';
  }

  function setMenu(open) {
    const key = open ? 'a11y.menuClose' : 'a11y.menuOpen';
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('data-i18n-aria-label', key);
    menuButton.setAttribute('aria-label', messages[key]);
  }

  menuButton.addEventListener('click', () => {
    const open = !menuIsOpen();
    setMenu(open);
    if (open) nav.querySelector('a').focus();
  });
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!menuIsOpen() || !link) return;

    setMenu(false);
    const destination = document.querySelector(link.hash);
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (menuIsOpen() && !nav.contains(event.target) && !menuButton.contains(event.target)) {
      const focusInMenu = nav.contains(document.activeElement);
      setMenu(false);
      if (focusInMenu) menuButton.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuIsOpen()) {
      setMenu(false);
      menuButton.focus();
    }
    if (event.key === 'Enter' && event.target === numberInput) numberInput.blur();
  });
  matchMedia('(min-width: 72rem)').addEventListener('change', ({ matches }) => {
    if (matches && menuIsOpen()) setMenu(false);
  });

  document.querySelectorAll('[data-app-path]').forEach((action) => {
    const destination = new URL(action.dataset.appPath, appBaseUrl).href;
    if (action instanceof HTMLAnchorElement) {
      action.href = destination;
    } else {
      action.addEventListener('click', () => {
        if (menuIsOpen()) setMenu(false);
        window.location.assign(destination);
      });
    }
  });

  document.querySelectorAll('[data-placeholder]').forEach((placeholder) => {
    placeholder.addEventListener('click', (event) => {
      event.preventDefault();
      clearTimeout(toastTimeout);
      toast.textContent = messages['nav.soon'];
      toastTimeout = setTimeout(() => { toast.textContent = ''; }, 3000);
    });
  });

  document.addEventListener('rumi:languagechange', (event) => {
    ({ language, dictionary: messages } = event.detail);
    const mapUrl = new URL(mapFrame.src);
    if (mapUrl.searchParams.get('hl') !== language) {
      mapUrl.searchParams.set('hl', language);
      mapFrame.src = mapUrl.href;
    }
    const locale = language === 'en' ? 'en-US' : 'es-PE';
    const currencyOptions = { style: 'currency', currency: 'PEN', useGrouping: 'always' };
    moneyWithCents = new Intl.NumberFormat(locale, currencyOptions);
    moneyWithoutCents = new Intl.NumberFormat(locale, { ...currencyOptions, maximumFractionDigits: 0 });
    planPrices.free.textContent = money(0, false);
    planPrices.monthly.textContent = money(monthlyPrice, false);
    planPrices.annual.textContent = money(annualPrice, false);
    planSavings.textContent = messages['plans.saving'].replace('{amount}', money(annualSavings, false));
    if (toast.textContent) toast.textContent = messages['nav.soon'];
    renderQuote();
  });
})();
