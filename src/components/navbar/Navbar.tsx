import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/home">
        Blog Pessoal
      </Link>

      <nav className="nav-links" aria-label="Navegacao principal">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/temas">Temas</NavLink>
        <NavLink to="/cadastrartema">Cadastrar tema</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
