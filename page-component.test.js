import { home } from './js/pages/home';
import { list } from './js/pages/list';
import { Router } from './js/router';
import { dispatch, getState } from './js/state-manager';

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

describe('Page component', () => {
  let app = document.getElementById('app');
  let route;
  beforeEach(() => {
    app = document.getElementById('app');
    route = new Router(app);
  });

  describe('home page', () => {
    beforeEach(() => {
      route.register('/', home);
      route.navigate('/');
    });

    test('expense overview', () => {
      const state = getState();
      const today = new Date();
      const [date, month, year] = [today.getDate(), today.getMonth(), today.getFullYear()];

      const totalExpense = state.transactions.reduce(
        (acc, transaction) => {
          if (transaction.date.getFullYear() === year && transaction.date.getMonth() === month) {
            acc.month += transaction.amount;
            if (transaction.date.getDate() === date) {
              acc.today += transaction.amount;
            }
          }
          return acc;
        },
        { today: 0, month: 0 }
      );

      const homeDOM = app.querySelector('#overview-section');
      const todayExpDOM = Number(
        homeDOM.querySelector('#expense-today .overview-value').textContent
      );
      const monthExpDOM = Number(
        homeDOM.querySelector('#expense-month .overview-value').textContent
      );

      expect(todayExpDOM).toBe(totalExpense.today);
      expect(monthExpDOM).toBe(totalExpense.month);
    });

    test('show modal', () => {
      const homeDOM = app.querySelector('#overview-section');
      const modal = homeDOM.querySelector('#add-tansaction-modal');
      expect(modal).not.toBeNull();

      const modalOpenMockFn = jest.fn(function mock() {
        this.setAttribute('open', '');
      });
      HTMLDialogElement.prototype.showModal = modalOpenMockFn;

      const addTransactionBtn = homeDOM.querySelector('.add-transaction-btn');
      expect(modal.hasAttribute('open')).toBe(false);
      addTransactionBtn.click();
      expect(modal.hasAttribute('open')).toBe(true);
    });
  });

  describe('list page', () => {
    beforeEach(() => {
      route.register('/list', list);
      route.navigate('/list');
    });

    test('render list', () => {
      const listDOM = app.querySelector('#transactions-section');
      const transactionsDOM = listDOM.querySelector('#transactions');
      let itemCountDOM = transactionsDOM.childElementCount;

      let state = getState();
      let transactionsCount = state.transactions.length;
      expect(itemCountDOM).toBe(transactionsCount);

      const newTransaction = {
        id: Date.now(),
        date: new Date(),
        to: 'Rahul',
        amount: 1000,
        note: 'note',
      };
      dispatch({ type: 'ADD_EXPENSE', transaction: newTransaction });

      itemCountDOM = transactionsDOM.childElementCount;

      state = getState();
      transactionsCount = state.transactions.length;
      expect(itemCountDOM).toBe(transactionsCount);
    });

    test('update card', () => {
      const listDOM = app.querySelector('#transactions-section');
      const modal = listDOM.querySelectorAll('#add-tansaction-modal')[1];
      const modalOpenMockFn = jest.fn(function mock() {
        this.setAttribute('open', '');
      });
      HTMLDialogElement.prototype.showModal = modalOpenMockFn;

      const firstCard = app.querySelector('#transactions .transaction');
      expect(firstCard).not.toBeNull();
      const updateBtn = firstCard.querySelector('.update-transaction-btn');
      updateBtn.click();
      expect(modal.hasAttribute('open')).toBe(true);
    });

    test('delete card', () => {
      const transactionsDOM = app.querySelector('#transactions');

      const firstCard = transactionsDOM.querySelector('.transaction');
      expect(firstCard).not.toBeNull();

      const deleteBtn = firstCard.querySelector('.delete-transaction-btn');
      deleteBtn.click();
      expect(transactionsDOM.children).not.toContain(firstCard);
    });
  });
});
