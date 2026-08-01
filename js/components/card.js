import { dispatch } from '../state-manager.js';
import { navEL } from '../utils.js';
import { deleteTransactionBtn, updateTransactionBtn } from './button.js';

export function createTransactionCard(id, date, to, amount) {
  const transactionCard = document.createElement('li');
  transactionCard.classList.add('transaction');
  transactionCard.innerHTML = `<div class="transaction--date">
            <div class="transaction--text">Date</div>
            <div class="transaction--value"></div>
          </div>
          <div class="transaction--to">
            <div class="transaction--text">To</div>
            <div class="transaction--value"></div>
          </div>
          <div class="transaction--amount">
            <div class="transaction--text">Amount</div>
            <div class="transaction--value"></div>
          </div>
          `;

  const transactionDetailsLink = document.createElement('a');
  transactionDetailsLink.classList.add('transaction--details-link');
  transactionDetailsLink.textContent = 'More details';

  transactionCard.querySelector('.transaction--date .transaction--value').textContent = date;
  transactionCard.querySelector('.transaction--to .transaction--value').textContent = to;
  transactionCard.querySelector('.transaction--amount .transaction--value').textContent = amount;
  transactionDetailsLink.href = '/details/' + id;

  const div = document.createElement('div');
  div.classList.add('card-bottom-row');

  const updateBtn = updateTransactionBtn();
  updateBtn.dataset.transactionId = id;
  div.appendChild(updateBtn);

  transactionDetailsLink.addEventListener('click', navEL);
  div.appendChild(transactionDetailsLink);

  transactionCard.appendChild(div);

  const deleteBtn = deleteTransactionBtn();
  deleteBtn.addEventListener('click', () =>
    dispatch({ type: 'DELETE_EXPENSE', transactionId: id })
  );
  transactionCard.appendChild(deleteBtn);
  return transactionCard;
}
