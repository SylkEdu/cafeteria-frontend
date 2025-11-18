function Hero({ health }) {
  const isOnline = Boolean(health);
  const lastCheck = health?.db_time
    ? new Date(health.db_time).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })
    : 'sem conexão';

  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Experiência omnichannel</p>
        <h1>
          Toda a jornada da sua cafeteria conectada a um backend confiável e pronto para escalar.
        </h1>
        <p className="hero__description">
          Controle clientes, pedidos, pagamentos e estoque no mesmo lugar. Deploy automático na
          Vercel e banco Neon com SSL gerenciado.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#painel">
            Explorar painel
          </a>
          <a
            className="btn btn--ghost"
            href="https://vercel.com/new"
            target="_blank"
            rel="noreferrer"
          >
            Deploy na Vercel
          </a>
        </div>
      </div>
      <div className="hero__card">
        <p>Status do backend</p>
        <div className="hero__status">
          <span className={`status-dot ${isOnline ? 'is-online' : 'is-offline'}`} />
          <span>{isOnline ? 'Online e seguro' : 'Offline'}</span>
        </div>
        <small>Última verificação: {lastCheck}</small>
        <div className="hero__metrics">
          <div>
            <p>Stack</p>
            <strong>Express + PostgreSQL</strong>
          </div>
          <div>
            <p>Integrações</p>
            <strong>Pagamentos, pedidos, estoque</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
