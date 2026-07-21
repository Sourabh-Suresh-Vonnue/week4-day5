import { dispatch } from '../state-manager.js';
import { addTransactionBtn, closeModalBtn, updateTransactionBtn } from './button.js';

export function createModal(formType) {
  const modal = document.createElement('dialog');
  modal.id = 'add-tansaction-modal';
  const closeBtn = closeModalBtn();
  closeBtn.addEventListener('click', () => modal.close());
  modal.appendChild(closeBtn);
  const form = document.createElement('form');
  form.classList.add('add-transaction-form');
  form.innerHTML = `
          <label for="transaction-form--date">Date</label>
          <input type="date" name="transaction-form--date" id="transaction-form--date" required />
          <br /><br />
          <label for="transaction-form--to">To</label>
          <input type="text" name="transaction-form--to" id="transaction-form--to" required />
          <br /><br />
          <label for="transaction-form--amount">Amount</label>
          <input
            type="number"
            name="transaction-form--amount"
            id="transaction-form--amount"
            required
          />
          <br /><br />
          <label for="transaction-form--note">Note</label> <br>
          <textarea name="transaction-form--note" id="transaction-form--note"></textarea>
          <br /><br />
        `;
  let submitBtn;
  if (formType == 'update-expense') {
    submitBtn = updateTransactionBtn('submit', 'Update Expense');
  } else {
    submitBtn = addTransactionBtn('submit');
  }
  form.addEventListener('submit', (event) => {
    console.log(event);

    event.preventDefault();
    const inputs = Array.from(form.querySelectorAll('input, textarea'));
    const [date, to, amount, note] = inputs.map((input) => input.value.trim());
    if (date === '' || to === '' || amount === '') {
      alert("Fields can't be empty.");
      return;
    }

    if (formType == 'update-expense') {
      updateTransaction(form.dataset.transactionId, new Date(date), to, Number(amount), note);
    } else {
      addTransaction(new Date(date), to, Number(amount), note);
    }
    form.reset();

    modal.close();
  });
  form.appendChild(submitBtn);
  modal.appendChild(form);
  return modal;
}

function addTransaction(date, to, amount, note) {
  dispatch({
    type: 'ADD_EXPENSE',
    transaction: { id: Date.now(), date: date, to: to, amount: amount, note: note },
  });
}

function updateTransaction(id, date, to, amount, note) {
  console.log(id, date, to, amount, note);
  dispatch({
    type: 'UPDATE_EXPENSE',
    transactionId: id,
    transaction: { date: date, to: to, amount: amount, note: note },
  });
}
