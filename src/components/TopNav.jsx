const navLinks = [
  { label: 'Painel', href: '#painel' },
  { label: 'Menu', href: '#menu' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Pedidos', href: '#pedidos' },
];

function TopNav() {
  return (
    <header className="top-nav">
      <div className="top-nav__brand">
        <span className="top-nav__mark" aria-hidden="true">
          ☕
        </span>
        <div>
          <p className="top-nav__title">Cafeteria Aurora</p>
          <p className="top-nav__subtitle">Sabores artesanais, delivery rápido e clube de benefícios</p>
        </div>
      </div>
      <nav className="top-nav__links" aria-label="Seções do produto">
        {navLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="top-nav__cta" href="#clientes">
        + Novo cliente
      </a>
    </header>
  );
}

export default TopNav;
