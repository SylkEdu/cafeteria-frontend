const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = 'Erro ao comunicar com o backend.';
    try {
      const body = await response.json();
      errorMessage = body.error || body.message || errorMessage;
    } catch {
      // ignore json parse
    }
    throw new Error(errorMessage);
  }

  if (response.status === 204) return null;
  return response.json();
}

export async function getHealth() {
  return request('/health');
}

export async function getClientes() {
  return request('/clientes');
}

export async function getProdutos() {
  return request('/produtos');
}

export async function getPedidos() {
  return request('/pedidos');
}

export async function createCliente(payload) {
  return request('/clientes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
