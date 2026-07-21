import { addTransactionBtn } from '../components/button.js';
import { createModal } from '../components/modal.js';
import { getState } from '../state-manager.js';

export function home() {
  let home = document.createElement('section');
  home.id = 'overview-section';
  home.innerHTML = `
  <h2>Overview</h2>
      <div id="overview--expenses">
        <div id="expense-today">
          <span class="overview-title">Total Spent Today</span>
          <span class="overview-value">0</span>
        </div>
        <div id="expense-month">
          <span class="overview-title">Total Spent this Month</span>
          <span class="overview-value">0</span>
        </div>
      </div>
      `;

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
  home.querySelector('#expense-today .overview-value').textContent = totalExpense.today;
  home.querySelector('#expense-month .overview-value').textContent = totalExpense.month;

  const addBtn = addTransactionBtn();
  home.appendChild(addBtn);
  const modal = createModal();
  addBtn.addEventListener('click', () => modal.showModal());
  home.appendChild(modal);
  return home;
}
