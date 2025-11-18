function Footer() {
  return (
    <footer className="footer">
      <div>
        <p className="footer__brand">Cafeteria Aurora</p>
        <p>Frontend pronto para deploy na Vercel e integrado ao backend Express/Neon.</p>
      </div>
      <div className="footer__links">
        <a href="https://expressjs.com/" target="_blank" rel="noreferrer">
          Express
        </a>
        <a href="https://vercel.com" target="_blank" rel="noreferrer">
          Vercel
        </a>
        <a href="https://www.postgresql.org/" target="_blank" rel="noreferrer">
          PostgreSQL
        </a>
      </div>
    </footer>
  );
}

export default Footer;
