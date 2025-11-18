import { useMemo } from 'react';

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function MenuShowcase({ produtos }) {
  const destaques = useMemo(() => produtos.slice(0, 3), [produtos]);

  return (
    <section className="menu-showcase" id="menu">
      <p className="menu-showcase__eyebrow">Menu curado</p>
      <h2>Curadoria da semana</h2>
      <p>Itens recomendados automaticamente a partir das categorias e estoque do backend.</p>

      <div className="menu-showcase__grid">
        {destaques.map((produto) => (
          <article key={produto.id_produto} className="menu-card">
            <div className="menu-card__badge">{produto.categoria_nome || 'Especial'}</div>
            <h3>{produto.nome}</h3>
            <p>{produto.descricao || 'Delicioso e feito na hora para encantar seus clientes.'}</p>
            <div className="menu-card__footer">
              <strong>{currency.format(produto.preco || 0)}</strong>
              <span>{produto.estoque ?? '∞'} em estoque</span>
            </div>
          </article>
        ))}
        {destaques.length === 0 && (
          <div className="menu-card menu-card--empty">Cadastre produtos para gerar destaques.</div>
        )}
      </div>
    </section>
  );
}

export default MenuShowcase;
