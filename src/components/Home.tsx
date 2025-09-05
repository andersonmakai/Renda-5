export default function Home() {
  return (
    <div className="container">
      <header className="page-header">
        <h1>Explora imóveis</h1>
        <p>Escolhe uma categoria para começar</p>
      </header>

      <section className="card-grid">
        <article className="card">
          <div className="card-emoji">🏢</div>
          <h3>Apartamento</h3>
          <p>Unidades modernas e bem localizadas.</p>
          <button className="btn-gold">Ver apartamentos</button>
        </article>

        <article className="card">
          <div className="card-emoji">🏡</div>
          <h3>Casa</h3>
          <p>Espaço, conforto e privacidade.</p>
          <button className="btn-gold">Ver casas</button>
        </article>

        <article className="card">
          <div className="card-emoji">🛏️</div>
          <h3>Quarto</h3>
          <p>Opções econômicas para partilhar.</p>
          <button className="btn-gold">Ver quartos</button>
        </article>
      </section>
    </div>
  );
}
