import route from './route.js';

export function navEL(event) {
  event.preventDefault();
  route.navigate(event.target.href);
}
