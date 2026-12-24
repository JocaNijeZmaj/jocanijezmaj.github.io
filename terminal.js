/* Portfolio terminal. Everything here is simulated: nothing is executed or fetched. */
(() => {
  'use strict';

  if (window.PortfolioTerminal) return;
  if (!('HTMLDialogElement' in window) || !HTMLDialogElement.prototype.showModal) return;

  const GITHUB = 'https://github.com/JocaNijeZmaj';
  const LINKEDIN = 'https://www.linkedin.com/in/jovan-jovanovic-9579971a2/';
  const MAX_ENTRIES = 80;
  const HISTORY_LIMIT = 50;
  const CHIPS = ['help', 'whoami', 'skills', 'work', 'contact', 'kubectl get pods', 'clear', 'exit'];

  /* DOM helpers: strings only ever become text nodes. */
  const el = (tag, className, ...children) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  };
  const line = (text, tone) => el('p', tone ? `jt-line jt-${tone}` : 'jt-line', text);
  const link = (label, href) => {
    const a = el('a', 'jt-link', label);
    a.href = href;
    if (!href.startsWith('#')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.append(el('span', 'jt-sr', ' (opens in a new tab)'));
    }
    return a;
  };
  const links = (...items) => el('p', 'jt-links', ...items.map(([label, href]) => link(label, href)));
  const rows = (pairs) => el('dl', 'jt-rows', ...pairs.flatMap(
    ([term, description]) => [el('dt', '', term), el('dd', '', description)]
  ));

  const podTable = () => {
    const data = [
      ['coffee-brewer-0', '1/1', 'Running', '0', '4h'],
      ['yaml-indent-checker', '1/1', 'Running', '7', '2d'],
      ['rubber-duck-debugger', '1/1', 'Running', '0', '9d'],
      ['works-on-my-machine', '0/1', 'Pending', '0', '1m'],
      ['friday-deploy', '0/1', 'Blocked', '0', '0s']
    ];
    const head = el('tr', '', ...['NAME', 'READY', 'STATUS', 'RESTARTS', 'AGE'].map((name) => {
      const th = el('th', '', name);
      th.scope = 'col';
      return th;
    }));
    const body = data.map((cells, index) => {
      const tr = el('tr', '', ...cells.map((cell, i) => el(
        'td', i === 2 ? (cell === 'Running' ? 'jt-ok' : 'jt-warn') : '', cell
      )));
      tr.style.setProperty('--jt-row', index);
      return tr;
    });
    const table = el('table', 'jt-table',
      el('caption', 'jt-sr', 'Simulated Kubernetes pods'),
      el('thead', '', head),
      el('tbody', '', ...body));
    const wrap = el('div', 'jt-scroll', table);
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Simulated pod list');
    return wrap;
  };

  const commands = new Map([
    ['help', {
      about: 'list available commands',
      run: () => [
        rows([...commands].map(([name, command]) => [name, command.about])),
        line('Tab completes. ↑ and ↓ browse history. Ctrl+L clears. Esc closes.', 'dim')
      ]
    }],
    ['whoami', {
      about: 'who this portfolio belongs to',
      run: () => [
        line('Jovan Jovanović', 'strong'),
        line('DevOps Engineer at Devolution · Niš, Serbia'),
        links(['Experience', '#experience'], ['Work', '#work'])
      ]
    }],
    ['skills', {
      about: 'tools and topics',
      run: () => [
        rows(Array.from(document.querySelectorAll('#skills h3'), heading => [
          heading.textContent, heading.parentElement.querySelector('.meta').textContent
        ])),
        links(['Full skills section', '#skills'])
      ]
    }],
    ['work', {
      about: 'client work and responsibilities',
      run: () => [
        rows(Array.from(document.querySelectorAll('#work summary'), item => [
          item.querySelector('.idx').textContent, item.querySelector('strong').textContent
        ])),
        links(['Explore my work', '#work'], ['Experience', '#experience'])
      ]
    }],
    ['credentials', {
      about: 'AWS certifications and education',
      run: () => [
        ...Array.from(document.querySelectorAll('.cert'), badge =>
          links(['AWS Certified ' + badge.querySelector('h3').textContent, badge.href])),
        links(['Certifications and education', '#credentials'])
      ]
    }],
    ['contact', {
      about: 'ways to get in touch',
      run: () => [
        links(['LinkedIn', LINKEDIN], ['GitHub', GITHUB], ['Contact section', '#contact'])
      ]
    }],
    ['kubectl get pods', {
      about: 'simulated, for fun',
      run: () => [
        line('# simulation: no cluster is contacted', 'dim'),
        podTable(),
        line('friday-deploy is blocked by policy: it is Friday somewhere.', 'dim')
      ]
    }],
    ['clear', { about: 'clear the screen' }],
    ['exit', { about: 'close the terminal' }]
  ]);

  /* ---------- Build ---------- */
  const dialog = el('dialog', 'jt');
  dialog.id = 'portfolio-terminal';
  dialog.setAttribute('aria-labelledby', 'jt-title');

  const title = el('h2', 'jt-title', 'jovan@devops: ~');
  title.id = 'jt-title';
  const closeButton = el('button', 'jt-close', '×');
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Close terminal');
  const lamp = el('span', 'jt-lamp');
  lamp.setAttribute('aria-hidden', 'true');
  const header = el('header', 'jt-header', lamp, title, el('span', 'jt-badge', 'simulated shell'), closeButton);

  const log = el('div', 'jt-log');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', 'Terminal output');
  log.tabIndex = 0;

  const chips = el('div', 'jt-chips', ...CHIPS.map((name) => {
    const chip = el('button', 'jt-chip', name);
    chip.type = 'button';
    chip.dataset.jtCommand = name;
    return chip;
  }));
  chips.setAttribute('role', 'group');
  chips.setAttribute('aria-label', 'Quick commands');

  const input = el('input', 'jt-input');
  input.type = 'text';
  input.id = 'jt-input';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.maxLength = 80;
  input.setAttribute('autocapitalize', 'none');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('enterkeyhint', 'send');
  input.setAttribute('aria-describedby', 'jt-hint');

  const label = el('label', 'jt-prompt', el('span', '', '$'), el('span', 'jt-sr', 'Command'));
  label.htmlFor = input.id;

  const ghost = el('span', 'jt-ghost');
  ghost.setAttribute('aria-hidden', 'true');
  const hint = el('span', 'jt-sr', 'Type help for commands. Press Tab to complete a partial command.');
  hint.id = 'jt-hint';
  const status = el('span', 'jt-sr');
  status.setAttribute('role', 'status');

  const form = el('form', 'jt-form', label, el('div', 'jt-field', ghost, input), hint, status);
  form.noValidate = true;

  dialog.append(el('div', 'jt-window', header, log, chips, form));
  document.body.append(dialog);

  /* ---------- State ---------- */
  const history = [];
  let historyIndex = 0;
  let draft = '';
  let opener = null;
  let greeted = false;

  const normalize = (value) => value.trim().replace(/\s+/g, ' ').toLowerCase();

  const addEntry = (...nodes) => {
    const entry = el('div', 'jt-entry', ...nodes);
    log.append(entry);
    while (log.childElementCount > MAX_ENTRIES) log.firstElementChild.remove();
    return entry;
  };

  const greet = () => {
    if (greeted) return;
    greeted = true;
    addEntry(
      line('Welcome to the portfolio terminal.', 'strong'),
      line('Type help, or pick a command below.', 'dim')
    );
  };

  const matches = (value) => {
    const partial = value.replace(/^\s+/, '').replace(/\s+/g, ' ').toLowerCase();
    return partial ? [...commands.keys()].filter((name) => name.startsWith(partial)) : [];
  };

  const updateGhost = () => {
    const [first] = matches(input.value);
    const caretAtEnd = input.selectionStart === input.value.length;
    const rest = first && caretAtEnd && input.scrollWidth <= input.clientWidth
      ? first.slice(input.value.length) : '';
    ghost.replaceChildren(el('span', 'jt-ghost-typed', input.value), rest);
    ghost.hidden = !rest;
  };

  const setInput = (value) => {
    input.value = value;
    input.setSelectionRange(value.length, value.length);
    updateGhost();
  };

  const run = (raw) => {
    const typed = raw.trim();
    const name = normalize(raw);
    setInput('');
    status.textContent = '';
    if (!name) return;

    if (history[history.length - 1] !== typed) history.push(typed);
    if (history.length > HISTORY_LIMIT) history.shift();
    historyIndex = history.length;
    draft = '';

    if (name === 'clear') {
      log.replaceChildren();
      status.textContent = 'Screen cleared.';
      return;
    }
    if (name === 'exit') {
      dialog.close();
      return;
    }

    const command = commands.get(name);
    const output = command
      ? command.run()
      : [line(`command not found: ${typed}`, 'warn'), line('Type help to see what works here.', 'dim')];
    const entry = addEntry(el('p', 'jt-command', el('span', 'jt-sigil', '$ '), typed), ...output);
    log.scrollTop += entry.getBoundingClientRect().top - log.getBoundingClientRect().top - 8;
  };

  const open = (trigger) => {
    if (dialog.open) return;
    opener = trigger || document.activeElement;
    greet();
    dialog.showModal();
    /* Touch screens: do not raise the keyboard until the user taps the prompt. */
    if (window.matchMedia('(pointer: coarse)').matches) log.focus({ preventScroll: true });
    else input.focus({ preventScroll: true });
    updateGhost();
  };

  const close = () => { if (dialog.open) dialog.close(); };

  /* ---------- Events ---------- */
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    run(input.value);
  });

  input.addEventListener('input', () => {
    historyIndex = history.length;
    status.textContent = '';
    updateGhost();
  });
  input.addEventListener('click', updateGhost);
  input.addEventListener('keyup', updateGhost);

  input.addEventListener('keydown', (event) => {
    if (event.isComposing || event.altKey || event.metaKey) return;

    if (event.ctrlKey) {
      if (event.key.toLowerCase() === 'l') {
        event.preventDefault();
        log.replaceChildren();
        status.textContent = 'Screen cleared.';
      }
      return;
    }

    if (event.key === 'Tab' && !event.shiftKey) {
      const found = matches(input.value);
      /* Nothing left to complete: let Tab move focus as usual. */
      if (!found.length || (found.length === 1 && found[0] === input.value)) return;
      event.preventDefault();
      if (found.length === 1) {
        setInput(found[0]);
        status.textContent = `Completed: ${found[0]}`;
      } else {
        let prefix = found[0];
        while (!found.every((name) => name.startsWith(prefix))) prefix = prefix.slice(0, -1);
        if (prefix.length > input.value.length) setInput(prefix);
        else setInput(found[0]);
        status.textContent = `Matches: ${found.join(', ')}`;
      }
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (!history.length) return;
      if (historyIndex === history.length) draft = input.value;
      const step = event.key === 'ArrowUp' ? -1 : 1;
      historyIndex = Math.max(0, Math.min(history.length, historyIndex + step));
      setInput(historyIndex === history.length ? draft : history[historyIndex]);
    }
  });

  chips.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-jt-command]');
    if (chip) run(chip.dataset.jtCommand);
  });

  closeButton.addEventListener('click', close);

  /* Backdrop click: the window fills the dialog, so only the backdrop targets it. */
  let downOnBackdrop = false;
  dialog.addEventListener('pointerdown', (event) => { downOnBackdrop = event.target === dialog; });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && downOnBackdrop) close();
  });

  /* In-page links close the modal first, then move to the section. */
  log.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const hash = anchor.getAttribute('href');
    const target = document.getElementById(hash.slice(1));
    opener = null;
    close();
    if (!target) {
      location.hash = hash;
      return;
    }
    requestAnimationFrame(() => {
      if (location.hash !== hash) window.history.pushState(null, '', hash);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    });
  });

  dialog.addEventListener('close', () => {
    if (opener && opener.isConnected && typeof opener.focus === 'function') {
      opener.focus({ preventScroll: true });
    }
    opener = null;
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target instanceof Element && event.target.closest('[data-terminal]');
    if (!trigger || event.defaultPrevented) return;
    event.preventDefault();
    open(trigger);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.defaultPrevented || event.repeat || event.isComposing) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target instanceof Element && (target.isContentEditable
      || target.closest('input, textarea, select, [role="textbox"]'))) return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    open();
  });

  window.PortfolioTerminal = Object.freeze({ open: () => open(), close });
})();
