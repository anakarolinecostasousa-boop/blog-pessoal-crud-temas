import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="eyebrow">Projeto Blog Pessoal</p>
        <h1>CRUD de Temas</h1>
        <p>
          Gerencie os temas usados nas postagens do blog com cadastro, listagem,
          edicao e exclusao.
        </p>
        <Link className="primary-action" to="/temas">
          Ver temas
        </Link>
      </div>
    </section>
  );
}

export default Home;
