import { createModal } from './js/components/modal';
import { getState } from './js/state-manager';

beforeEach(() => {
  document.body.innerHTML = `<div id="app"></div>`;
});

describe('modal', () => {
  let app = document.getElementById('app');
  let modal = createModal();
  beforeEach(() => {
    app = document.getElementById('app');
    modal = createModal();
    app.appendChild(modal);
  });

  describe('form', () => {
    test('empty input', () => {
      const spyOnAlert = jest.spyOn(window, 'alert').mockImplementation(() => {});
      const form = modal.querySelector('form');
      const submitEvent = new window.Event('submit');
      form.dispatchEvent(submitEvent);
      expect(spyOnAlert).toHaveBeenCalled();
      expect(spyOnAlert).toHaveBeenCalledWith("Fields can't be empty.");
    });

    test('valid input', async () => {
      const form = modal.querySelector('form');
      const inputs = Array.from(form.querySelectorAll('input, textarea'));
      inputs[0].value = '2026-07-15';
      inputs[1].value = 'Alice';
      inputs[2].value = 5000;
      inputs[3].value = 'test';

      const modalCloseMockFn = jest.fn(function mock() {
        this.removeAttribute('open', '');
      });
      HTMLDialogElement.prototype.close = modalCloseMockFn;

      const submitEvent = new window.Event('submit');
      form.dispatchEvent(submitEvent);

      const state = getState();
      expect(state.transactions).toContainEqual(
        expect.objectContaining({
          date: new Date('2026-07-15'),
          to: 'Alice',
          amount: 5000,
          note: 'test',
        })
      );
    });
  });
});
