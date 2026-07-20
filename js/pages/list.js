import { createTransactionCard } from '../components/card.js';
import { getState } from '../state-manager.js';
import { navEL } from '../utils.js';

export function list() {
  const list = document.createElement('section');
  list.id = 'transactions-section';
  list.innerHTML = `<h2>Transactions</h2>
      <ul id="transactions"></ul>`;
  const state = getState();
  const transactions = state.transactions;
  const transactionsListDOM = list.querySelector('#transactions');
  transactions.forEach((transaction) => {
    const { id, date, to, amount } = transaction;
    const card = createTransactionCard(id, date, to, amount);
    card.addEventListener('click', navEL);
    transactionsListDOM.appendChild(card);
  });

  return list;
}
