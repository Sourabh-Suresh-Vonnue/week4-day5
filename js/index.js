import route from './route.js';
import { navEL } from './utils.js';

route.route();

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((navLink) => {
  navLink.addEventListener('click', navEL);
});
