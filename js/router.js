export class Router {
  #routes = {};
  constructor(app) {
    this.app = app;
    window.addEventListener('popstate', () => this.route());
  }
  register(path, component) {
    this.#routes[path] = component;
  }
  navigate(path) {
    history.pushState(null, null, path);
    this.route();
  }
  route() {
    const path = location.pathname;
    if (!path) return;

    let renderFn;
    let renderFnArgs = null;
    const pathParts = path.split('/');
    if (pathParts.at(-2) == 'details') {
      console.log('hi');
      renderFn = this.#routes['/' + pathParts.at(-2)];
      renderFnArgs = pathParts.at(-1);
    } else {
      renderFn = this.#routes[path];
    }
    if (!renderFn) return;

    const content = renderFn(renderFnArgs);
    if (!content) return '';

    this.app.innerHTML = '';
    this.app.appendChild(content);
  }
}
