// The only file that talks to the backend. Every HTTP request goes through request().

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status; // 0 means the server could not be reached
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`; // how the JWT is sent

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000), // give up after 15 seconds
    });
  } catch {
    // fetch only throws when there is no response at all
    throw new ApiError(0, 'Cannot reach the server. Check that the backend is running.');
  }

  const data = await res.json().catch(() => null);

  // fetch does NOT throw on 400, 401, 500... so we check res.ok ourselves
  if (!res.ok) {
    const details = data?.errors?.join(', ');
    const message = data?.message || `Request failed (${res.status})`;
    throw new ApiError(res.status, details ? `${message}: ${details}` : message);
  }
  if (data === null) throw new ApiError(res.status, 'The server sent an invalid response.');
  return data;
}

export const api = {
  register: (user) => request('/auth/register', { method: 'POST', body: user }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  getProducts: () => request('/products'),
  createProduct: (product, token) => request('/products', { method: 'POST', body: product, token }),
  updateProduct: (id, product, token) =>
    request(`/products/${id}`, { method: 'PUT', body: product, token }),
  deleteProduct: (id, token) => request(`/products/${id}`, { method: 'DELETE', token }),
};
