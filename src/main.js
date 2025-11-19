import { Navbar } from './components/Navbar/Navbar.js';
import { Router } from './core/router/Router.js';
import { routes } from './core/router/routes.js';
import { Store } from './core/store/Store.js';

window.addEventListener('DOMContentLoaded', () => {
  const navbarLinks = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Projects', path: '/projects' },
    { label: 'Settings', path: '/settings' },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    router.navigate(link.path);
  };
  const store = new Store();
  const router = new Router(routes);

  const navbar = new Navbar(
    router,
    store,
    navbarLinks,
    handleNavClick
  );
  navbar.mount(document.querySelector('#nav'));

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (!link) return;

    e.preventDefault();
    const path = link.getAttribute('href');
    router.navigate(path);
  });
});
