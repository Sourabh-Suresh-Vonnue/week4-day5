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
          <a class="transaction--details-link nav-link" href="">More details</a>`;
  transactionCard.querySelector('.transaction--date .transaction--value').textContent = date;
  transactionCard.querySelector('.transaction--to .transaction--value').textContent = to;
  transactionCard.querySelector('.transaction--amount .transaction--value').textContent = amount;
  transactionCard.querySelector('.transaction--details-link').href = '/details/' + id;
  return transactionCard;
}
