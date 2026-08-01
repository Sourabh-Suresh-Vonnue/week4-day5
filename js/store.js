export function createStore(initialState, reducer) {
  let state = initialState;
  let listeners = [];
  const getState = () => {
    return state;
  };
  const dispatch = (action) => {
    state = reducer(state, action);
    listeners.forEach((listener) => listener(state));
  };
  const subscribe = (listener) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l != listener);
    };
  };
  return { getState, dispatch, subscribe };
}

export const storageMiddleWare = (store) => (next) => (action) => {
  const result = next(action);
  const nextState = store.getState();
  localStorage.setItem('state', JSON.stringify(nextState));
  return result;
};
