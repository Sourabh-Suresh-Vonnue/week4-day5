import { details } from './js/pages/details';
import { home } from './js/pages/home';
import { list } from './js/pages/list';
import { settings } from './js/pages/settings';
import { Router } from './js/router';

beforeEach(() => {
  document.body.innerHTML = `<header>
      <div class="logo"><h1>Expense Tracker</h1></div>
      <nav id="main-nav">
        <ul class="nav-items">
          <li class="nav-item"><a class="nav-link" href="/">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="/list">Transactions</a></li>
          <li class="nav-item"><a class="nav-link" href="/settings">Settings</a></li>
        </ul>
      </nav>
    </header>
    <div id="app"></div>`;
});

describe('Router', () => {
  describe('navigate', () => {
    let app;
    let route;
    beforeEach(() => {
      app = document.getElementById('app');
      route = new Router(app);
    });

    test('home page', () => {
      route.register('/', home);
      route.navigate('/');
      expect(document.getElementById('overview-section')).not.toBeNull();
    });

    test('list page', () => {
      route.register('/list', list);
      route.navigate('/list');
      expect(document.getElementById('transactions-section')).not.toBeNull();
    });

    test('details page', () => {
      route.register('/details', details);
      route.navigate('/details/1');
      expect(document.getElementById('details-section')).not.toBeNull();
    });

    test('settings page', () => {
      route.register('/settings', settings);
      route.navigate('/settings');
      expect(document.getElementById('settings-section')).not.toBeNull();
    });
  });
});
