import { Router } from './core/router/Router.js';
import { routes } from './core/router/routes.js';

const router = new Router(routes);

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-link]');
  if (!link) return;

  e.preventDefault();
  const path = link.getAttributes('href');
  router.navigate(path);
});

window.addEventListener('DOMContentLoaded', () =>
  router.handleRoute()
);
