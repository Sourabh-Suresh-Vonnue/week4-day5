import { dispatch, getState, subscribe } from './js/state-manager';

describe('State manger', () => {
  test('getState', () => {
    let state = getState();
    expect(state.username).toBe('John');
    expect(state).toHaveProperty('transactions');
  });

  describe('dispatch', () => {
    const transactionId = Date.now();
    const date = new Date();
    const newTransaction = {
      id: transactionId,
      date: date,
      to: 'Rahul',
      amount: 1000,
      note: 'note',
    };
    test('ADD_EXPENSE', () => {
      expect(getState().transactions).not.toContainEqual(newTransaction);
      dispatch({ type: 'ADD_EXPENSE', transaction: newTransaction });
      expect(getState().transactions).toContainEqual(newTransaction);
    });

    test('DELETE_EXPENSE', () => {
      expect(getState().transactions).toContainEqual(newTransaction);
      dispatch({ type: 'DELETE_EXPENSE', transactionId: transactionId });
      expect(getState().transactions).not.toContainEqual(newTransaction);
    });

    test('UPDATE_EXPENSE', () => {
      dispatch({ type: 'ADD_EXPENSE', transaction: newTransaction });
      expect(getState().transactions).toContainEqual(newTransaction);
      dispatch({
        type: 'UPDATE_EXPENSE',
        transactionId: transactionId,
        transaction: { amount: 200 },
      });
      expect(getState().transactions).not.toContainEqual(newTransaction);
      expect(getState().transactions).toContainEqual({ ...newTransaction, amount: 200 });
    });
  });

  describe('subscribe', () => {
    test('notified', () => {
      const mockFn = jest.fn();
      subscribe(mockFn);
      dispatch({ type: 'test' });

      let state = getState();
      expect(mockFn).toHaveBeenCalled();
      expect(mockFn).toHaveBeenCalledWith(state);
    });
  });
});
