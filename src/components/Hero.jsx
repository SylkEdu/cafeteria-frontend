function Hero({ health }) {
  const isOnline = Boolean(health);
  const lastCheck = health?.db_time
    ? new Date(health.db_time).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })
    : 'sem conexão';

  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Delivery e balcão</p>
        <h1>Peça cafés autorais, sobremesas frescas e acompanhe cada passo do preparo.</h1>
        <p className="hero__description">
          Mostramos o que está saindo do forno, cuidamos dos pedidos em andamento e garantimos estoque
          atualizado para nenhum cliente ficar sem o item preferido.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#menu">
            Ver cardápio
          </a>
          <a className="btn btn--ghost" href="#clientes">
            Clube de fidelidade
          </a>
        </div>
      </div>
      <div className="hero__card">
        <p>Operação da cozinha</p>
        <div className="hero__status">
          <span className={`status-dot ${isOnline ? 'is-online' : 'is-offline'}`} />
          <span>{isOnline ? 'Pedidos sendo preparados' : 'Em manutenção'}</span>
        </div>
        <small>Última fornada confirmada em: {lastCheck}</small>
        <div className="hero__metrics">
          <div>
            <p>Tempo médio de preparo</p>
            <strong>12 min</strong>
          </div>
          <div>
            <p>Retiradas agendadas</p>
            <strong>08 hoje</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
