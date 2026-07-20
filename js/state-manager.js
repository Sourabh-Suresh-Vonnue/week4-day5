import { createStore } from './store.js';

// let state = { transactions: [] };
let state = {
  username: 'John',
  transactions: [
    {
      id: 1,
      date: '10/7/2026',
      to: 'Rahul',
      amount: 1000,
      note: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque earum autem soluta molestiae tempora est cumque ea maxime consectetur amet sunt hic aperiam ex quo, omnis architecto illo assumenda eos.',
    },
    {
      id: 2,
      date: '13/7/2026',
      to: 'John',
      amount: 200,
      note: 'Lorem ipsum, dolor sit amet  adipisicing elit.quam  dicta temp dolores incidunt, ut voluptatibus.',
    },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      state.transactions.push(action.transaction);
      break;
    case 'change-username':
      state.username = action.username;
      break;

    default:
      break;
  }
  return state;
}

export let { getState, dispatch, subscribe } = createStore(state, reducer);

function updateUsername() {
  const state = getState();
  document.querySelector('.username .user-details--value').textContent = state.username;
}

subscribe(updateUsername);
