import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Libros from './pages/Libro.jsx';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Prestamos from './pages/Prestamos';
import PrestamoForm from './pages/PrestamoForm';
import PrestamoDetalle from './pages/PrestamoDetalle';
import Usuarios from './pages/Usuarios';
import UsuarioForm from './pages/UsuarioForm';
import LibroDetalle from './pages/LibroDetalle.jsx';
import LibroForm from './pages/LibroForm.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/libros" element={<Libros />} />
        <Route path="/prestamos" element={<Prestamos />} />
        <Route path="/prestamos/nuevo" element={<PrestamoForm />} />
        <Route path="/prestamos/:id" element={<PrestamoDetalle />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/usuarios/nuevo" element={<UsuarioForm />} />
        <Route path="/usuarios/:id/editar" element={<UsuarioForm />} />
        <Route path="/libros/:id" element={<LibroDetalle />} />
        <Route path="/libros/nuevo" element={<LibroForm />} />
        <Route path="/libros/:id/editar" element={<LibroForm />} /> 
      </Route>
    </Routes>
  );
}