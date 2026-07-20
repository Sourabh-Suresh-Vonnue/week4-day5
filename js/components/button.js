export function addTransactionBtn(type = 'button') {
  const btn = document.createElement('button');
  btn.classList.add('add-transaction-btn');
  btn.type = type;
  btn.textContent = 'Add Expense';
  return btn;
}

export function closeModalBtn(type = 'button') {
  const btn = document.createElement('button');
  btn.classList.add('close-modal-btn');
  btn.type = type;
  btn.textContent = 'X';
  return btn;
}
