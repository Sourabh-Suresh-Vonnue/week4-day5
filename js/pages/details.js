import { getState } from '../state-manager.js';

export function details(id) {
  let details = document.createElement('section');
  details.id = 'details-section';
  details.innerHTML = `
  <h2>Details</h2>
      <div class="transaction--details">
        <div class="transaction--date">
          <div class="transaction--text">Date:</div>
          <div class="transaction--value"></div>
        </div>
        <div class="transaction--to">
          <div class="transaction--text">To:</div>
          <div class="transaction--value"></div>
        </div>
        <div class="transaction--amount">
          <div class="transaction--text">Amount:</div>
          <div class="transaction--value"></div>
        </div>
        <div class="transaction--note">
          <div class="transaction--text">Note:</div>
          <div class="transaction--value"></div>
        </div>
      </div>
  `;
  const state = getState();
  const transactionDetails = state.transactions.find((transaction) => transaction.id == id);

  if (transactionDetails) {
    details.querySelector('.transaction--date .transaction--value').textContent =
      transactionDetails.date.toLocaleDateString('en-IN');
    details.querySelector('.transaction--to .transaction--value').textContent =
      transactionDetails.to;
    details.querySelector('.transaction--amount .transaction--value').textContent =
      transactionDetails.amount;
    details.querySelector('.transaction--note .transaction--value').textContent =
      transactionDetails.note;
  }

  return details;
}
