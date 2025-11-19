export class Navbar {
  constructor(router, store, links = [], onLinkClick = null) {
    this.router = router;
    this.store = store;

    this.links = links.length
      ? links
      : [
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Projects', path: '/projects' },
          { label: 'Settings', path: '/settings' },
        ];

    this.onLinkClick = onLinkClick;

    this.element = document.createElement('nav');
    this.element.className = 'navbar';

    this.store.subscribe(() => this.render());
  }

  createLink(link) {
    const a = document.createElement('a');
    a.textContent = link.label;
    a.href = link.path;
    a.setAttribute('data-link', 'true');

    if (this.router.currentPath === link.path) {
      a.classList.add('active');
    }

    if (this.onLinkClick) {
      a.addEventListener('click', (e) => this.onLinkClick(e, link));
    }

    return a;
  }

  render() {
    this.element.innerHTML = '';
    this.links.forEach((link) => {
      const a = this.createLink(link);
      this.element.appendChild(a);
    });

    return this.element;
  }

  mount(target) {
    target.appendChild(this.render());
  }
}
