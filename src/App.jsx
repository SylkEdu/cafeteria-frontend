import { useEffect, useMemo, useState } from 'react';
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import StatGrid from './components/StatGrid';
import EntitySection from './components/EntitySection';
import MenuShowcase from './components/MenuShowcase';
import Timeline from './components/Timeline';
import ClientForm from './components/ClientForm';
import Footer from './components/Footer';
import {
  createCliente,
  getClientes,
  getHealth,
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
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [healthResponse, clientesResponse, produtosResponse, pedidosResponse] =
          await Promise.all([getHealth(), getClientes(), getProdutos(), getPedidos()]);
        setHealth(healthResponse);
        setClientes(clientesResponse);
        setProdutos(produtosResponse);
        setPedidos(pedidosResponse);
      } catch (err) {
        setError('Não foi possível conectar ao backend. Confira a URL configurada.');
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
        helper: 'Base conectada ao Neon via backend Node.js',
      },
      {
        id: 'produtos',
        label: 'Produtos no menu',
        value: produtos.length,
        helper: 'Categorias e estoque sempre sincronizados',
      },
      {
        id: 'pedidos',
        label: 'Pedidos em andamento',
        value: pedidosEmAndamento.length,
        helper: 'Atualizados em tempo real pelo painel web',
      },
      {
        id: 'ticket',
        label: 'Ticket médio',
        value: ticketMedio,
        helper: 'Cálculo feito com os pedidos retornados pela API',
      },
    ];
  }, [clientes.length, produtos.length, pedidos]);

  const clienteRows = clientes.slice(0, 5).map((cliente) => ({
    key: cliente.id_cliente,
    values: [
      cliente.nome_completo,
      cliente.email,
      cliente.telefone || 'Sem telefone',
      new Date(cliente.created_at || Date.now()).toLocaleDateString('pt-BR'),
    ],
  }));

  const pedidoRows = pedidos.slice(0, 5).map((pedido) => ({
    key: pedido.id_pedido,
    values: [
      `#${pedido.id_pedido}`,
      pedido.status,
      currency.format(pedido.valor_total || 0),
      pedido.cliente_nome || 'Cliente não informado',
    ],
  }));

  const produtoRows = produtos.slice(0, 5).map((produto) => ({
    key: produto.id_produto,
    values: [
      produto.nome,
      produto.categoria_nome || 'Sem categoria',
      currency.format(produto.preco || 0),
      produto.estoque ?? '--',
    ],
  }));

  async function handleCreateCliente(payload) {
    const novoCliente = await createCliente(payload);
    setClientes((prev) => [novoCliente, ...prev]);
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
            <a
              href="https://vercel.com/docs/projects/environment-variables"
              target="_blank"
              rel="noreferrer"
            >
              Saiba como configurar a URL da API na Vercel
            </a>
          </div>
        )}
        <section id="painel">
          <StatGrid stats={stats} />
        </section>
        <EntitySection
          id="clientes"
          title="Clientes recorrentes"
          description="Faça a gestão de fidelidade, acompanhe contatos e ative campanhas segmentadas."
          columns={['Nome', 'E-mail', 'Telefone', 'Cadastro']}
          rows={clienteRows}
        />
        <div className="content-grid">
          <EntitySection
            id="pedidos"
            title="Pedidos em destaque"
            description="Status em tempo real integrados ao aplicativo da cozinha."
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
          description="Categorias conectadas, estoque controlado e imagens prontas para divulgação."
          columns={['Produto', 'Categoria', 'Preço', 'Estoque']}
          rows={produtoRows}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
