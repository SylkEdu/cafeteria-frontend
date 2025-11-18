function Timeline({ pedidos }) {
  const destaques = pedidos.slice(0, 4);

  const statusClasses = {
    ABERTO: 'timeline__tag--open',
    'EM PREPARO': 'timeline__tag--progress',
    ENTREGUE: 'timeline__tag--done',
    CANCELADO: 'timeline__tag--cancel',
  };

  return (
    <section className="timeline">
      <div className="timeline__header">
        <p className="timeline__eyebrow">Kitchen display</p>
        <h3>Fluxo dos pedidos</h3>
      </div>
      {destaques.length === 0 ? (
        <p className="timeline__empty">Sem pedidos listados pelo backend.</p>
      ) : (
        <ul>
          {destaques.map((pedido) => (
            <li key={pedido.id_pedido}>
              <div>
                <strong>#{pedido.id_pedido}</strong>
                <p>{pedido.cliente_nome || 'Cliente cadastrado via API'}</p>
              </div>
              <div className="timeline__meta">
                <span className={`timeline__tag ${statusClasses[pedido.status] || ''}`}>
                  {pedido.status}
                </span>
                <span className="timeline__value">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(pedido.valor_total || 0)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Timeline;
