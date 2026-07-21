import { addTransactionBtn } from '../components/button.js';
import { createTransactionCard } from '../components/card.js';
import { createModal } from '../components/modal.js';
import { getState } from '../state-manager.js';

export function list() {
  const list = document.createElement('section');
  list.id = 'transactions-section';
  list.innerHTML = `<h2>Transactions</h2>`;

  const addBtn = addTransactionBtn();
  list.appendChild(addBtn);
  const modal = createModal();
  addBtn.addEventListener('click', () => modal.showModal());
  list.appendChild(modal);

  const transactionsListDOM = document.createElement('ul');
  transactionsListDOM.id = 'transactions';
  list.appendChild(transactionsListDOM);

  const updateModal = createModal('update-expense');
  list.addEventListener('click', (event) => {
    const isUpdateBtn = event.target.closest('.transaction .update-transaction-btn');
    if (!isUpdateBtn) return;

    const transactionId = isUpdateBtn.dataset.transactionId;
    const form = updateModal.querySelector('.add-transaction-form');

    const state = getState();
    const transactionDetails = state.transactions.find(
      (transaction) => transaction.id == transactionId
    );

    const [date, to, amount, note] = Array.from(form.querySelectorAll('input, textarea'));

    date.valueAsDate = transactionDetails.date;
    to.value = transactionDetails.to;
    amount.value = transactionDetails.amount;
    note.value = transactionDetails.note;

    form.dataset.transactionId = transactionId;

    updateModal.showModal();
  });
  list.appendChild(updateModal);

  const state = getState();
  const transactions = state.transactions;
  transactions.forEach((transaction) => {
    const { id, date, to, amount } = transaction;
    const card = createTransactionCard(id, date.toLocaleDateString('en-IN'), to, amount);
    transactionsListDOM.appendChild(card);
  });

  return list;
}
