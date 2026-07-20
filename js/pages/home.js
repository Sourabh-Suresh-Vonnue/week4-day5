import { addTransactionBtn } from '../components/button.js';
import { createModal } from '../components/modal.js';

export function home() {
  let home = document.createElement('section');
  home.id = 'overview-section';
  home.innerHTML = `
  <h2>Overview</h2>
      <div id="overview--expenses">
        <div id="expense-today">
          <span class="overview-title">Total Spent Today</span>
          <span class="overview-value">1000</span>
        </div>
        <div id="expense-month">
          <span class="overview-title">Total Spent this Month</span>
          <span class="overview-value">10000</span>
        </div>
      </div>
      `;
  const addBtn = addTransactionBtn();
  home.appendChild(addBtn);
  const modal = createModal();
  addBtn.addEventListener('click', () => modal.showModal());
  home.appendChild(modal);
  return home;
}
