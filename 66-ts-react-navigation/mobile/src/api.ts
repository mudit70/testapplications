export function listOrders() {
  return fetch('/api/orders').then((r) => r.json());
}

export function createOrder(item: string) {
  return fetch('/api/orders', { method: 'POST', body: JSON.stringify({ item }) }).then((r) =>
    r.json(),
  );
}

export function getOrder(id: number) {
  return fetch(`/api/orders/${id}`).then((r) => r.json());
}

export function getSettings() {
  return fetch('/api/settings').then((r) => r.json());
}
