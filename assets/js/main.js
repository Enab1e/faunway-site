/* Faunway — site behavior. No dependencies. */
(() => {
  'use strict';

  /*
   * Where the forms send their data. Leave empty until a form service is chosen
   * (for example Formspree, Netlify Forms, or your own endpoint). While empty, the
   * forms validate input and tell the visitor that nothing was sent.
   */
  const FORM_ENDPOINTS = {
    early: '',
    business: ''
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Header border on scroll */
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Mobile navigation */
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    const label = toggle.querySelector('.visually-hidden');
    const icon = toggle.querySelector('use');
    const setNav = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      icon.setAttribute('href', open ? '#i-close' : '#i-menu');
      label.textContent = open ? 'Close menu' : 'Menu';
    };
    toggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 1041px)').addEventListener('change', (event) => {
      if (event.matches) setNav(false);
    });
  }

  /* Hero app preview: switching pets changes the map and the results */
  const PETS = {
    kiwi: {
      query: 'Boarding for parrots',
      title: 'For Kiwi, a parrot',
      results: [
        { name: 'Bird boarding and sitting', tags: ['Parrots welcome'], type: 'place', x: 30, y: 34, meta: '2.1 mi' },
        { name: 'Avian veterinary clinic', tags: ['Sees birds'], type: 'place', x: 70, y: 28, meta: '3.4 mi' },
        { name: 'In-home pet sitter', tags: ['Birds OK'], type: 'mobile', x: 58, y: 66, r: 34, meta: 'Comes to you' }
      ]
    },
    milo: {
      query: 'Groomer for large dogs',
      title: 'For Milo, a golden retriever',
      results: [
        { name: 'Large-breed grooming salon', tags: ['Large dogs'], type: 'place', x: 24, y: 60, meta: '0.8 mi' },
        { name: 'Mobile dog groomer', tags: ['Large dogs'], type: 'mobile', x: 66, y: 36, r: 40, meta: 'Comes to you' },
        { name: 'Self-service dog wash', tags: ['Large tubs'], type: 'place', x: 80, y: 74, meta: '1.6 mi' }
      ]
    },
    pebble: {
      query: 'Emergency care for reptiles',
      title: 'For Pebble, a leopard gecko',
      results: [
        { name: 'Exotic animal emergency hospital', tags: ['Treats reptiles', 'Open 24/7'], type: 'place', x: 76, y: 24, meta: '6.2 mi' },
        { name: 'Reptile and amphibian vet', tags: ['Treats reptiles'], type: 'place', x: 20, y: 40, meta: '4.5 mi' },
        { name: 'Exotic vet video consult', tags: ['Reptiles'], type: 'online', meta: 'Online' }
      ]
    },
    juniper: {
      query: 'Mobile equine vet',
      title: 'For Juniper, a horse',
      results: [
        { name: 'Mobile equine veterinarian', tags: ['Horses and ponies'], type: 'mobile', x: 36, y: 44, r: 54, meta: 'Comes to you' },
        { name: 'Equine dental specialist', tags: ['Horses'], type: 'mobile', x: 74, y: 62, r: 36, meta: 'Comes to you' },
        { name: 'Equine hospital', tags: ['Horses'], type: 'place', x: 84, y: 20, meta: '18 mi' }
      ]
    }
  };

  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const chips = Array.from(demo.querySelectorAll('[data-pet]'));
    const pins = Array.from(demo.querySelectorAll('[data-pin]'));
    const areas = Array.from(demo.querySelectorAll('[data-area]'));
    const list = demo.querySelector('[data-results]');
    const query = demo.querySelector('[data-query]');
    const title = demo.querySelector('[data-sheet-title]');
    let swapTimer = 0;

    const el = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };

    const renderList = (pet) => {
      list.replaceChildren(...pet.results.map((result, i) => {
        const item = el('li', 'result');
        const num = el('span', i === 0 ? 'result-num is-top' : 'result-num', String(i + 1));
        num.setAttribute('aria-hidden', 'true');
        const body = el('span', 'result-body');
        const tags = el('span', 'result-tags');
        result.tags.forEach((tag) => tags.append(el('span', 'tag', tag)));
        body.append(el('span', 'result-name', result.name), tags);
        item.append(num, body, el('span', 'result-meta', result.meta));
        return item;
      }));
      title.textContent = pet.title;
      query.textContent = pet.query;
    };

    const renderMap = (pet) => {
      pins.forEach((pin, i) => {
        const result = pet.results[i];
        const area = areas[i];
        const onMap = result && result.type !== 'online';
        pin.classList.toggle('is-hidden', !onMap);
        pin.classList.toggle('is-mobile', Boolean(result && result.type === 'mobile'));
        area.classList.toggle('is-visible', Boolean(result && result.type === 'mobile'));
        if (onMap) {
          pin.style.left = result.x + '%';
          pin.style.top = result.y + '%';
        }
        if (result && result.type === 'mobile') {
          area.style.left = result.x + '%';
          area.style.top = result.y + '%';
          area.style.width = result.r + '%';
        }
      });
    };

    const show = (key) => {
      const pet = PETS[key];
      if (!pet) return;
      chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.pet === key)));
      renderMap(pet);
      window.clearTimeout(swapTimer);
      if (reduceMotion.matches) {
        renderList(pet);
        return;
      }
      list.classList.add('is-updating');
      swapTimer = window.setTimeout(() => {
        renderList(pet);
        list.classList.remove('is-updating');
      }, 220);
    };

    demo.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-pet]');
      if (chip) show(chip.dataset.pet);
    });

    // Draw the default pet's service areas without re-rendering the list.
    renderMap(PETS.kiwi);
    // After the page-load sequence, pins only move in response to the visitor.
    window.setTimeout(() => demo.classList.add('is-ready'), 1800);
  }

  /* Services filter: dim service types that don't apply to the chosen animal */
  const filter = document.querySelector('[data-filter]');
  if (filter) {
    const cards = Array.from(document.querySelectorAll('[data-services] [data-for]'));
    const status = document.querySelector('[data-filter-status]');
    const names = {
      'dog-cat': 'dogs and cats',
      small: 'small mammals',
      bird: 'birds',
      reptile: 'reptiles and amphibians',
      fish: 'fish',
      horse: 'horses',
      exotic: 'exotic animals'
    };

    filter.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter-value]');
      if (!button) return;
      const value = button.dataset.filterValue;
      filter.querySelectorAll('[data-filter-value]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

      let matches = 0;
      cards.forEach((card) => {
        const forList = card.dataset.for.split(' ');
        const match = value === 'all' || forList.includes('all') || forList.includes(value);
        card.classList.toggle('is-dimmed', !match);
        if (match) matches += 1;
      });

      status.textContent = value === 'all'
        ? `All ${cards.length} service types.`
        : `${matches} of ${cards.length} service types apply to ${names[value]}.`;
    });
  }

  /* Forms */
  const MESSAGES = {
    early: "You're on the list. We'll email you when Faunway launches.",
    business: "Thanks. We'll contact you at the email you provided."
  };
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const labelFor = (form, field) => {
    const label = form.querySelector(`label[for="${field.id}"]`);
    return label ? label.childNodes[0].textContent.trim() : field.name;
  };

  const validate = (form) => {
    const missing = [];
    let firstInvalid = null;

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      if (field.type === 'checkbox' || field.closest('.hp')) return;
      const value = field.value.trim();
      const error = field.id ? form.querySelector(`#${field.id}-error`) : null;
      let message = '';

      if (field.required && !value) {
        missing.push(labelFor(form, field));
      } else if (field.type === 'email' && value && !EMAIL.test(value)) {
        message = 'Enter an email address like name@example.com.';
      } else if (field.type === 'url' && value && !field.validity.valid) {
        message = 'Enter a full web address that starts with https://';
      }

      const invalid = (field.required && !value) || Boolean(message);
      field.setAttribute('aria-invalid', String(invalid));
      if (error) {
        error.textContent = message;
        error.hidden = !message;
      }
      if (invalid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return { ok: false, missing };
    }
    return { ok: true, missing };
  };

  document.querySelectorAll('[data-form]').forEach((form) => {
    const kind = form.dataset.form;
    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('[type="submit"]');

    const setStatus = (type, text) => {
      status.className = `form-status ${type}`;
      status.textContent = text;
    };

    form.addEventListener('input', (event) => {
      const field = event.target;
      if (field.getAttribute('aria-invalid') === 'true') {
        field.setAttribute('aria-invalid', 'false');
        const error = field.id ? form.querySelector(`#${field.id}-error`) : null;
        if (error) error.hidden = true;
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      setStatus('', '');

      const result = validate(form);
      if (!result.ok) {
        if (result.missing.length) setStatus('is-error', `Please fill in: ${result.missing.join(', ')}.`);
        return;
      }

      // Bots tend to fill the hidden field. Quietly accept and drop the submission.
      const trap = form.querySelector('[name="company_site"]');
      if (trap && trap.value) {
        form.reset();
        setStatus('is-success', MESSAGES[kind]);
        return;
      }

      const endpoint = FORM_ENDPOINTS[kind];
      if (!endpoint) {
        setStatus('is-info', "This form isn't connected yet, so nothing was sent.");
        return;
      }

      submit.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        setStatus('is-success', MESSAGES[kind]);
      } catch (error) {
        setStatus('is-error', "We couldn't send the form. Check your connection and try again.");
      } finally {
        submit.disabled = false;
      }
    });
  });

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
