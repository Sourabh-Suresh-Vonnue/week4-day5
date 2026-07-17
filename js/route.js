import { details } from './pages/details.js';
import { home } from './pages/home.js';
import { list } from './pages/list.js';
import { Router } from './router.js';

const app = document.getElementById('app');
const route = new Router(app);

route.register('/', home);
route.register('/list', list);
route.register('/details', details);

export default route;
