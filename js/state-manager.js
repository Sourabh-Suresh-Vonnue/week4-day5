import { createTransactionCard } from './components/card.js';
import { createStore, storageMiddleWare } from './store.js';

// let state = { transactions: [] };
let localState = JSON.parse(localStorage.getItem('state'));

if (localState) {
  localState.transactions.forEach((transaction) => {
    transaction.date = new Date(transaction.date);
  });
}

let state = localState ?? {
  username: 'John',
  transactions: [
    {
      id: 1,
      date: new Date('7/10/2026'),
      to: 'Rahul',
      amount: 1000,
      note: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque earum autem soluta molestiae tempora est cumque ea maxime consectetur amet sunt hic aperiam ex quo, omnis architecto illo assumenda eos.',
    },
    {
      id: 2,
      date: new Date('7/10/2026'),
      to: 'John',
      amount: 200,
      note: 'Lorem ipsum, dolor sit amet  adipisicing elit.quam  dicta temp dolores incidunt, ut voluptatibus.',
    },
    {
      id: 3,
      date: new Date('7/21/2026'),
      to: 'John',
      amount: 500,
      note: 'Lorem ipsum, dolor sit amet  adipisicing elit.quam  ut voluptatibus.',
    },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_EXPENSE':
      state.transactions.push({ ...action.transaction });
      break;
    case 'DELETE_EXPENSE':
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id != action.transactionId
      );
      break;
    case 'UPDATE_EXPENSE':
      state.transactions.find((transaction) => transaction.id == action.transactionId);
      Object.assign(
        state.transactions.find((transaction) => transaction.id == action.transactionId),
        action.transaction
      );
      break;
    case 'CHANGE_USERNAME':
      state.username = action.username;
      break;

    default:
      break;
  }
  return state;
}

let { getState, dispatch, subscribe } = createStore(state, reducer);
dispatch = storageMiddleWare({ getState: getState, dispatch: dispatch })(dispatch);
export { getState, dispatch, subscribe };

function updateUsername(state) {
  const usernameDOM = document.querySelector('.username .user-details--value');
  if (!usernameDOM) return;
  usernameDOM.textContent = state.username;
}

subscribe(updateUsername);

function updateTotalExpense(state) {
  const expenseTodayDOM = document.querySelector('#expense-today .overview-value');
  const expenseMonthDOM = document.querySelector('#expense-month .overview-value');
  if (!expenseTodayDOM || !expenseMonthDOM) return;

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
  expenseTodayDOM.textContent = totalExpense.today;
  expenseMonthDOM.textContent = totalExpense.month;
}

subscribe(updateTotalExpense);

function updateTransactionList(state) {
  const transactionsListDOM = document.querySelector('#transactions');
  if (!transactionsListDOM) return;
  transactionsListDOM.innerHTML = '';
  state.transactions.forEach((transaction) => {
    const { id, date, to, amount } = transaction;
    const card = createTransactionCard(id, date.toLocaleDateString('en-IN'), to, amount);
    transactionsListDOM.appendChild(card);
  });
}
subscribe(updateTransactionList);
