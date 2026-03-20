/**
 * In-memory user store.
 * Each user: { id, email, passwordHash }
 */
let users = [];
let nextId = 1;

export function createUser(email, passwordHash) {
  const user = { id: nextId++, email, passwordHash };
  users.push(user);
  return user;
}

export function findByEmail(email) {
  return users.find((u) => u.email === email) ?? null;
}

export function findById(id) {
  return users.find((u) => u.id === id) ?? null;
}

export function resetStore() {
  users = [];
  nextId = 1;
}
