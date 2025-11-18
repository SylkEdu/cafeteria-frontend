import { useEffect, useMemo, useState } from 'react';
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import StatGrid from './components/StatGrid';
import EntitySection from './components/EntitySection';
import MenuShowcase from './components/MenuShowcase';
import Timeline from './components/Timeline';
import ClientForm from './components/ClientForm';
import EntityFormCard from './components/EntityFormCard';
import Footer from './components/Footer';
import {
  createCategoria,
  createCliente,
  createEndereco,
  createItemPedido,
  createPagamento,
  createPedido,
  createProduto,
  deleteCategoria,
  deleteCliente,
  deleteEndereco,
  deleteItemPedido,
  deletePagamento,
  deletePedido,
  deleteProduto,
  getCategorias,
  getClientes,
  getEnderecos,
  getHealth,
  getItensPedido,
  getPagamentos,
  getPedidos,
  getProdutos,
} from './services/api';
import './App.css';

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function App() {
  const [health, setHealth] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [enderecos, setEnderecos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [pagamentos, setPagamentos] = useState([]);
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [
          healthResponse,
          clientesResponse,
          produtosResponse,
          pedidosResponse,
          categoriasResponse,
          enderecosResponse,
          pagamentosResponse,
          itensResponse,
        ] = await Promise.all([
          getHealth(),
          getClientes(),
          getProdutos(),
          getPedidos(),
          getCategorias(),
          getEnderecos(),
          getPagamentos(),
          getItensPedido(),
        ]);
        setHealth(healthResponse);
        setClientes(clientesResponse);
        setProdutos(produtosResponse);
        setPedidos(pedidosResponse);
        setCategorias(categoriasResponse);
        setEnderecos(enderecosResponse);
        setPagamentos(pagamentosResponse);
        setItens(itensResponse);
      } catch (err) {
        setError('Não foi possível atualizar os dados da cafeteria. Verifique o endereço configurado.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const stats = useMemo(() => {
    const pedidosEmAndamento = pedidos.filter((pedido) => pedido.status !== 'ENTREGUE');
    const ticketMedio =
      pedidos.length > 0
        ? currency.format(
            pedidos.reduce((acc, pedido) => acc + Number(pedido.valor_total || 0), 0) /
              pedidos.length
          )
        : currency.format(0);

    return [
      {
        id: 'clientes',
        label: 'Clientes ativos',
        value: clientes.length,
        helper: 'Pessoas inscritas no clube Aurora neste mês',
      },
      {
        id: 'produtos',
        label: 'Produtos no menu',
        value: produtos.length,
        helper: 'Opções disponíveis para venda agora mesmo',
      },
      {
        id: 'pedidos',
        label: 'Pedidos em andamento',
        value: pedidosEmAndamento.length,
        helper: 'Acompanhando preparo e entrega simultaneamente',
      },
      {
        id: 'ticket',
        label: 'Ticket médio',
        value: ticketMedio,
        helper: 'Baseado nos pedidos confirmados hoje',
      },
    ];
  }, [clientes.length, produtos.length, pedidos]);

  const sortedClientes = useMemo(() => {
    return [...clientes].sort((a, b) =>
      (a.nome_completo || '').localeCompare(b.nome_completo || '', 'pt-BR')
    );
  }, [clientes]);

  const sortedPedidos = useMemo(() => {
    return [...pedidos].sort((a, b) =>
      (a.cliente_nome || '').localeCompare(b.cliente_nome || '', 'pt-BR')
    );
  }, [pedidos]);

  const sortedProdutos = useMemo(() => {
    return [...produtos].sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR'));
  }, [produtos]);

  const sortedCategorias = useMemo(() => {
    return [...categorias].sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR'));
  }, [categorias]);

  const sortedEnderecos = useMemo(() => {
    return [...enderecos].sort((a, b) => Number(a.id_endereco) - Number(b.id_endereco));
  }, [enderecos]);

  const sortedPagamentos = useMemo(() => {
    return [...pagamentos].sort((a, b) => Number(b.id_pagamento) - Number(a.id_pagamento));
  }, [pagamentos]);

  const sortedItens = useMemo(() => {
    return [...itens].sort((a, b) => Number(b.id_item_pedido) - Number(a.id_item_pedido));
  }, [itens]);

  const clienteOptions = sortedClientes.map((cliente) => ({
    value: cliente.id_cliente,
    label: cliente.nome_completo,
  }));

  const categoriaOptions = sortedCategorias.map((categoria) => ({
    value: categoria.id_categoria,
    label: categoria.nome,
  }));

  const enderecoOptions = sortedEnderecos.map((endereco) => ({
    value: endereco.id_endereco,
    label: `${endereco.logradouro || 'Endereço'} - ${endereco.cidade || ''}`,
  }));

  const pedidoOptions = sortedPedidos.map((pedido) => ({
    value: pedido.id_pedido,
    label: `Pedido #${pedido.id_pedido}`,
  }));

  const produtoOptions = sortedProdutos.map((produto) => ({
    value: produto.id_produto,
    label: produto.nome,
  }));

  const clienteRows = sortedClientes.slice(0, 5).map((cliente) => ({
    key: cliente.id_cliente,
    values: [
      cliente.nome_completo,
      cliente.email,
      cliente.telefone || 'Sem telefone',
      new Date(cliente.created_at || Date.now()).toLocaleDateString('pt-BR'),
    ],
  }));

  const pedidoRows = sortedPedidos.slice(0, 5).map((pedido) => ({
    key: pedido.id_pedido,
    values: [
      `#${pedido.id_pedido}`,
      pedido.status,
      currency.format(pedido.valor_total || 0),
      pedido.cliente_nome || 'Cliente não informado',
    ],
  }));

  const produtoRows = sortedProdutos.slice(0, 5).map((produto) => ({
    key: produto.id_produto,
    values: [
      produto.nome,
      produto.categoria_nome || 'Sem categoria',
      currency.format(produto.preco || 0),
      produto.estoque ?? '--',
    ],
  }));

  const clienteManagerRows = sortedClientes.map((cliente) => ({
    key: cliente.id_cliente,
    values: [
      cliente.nome_completo,
      cliente.email,
      cliente.telefone || 'Sem telefone',
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeleteCliente(cliente.id_cliente)}
      >
        Excluir
      </button>,
    ],
  }));

  const categoriaRows = sortedCategorias.map((categoria) => ({
    key: categoria.id_categoria,
    values: [
      categoria.nome,
      categoria.descricao || 'Sem descrição',
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeleteCategoria(categoria.id_categoria)}
      >
        Excluir
      </button>,
    ],
  }));

  const produtoManagerRows = sortedProdutos.map((produto) => ({
    key: produto.id_produto,
    values: [
      produto.nome,
      produto.categoria_nome || 'Sem categoria',
      currency.format(produto.preco || 0),
      produto.estoque ?? '--',
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeleteProduto(produto.id_produto)}
      >
        Excluir
      </button>,
    ],
  }));

  const enderecoRows = sortedEnderecos.map((endereco) => ({
    key: endereco.id_endereco,
    values: [
      endereco.id_cliente ? `Cliente #${endereco.id_cliente}` : 'Sem cliente',
      `${endereco.logradouro || ''} ${endereco.numero || ''}`.trim() || 'Sem logradouro',
      `${endereco.cidade || ''}/${endereco.estado || ''}`,
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeleteEndereco(endereco.id_endereco)}
      >
        Excluir
      </button>,
    ],
  }));

  const pedidoManagerRows = sortedPedidos.map((pedido) => ({
    key: pedido.id_pedido,
    values: [
      `#${pedido.id_pedido}`,
      pedido.status,
      pedido.cliente_nome || 'Cliente não informado',
      currency.format(pedido.valor_total || 0),
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeletePedido(pedido.id_pedido)}
      >
        Excluir
      </button>,
    ],
  }));

  const itemRows = sortedItens.map((item) => ({
    key: item.id_item_pedido,
    values: [
      `Item #${item.id_item_pedido}`,
      `Pedido #${item.id_pedido}`,
      item.produto_nome || `Produto #${item.id_produto}`,
      `${item.quantidade} x ${currency.format(item.preco_unitario || 0)}`,
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeleteItemPedido(item.id_item_pedido)}
      >
        Excluir
      </button>,
    ],
  }));

  const pagamentoRows = sortedPagamentos.map((pagamento) => ({
    key: pagamento.id_pagamento,
    values: [
      `#${pagamento.id_pagamento}`,
      pagamento.forma_pagamento || 'Forma não informada',
      pagamento.status_pagamento || 'PENDENTE',
      currency.format(pagamento.valor_pago || 0),
      <button
        type="button"
        className="table-action"
        onClick={() => handleDeletePagamento(pagamento.id_pagamento)}
      >
        Excluir
      </button>,
    ],
  }));

  async function handleCreateCliente(payload) {
    const novoCliente = await createCliente(payload);
    setClientes((prev) => [novoCliente, ...prev]);
  }

  async function handleDeleteCliente(id) {
    if (!window.confirm('Deseja mesmo excluir este cliente?')) return;
    await deleteCliente(id);
    setClientes((prev) => prev.filter((cliente) => cliente.id_cliente !== id));
  }

  async function handleCreateCategoria(data) {
    const payload = {
      nome: data.nome,
      descricao: data.descricao,
    };
    const categoria = await createCategoria(payload);
    setCategorias((prev) => [categoria, ...prev]);
  }

  async function handleDeleteCategoria(id) {
    if (!window.confirm('Excluir esta categoria?')) return;
    await deleteCategoria(id);
    setCategorias((prev) => prev.filter((categoria) => categoria.id_categoria !== id));
  }

  async function handleCreateProduto(data) {
    const payload = {
      id_categoria: Number(data.id_categoria),
      nome: data.nome,
      descricao: data.descricao,
      preco: Number(data.preco),
      estoque: data.estoque === '' ? null : Number(data.estoque),
      ativo: data.ativo !== 'false',
    };
    const produto = await createProduto(payload);
    setProdutos((prev) => [produto, ...prev]);
  }

  async function handleDeleteProduto(id) {
    if (!window.confirm('Excluir este produto?')) return;
    await deleteProduto(id);
    setProdutos((prev) => prev.filter((produto) => produto.id_produto !== id));
  }

  async function handleCreateEndereco(data) {
    const payload = {
      ...data,
      id_cliente: Number(data.id_cliente),
    };
    const endereco = await createEndereco(payload);
    setEnderecos((prev) => [endereco, ...prev]);
  }

  async function handleDeleteEndereco(id) {
    if (!window.confirm('Excluir este endereço?')) return;
    await deleteEndereco(id);
    setEnderecos((prev) => prev.filter((endereco) => endereco.id_endereco !== id));
  }

  async function handleCreatePedido(data) {
    const payload = {
      id_cliente: Number(data.id_cliente),
      id_endereco: Number(data.id_endereco),
      status: data.status || 'ABERTO',
      valor_total: data.valor_total === '' ? 0 : Number(data.valor_total),
    };
    const pedido = await createPedido(payload);
    setPedidos((prev) => [pedido, ...prev]);
  }

  async function handleDeletePedido(id) {
    if (!window.confirm('Excluir este pedido?')) return;
    await deletePedido(id);
    setPedidos((prev) => prev.filter((pedido) => pedido.id_pedido !== id));
  }

  async function handleCreateItemPedido(data) {
    const payload = {
      id_pedido: Number(data.id_pedido),
      id_produto: Number(data.id_produto),
      quantidade: Number(data.quantidade),
      preco_unitario: Number(data.preco_unitario),
    };
    const item = await createItemPedido(payload);
    setItens((prev) => [item, ...prev]);
  }

  async function handleDeleteItemPedido(id) {
    if (!window.confirm('Excluir este item?')) return;
    await deleteItemPedido(id);
    setItens((prev) => prev.filter((item) => item.id_item_pedido !== id));
  }

  async function handleCreatePagamento(data) {
    const payload = {
      id_pedido: Number(data.id_pedido),
      forma_pagamento: data.forma_pagamento,
      status_pagamento: data.status_pagamento || 'PENDENTE',
      data_pagamento: data.data_pagamento || null,
      valor_pago: data.valor_pago === '' ? 0 : Number(data.valor_pago),
    };
    const pagamento = await createPagamento(payload);
    setPagamentos((prev) => [pagamento, ...prev]);
  }

  async function handleDeletePagamento(id) {
    if (!window.confirm('Excluir este pagamento?')) return;
    await deletePagamento(id);
    setPagamentos((prev) => prev.filter((pagamento) => pagamento.id_pagamento !== id));
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <span className="loading-screen__spinner" aria-hidden="true" />
        <p>Carregando painel da cafeteria...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <TopNav />
      <main>
        <Hero health={health} />
        {error && (
          <div className="alert alert--error">
            <p>{error}</p>
            <p>Recarregue a página ou confirme a URL da API utilizada pelo site.</p>
          </div>
        )}
        <section id="painel">
          <StatGrid stats={stats} />
        </section>
        <EntitySection
          id="clientes"
          title="Clientes recorrentes"
          description="Conheça quem compra sempre, personalize convites e envie recompensas."
          columns={['Nome', 'E-mail', 'Telefone', 'Cadastro']}
          rows={clienteRows}
        />
        <div className="content-grid">
          <EntitySection
            id="pedidos"
            title="Pedidos em destaque"
            description="Do preparo à entrega, tudo atualizado para a equipe e para o cliente."
            columns={['Pedido', 'Status', 'Valor', 'Cliente']}
            rows={pedidoRows}
            dense
          />
          <Timeline pedidos={pedidos} />
        </div>
        <div className="content-grid">
          <MenuShowcase produtos={produtos} />
          <ClientForm onSubmit={handleCreateCliente} />
        </div>
        <EntitySection
          id="menu"
          title="Menu inteligente"
          description="Estoque atualizado, categorias organizadas e fotos prontas para postagem."
          columns={['Produto', 'Categoria', 'Preço', 'Estoque']}
          rows={produtoRows}
        />
        <section id="cadastros" className="management">
          <div className="management__intro">
            <p className="entity-section__eyebrow">Operação completa</p>
            <h2>Cadastros e exclusões em um clique</h2>
            <p>
              Todos os recursos expostos pelo backend podem ser criados e removidos por aqui. Use os
              formulários e a coluna de ações para manter a base organizada.
            </p>
          </div>

          <EntitySection
            id="clientes-admin"
            title="Clientes cadastrados"
            description="Utilize o formulário acima para adicionar novos clientes e exclua registros antigos pelo painel."
            columns={['Nome', 'E-mail', 'Telefone', 'Ações']}
            rows={clienteManagerRows}
            dense
          />

          <div className="crud-grid">
            <div className="crud-block">
              <EntityFormCard
                title="Nova categoria"
                description="Separe o menu por grupos temáticos."
                fields={[
                  { name: 'nome', label: 'Nome', required: true, placeholder: 'Bebidas especiais' },
                  {
                    name: 'descricao',
                    label: 'Descrição',
                    type: 'textarea',
                    placeholder: 'Descrição opcional da categoria',
                  },
                ]}
                onSubmit={handleCreateCategoria}
                submitLabel="Salvar categoria"
              />
              <EntitySection
                id="categorias-admin"
                title="Categorias"
                description="Gerencie as categorias usadas nos produtos."
                columns={['Nome', 'Descrição', 'Ações']}
                rows={categoriaRows}
                dense
              />
            </div>
            <div className="crud-block">
              <EntityFormCard
                title="Novo produto"
                description="Vincule itens a uma categoria e informe estoque."
                fields={[
                  {
                    name: 'id_categoria',
                    label: 'Categoria',
                    type: 'select',
                    options: categoriaOptions,
                    required: true,
                    disabled: categoriaOptions.length === 0,
                    helper:
                      categoriaOptions.length === 0
                        ? 'Cadastre uma categoria antes de criar produtos.'
                        : '',
                  },
                  { name: 'nome', label: 'Nome', required: true, placeholder: 'Latte macchiato' },
                  {
                    name: 'descricao',
                    label: 'Descrição',
                    type: 'textarea',
                    placeholder: 'Notas de sabor, origem, etc.',
                  },
                  {
                    name: 'preco',
                    label: 'Preço (R$)',
                    type: 'number',
                    step: '0.01',
                    required: true,
                  },
                  { name: 'estoque', label: 'Estoque', type: 'number', step: '1', min: '0' },
                  {
                    name: 'ativo',
                    label: 'Disponibilidade',
                    type: 'select',
                    options: [
                      { value: 'true', label: 'Ativo' },
                      { value: 'false', label: 'Inativo' },
                    ],
                    defaultValue: 'true',
                  },
                ]}
                onSubmit={handleCreateProduto}
                submitLabel="Salvar produto"
              />
              <EntitySection
                id="produtos-admin"
                title="Produtos cadastrados"
                description="Remova itens que não estão mais disponíveis."
                columns={['Produto', 'Categoria', 'Preço', 'Estoque', 'Ações']}
                rows={produtoManagerRows}
                dense
              />
            </div>
          </div>

          <div className="crud-grid">
            <div className="crud-block">
              <EntityFormCard
                title="Novo endereço"
                description="Amarre pedidos a endereços gerenciados."
                fields={[
                  {
                    name: 'id_cliente',
                    label: 'Cliente',
                    type: 'select',
                    options: clienteOptions,
                    required: true,
                    disabled: clienteOptions.length === 0,
                    helper:
                      clienteOptions.length === 0
                        ? 'Cadastre clientes para vincular um endereço.'
                        : '',
                  },
                  { name: 'logradouro', label: 'Logradouro', required: true },
                  { name: 'numero', label: 'Número', required: true },
                  { name: 'complemento', label: 'Complemento' },
                  { name: 'bairro', label: 'Bairro' },
                  { name: 'cidade', label: 'Cidade', required: true },
                  { name: 'estado', label: 'Estado', required: true },
                  { name: 'cep', label: 'CEP' },
                ]}
                onSubmit={handleCreateEndereco}
                submitLabel="Salvar endereço"
              />
              <EntitySection
                id="enderecos-admin"
                title="Endereços"
                description="Cada pedido utiliza um endereço vinculado ao cliente."
                columns={['Cliente', 'Logradouro', 'Cidade/UF', 'Ações']}
                rows={enderecoRows}
                dense
              />
            </div>
            <div className="crud-block">
              <EntityFormCard
                title="Novo pedido"
                description="Crie pedidos manuais para testes ou pré-vendas."
                fields={[
                  {
                    name: 'id_cliente',
                    label: 'Cliente',
                    type: 'select',
                    options: clienteOptions,
                    required: true,
                    disabled: clienteOptions.length === 0,
                  },
                  {
                    name: 'id_endereco',
                    label: 'Endereço',
                    type: 'select',
                    options: enderecoOptions,
                    required: true,
                    disabled: enderecoOptions.length === 0,
                    helper:
                      enderecoOptions.length === 0
                        ? 'Cadastre um endereço antes de abrir pedidos.'
                        : '',
                  },
                  {
                    name: 'status',
                    label: 'Status',
                    type: 'select',
                    options: [
                      { value: 'ABERTO', label: 'Aberto' },
                      { value: 'EM PREPARO', label: 'Em preparo' },
                      { value: 'ENTREGUE', label: 'Entregue' },
                      { value: 'CANCELADO', label: 'Cancelado' },
                    ],
                    defaultValue: 'ABERTO',
                  },
                  {
                    name: 'valor_total',
                    label: 'Valor total (R$)',
                    type: 'number',
                    step: '0.01',
                    min: '0',
                  },
                ]}
                onSubmit={handleCreatePedido}
                submitLabel="Salvar pedido"
              />
              <EntitySection
                id="pedidos-admin"
                title="Pedidos"
                description="Acompanhe e remova pedidos de teste."
                columns={['Pedido', 'Status', 'Cliente', 'Valor', 'Ações']}
                rows={pedidoManagerRows}
                dense
              />
            </div>
          </div>

          <div className="crud-grid">
            <div className="crud-block">
              <EntityFormCard
                title="Item de pedido"
                description="Associar produtos aos pedidos existentes."
                fields={[
                  {
                    name: 'id_pedido',
                    label: 'Pedido',
                    type: 'select',
                    options: pedidoOptions,
                    required: true,
                    disabled: pedidoOptions.length === 0,
                    helper:
                      pedidoOptions.length === 0
                        ? 'Cadastre um pedido antes de adicionar itens.'
                        : '',
                  },
                  {
                    name: 'id_produto',
                    label: 'Produto',
                    type: 'select',
                    options: produtoOptions,
                    required: true,
                    disabled: produtoOptions.length === 0,
                    helper:
                      produtoOptions.length === 0
                        ? 'Cadastre um produto para montar o pedido.'
                        : '',
                  },
                  {
                    name: 'quantidade',
                    label: 'Quantidade',
                    type: 'number',
                    min: '1',
                    step: '1',
                    required: true,
                  },
                  {
                    name: 'preco_unitario',
                    label: 'Preço unitário (R$)',
                    type: 'number',
                    step: '0.01',
                    min: '0',
                    required: true,
                  },
                ]}
                onSubmit={handleCreateItemPedido}
                submitLabel="Salvar item"
              />
              <EntitySection
                id="itens-admin"
                title="Itens de pedido"
                description="Use as ações para excluir itens indesejados."
                columns={['Item', 'Pedido', 'Produto', 'Resumo', 'Ações']}
                rows={itemRows}
                dense
              />
            </div>
            <div className="crud-block">
              <EntityFormCard
                title="Pagamento"
                description="Controle os pagamentos ligados a cada pedido."
                fields={[
                  {
                    name: 'id_pedido',
                    label: 'Pedido',
                    type: 'select',
                    options: pedidoOptions,
                    required: true,
                    disabled: pedidoOptions.length === 0,
                    helper:
                      pedidoOptions.length === 0
                        ? 'Cadastre um pedido antes de registrar pagamento.'
                        : '',
                  },
                  {
                    name: 'forma_pagamento',
                    label: 'Forma de pagamento',
                    required: true,
                    placeholder: 'Cartão, PIX, dinheiro...',
                  },
                  {
                    name: 'status_pagamento',
                    label: 'Status',
                    type: 'select',
                    options: [
                      { value: 'PENDENTE', label: 'Pendente' },
                      { value: 'APROVADO', label: 'Aprovado' },
                      { value: 'RECUSADO', label: 'Recusado' },
                    ],
                    defaultValue: 'PENDENTE',
                  },
                  {
                    name: 'valor_pago',
                    label: 'Valor pago (R$)',
                    type: 'number',
                    step: '0.01',
                    min: '0',
                  },
                  {
                    name: 'data_pagamento',
                    label: 'Data do pagamento',
                    type: 'date',
                  },
                ]}
                onSubmit={handleCreatePagamento}
                submitLabel="Salvar pagamento"
              />
              <EntitySection
                id="pagamentos-admin"
                title="Pagamentos"
                description="Registros vindos do Neon/Postgres."
                columns={['Pagamento', 'Forma', 'Status', 'Valor', 'Ações']}
                rows={pagamentoRows}
                dense
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
