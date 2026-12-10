import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Libros from './pages/Libro.jsx';
import Login from './pages/Login';
import Registro from './pages/Registro';
import LibroDetalle from './pages/LibroDetalle.jsx';
import LibroForm from './pages/LibroForm.jsx';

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
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}