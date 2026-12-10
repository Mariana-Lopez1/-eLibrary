import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <span className="navbar-brand">eLibrary</span>
      <nav className="navbar-links">
        {usuario ? (
          <>
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/libros">Libros</NavLink>
            <NavLink to="/categorias">Categorías</NavLink>
            <NavLink to="/prestamos">Préstamos</NavLink>
            <NavLink to="/usuarios">Usuarios</NavLink>
            <span>Hola, {usuario.nombre}</span>
            <button onClick={cerrarSesion}>Cerrar sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro">Registrarse</Link>
          </>
        )}
      </nav>
    </header>
  );
}
