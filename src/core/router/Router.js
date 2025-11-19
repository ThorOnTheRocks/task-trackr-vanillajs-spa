export class Router {
  constructor(routes) {
    this.routes = routes;
    this.rootElement = document.getElementById('app');

    this.handleRoute();

    window.addEventListener('popstate', () => this.handleRoute());
  }

  get currentPath() {
    return window.location.pathname;
  }

  handleRoute() {
    const path = window.location.pathname;
    const route = this.routes[path] ?? this.routes['/404'];
    console.log({ route });

    this.rootElement.innerHTML = route.render();
    document.title = route.title;
  }

  navigate(path) {
    history.pushState({}, '', path);
    this.handleRoute();
  }
}
