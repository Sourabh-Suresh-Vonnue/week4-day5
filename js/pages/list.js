// Dummy html content - to test route.

export function list() {
  let id = 5;
  return `List
  
    <li class="nav-item"><a class="nav-link" href="/details/${id}">Details</a></li>`;
}
