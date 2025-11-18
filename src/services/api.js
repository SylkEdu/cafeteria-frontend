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

export async function deleteCliente(id) {
  return request(`/clientes/${id}`, { method: 'DELETE' });
}

export async function getProdutos() {
  return request('/produtos');
}

export async function deleteProduto(id) {
  return request(`/produtos/${id}`, { method: 'DELETE' });
}

export async function getPedidos() {
  return request('/pedidos');
}

export async function deletePedido(id) {
  return request(`/pedidos/${id}`, { method: 'DELETE' });
}

export async function createCliente(payload) {
  return request('/clientes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getCategorias() {
  return request('/categorias');
}

export async function createCategoria(payload) {
  return request('/categorias', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteCategoria(id) {
  return request(`/categorias/${id}`, { method: 'DELETE' });
}

export async function getEnderecos() {
  return request('/enderecos');
}

export async function createEndereco(payload) {
  return request('/enderecos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteEndereco(id) {
  return request(`/enderecos/${id}`, { method: 'DELETE' });
}

export async function createProduto(payload) {
  return request('/produtos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getPagamentos() {
  return request('/pagamentos');
}

export async function createPagamento(payload) {
  return request('/pagamentos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deletePagamento(id) {
  return request(`/pagamentos/${id}`, { method: 'DELETE' });
}

export async function createPedido(payload) {
  return request('/pedidos', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getItensPedido() {
  return request('/itens-pedido');
}

export async function createItemPedido(payload) {
  return request('/itens-pedido', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteItemPedido(id) {
  return request(`/itens-pedido/${id}`, { method: 'DELETE' });
}
