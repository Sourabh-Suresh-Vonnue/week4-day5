import { dispatch, getState } from '../state-manager.js';

export function settings() {
  let settings = document.createElement('section');
  settings.id = 'settings-section';
  settings.innerHTML = `
  <h2>Settings</h2>
      <div id="user-details">
        <div class="username">
          <div class="user-details--text">Username:</div>
          <div class="user-details--value"></div>
        </div>
        <form id="change-username-form">
          <label for="new-username">New Username: </label>
          <input type="text" name="new-username" id="new-username" />
          <button type="submit">Change Username</button>
        </form>
      </div>
  `;
  const state = getState();

  settings.querySelector('.username .user-details--value').textContent = state.username;
  const form = settings.querySelector('#change-username-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const inputValue = form.querySelector('input').value.trim();
    if (inputValue === '') {
      alert("Username can't be empty.");
      return;
    }
    dispatch({ type: 'change-username', username: inputValue });
    form.reset();
  });
  return settings;
}
