import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <span className="navbar-brand">eLibrary</span>
      <nav className="navbar-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/libros">Libros</NavLink>
      </nav>
    </header>
  );
}