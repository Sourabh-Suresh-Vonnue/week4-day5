import { addTransactionBtn, closeModalBtn } from './button.js';

export function createModal() {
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
  const addBtn = addTransactionBtn('submit');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const inputs = Array.from(form.querySelectorAll('input'));
    const [date, to, amount] = inputs.map((input) => input.value.trim());
    if (date === '' || to === '' || amount === '') {
      alert("Fields can't be empty.");
    }
    addTransaction(date, to, amount);
    form.reset();

    modal.close();
  });
  form.appendChild(addBtn);
  modal.appendChild(form);
  return modal;
}

function addTransaction(date, to, amount) {
  console.log(date, to, amount);
  const formattedDate = new Date(date).toLocaleDateString('en-IN');
  console.log(formattedDate);
}
