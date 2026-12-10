import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Libros from './pages/Libro.jsx';
import LibroDetalle from './pages/LibroDetalle.jsx';
import LibroForm from './pages/LibroForm.jsx';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Prestamos from './pages/Prestamos';
import PrestamoForm from './pages/PrestamoForm';
import PrestamoDetalle from './pages/PrestamoDetalle';
import Usuarios from './pages/Usuarios';
import UsuarioForm from './pages/UsuarioForm';
import Categorias from './pages/Categorias.jsx';
import CategoriaForm from './pages/CategoriaForm.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas privadas: sin sesión, redirigen al login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/libros" element={<Libros />} />
          <Route path="/libros/nuevo" element={<LibroForm />} />
          <Route path="/libros/:id" element={<LibroDetalle />} />
          <Route path="/libros/:id/editar" element={<LibroForm />} />
          <Route path="/prestamos" element={<Prestamos />} />
          <Route path="/prestamos/nuevo" element={<PrestamoForm />} />
          <Route path="/prestamos/:id" element={<PrestamoDetalle />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/nuevo" element={<UsuarioForm />} />
          <Route path="/usuarios/:id/editar" element={<UsuarioForm />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/categorias/nuevo" element={<CategoriaForm />} />
          <Route path="/categorias/:id/editar" element={<CategoriaForm />} />
        </Route>

        {/* Ruta 404 siempre al final */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}