/* English-only portfolio. No analytics, cookies, storage, or third-party scripts. */
(() => {
  'use strict';
  const content = window.PORTFOLIO;
  if (!content) return;
  const cards = [...document.querySelectorAll('.project-card')];
  const more = document.querySelector('#show-projects');
  const dialog = document.querySelector('#project-dialog');
  const menu = document.querySelector('#mobile-nav');
  const menuButton = document.querySelector('.menu-toggle');
  const language = 'en';
  let category = 'all';
  let expanded = false;
  let activeProject = null;
  let previousFocus = null;
  let copyTimer;
  const translate = key => content.text[key]?.[language] ?? content.text[key]?.en ?? key;
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function applyContent() {
    document.querySelectorAll('[data-i18n]').forEach(node => {
      node.textContent = translate(node.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(node => {
      node.setAttribute('aria-label', translate(node.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(node => {
      node.alt = translate(node.dataset.i18nAlt);
    });
    document.querySelector('#copy-status').textContent = '';
    cards.forEach(card => {
      const item = content.projects.find(project => project.id === card.dataset.project);
      if (!item) return;
      card.querySelectorAll('[data-open]').forEach(button => {
        button.setAttribute('aria-label', `${translate('work.details')}: ${item.title}`);
      });
    });
    updateProjects();
    if (activeProject && dialog.open) renderDialog(activeProject);
  }

  function updateProjects() {
    let visible = 0;
    cards.forEach(card => {
      const matches = category === 'all' || card.dataset.category === category;
      const show = matches && (category !== 'all' || expanded || visible < 6);
      card.hidden = !show;
      if (show) visible++;
    });
    more.hidden = category !== 'all' || cards.length <= 6;
    const key = expanded ? 'work.less' : 'work.more';
    more.querySelector('[data-i18n]').dataset.i18n = key;
    more.querySelector('[data-i18n]').textContent = translate(key);
    more.setAttribute('aria-expanded', String(expanded));
    document.querySelector('#project-count').textContent = translate('work.count').replace('{count}', visible);
  }

  function projectLink(label, href) {
    const link = element('a', '', `${label} ↗`);
    link.href = href;
    if (href.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }

  function renderDialog(id) {
    const project = content.projects.find(item => item.id === id);
    if (!project) return;
    const body = document.querySelector('#dialog-body');
    body.replaceChildren();
    if (project.icon) {
      const image = element('img', 'dialog-icon');
      image.src = project.icon;
      image.alt = `${project.title} app icon`;
      image.width = 74;
      image.height = 74;
      body.append(image);
    } else {
      body.append(element('span', 'dialog-monogram', project.short));
    }
    body.append(element('p', 'dialog-category', translate(`work.${project.category}`)));
    const title = element('h2', 'dialog-title', project.title);
    title.id = 'dialog-title';
    body.append(title);
    body.append(element('p', 'dialog-description', project.description[language]));
    body.append(element('h3', 'dialog-subtitle', translate('work.contribution')));
    body.append(element('p', 'dialog-description', project.contribution[language]));
    body.append(element('h3', 'dialog-subtitle', translate('work.stack')));
    const tags = element('ul', 'dialog-tags');
    project.stack.forEach(value => tags.append(element('li', '', value)));
    body.append(tags);
    const links = element('div', 'dialog-links');
    if (project.android) links.append(projectLink('Google Play', project.android));
    if (project.ios) links.append(projectLink('App Store', project.ios));
    if (project.website) links.append(projectLink(translate('work.visit'), project.website));
    body.append(links);
    body.append(element('p', 'dialog-role', translate(project.personal ? 'project.indie' : 'project.team')));
  }

  function openProject(id, trigger) {
    if (typeof dialog.showModal !== 'function') return;
    activeProject = id;
    previousFocus = trigger;
    renderDialog(id);
    dialog.showModal();
    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
    dialog.querySelector('.dialog-close').focus();
  }

  document.querySelectorAll('[data-open]').forEach(button => {
    button.addEventListener('click', () => openProject(button.dataset.open, button));
  });
  if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('.project-open').forEach(button => { button.hidden = false; });
    document.querySelectorAll('.details-link').forEach(button => { button.hidden = false; });
    document.querySelectorAll('.project-fallback').forEach(details => { details.hidden = true; });
  }
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    activeProject = null;
    previousFocus?.focus({preventScroll:true});
  });

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      category = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(filter => {
        const selected = filter === button;
        filter.classList.toggle('is-active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      updateProjects();
    });
  });
  document.querySelector('.work-toolbar').hidden = false;
  more.addEventListener('click', () => {
    expanded = !expanded;
    updateProjects();
    if (!expanded) document.querySelector('#work').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
  menuButton.hidden = false;
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !dialog.open) closeMenu(); });
  matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);
  const copy = document.querySelector('#copy-email');
  if (navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('mrkarimov708k@gmail.com');
        document.querySelector('#copy-status').textContent = translate('contact.copied');
      } catch (_) {
        document.querySelector('#copy-status').textContent = translate('contact.failed');
      }
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { document.querySelector('#copy-status').textContent = ''; }, 4500);
    });
  }
  // Optional real screenshots can be added later without redesigning a card.
  content.projects.forEach(project => {
    if (!project.cover) return;
    const cover = document.querySelector(`[data-project="${project.id}"] .project-cover`);
    if (!cover) return;
    const image = element('img', 'project-screenshot');
    image.src = project.cover;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('load', () => { cover.classList.add('has-screenshot'); });
    image.addEventListener('error', () => { image.remove(); });
    cover.prepend(image);
  });
  applyContent();
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
