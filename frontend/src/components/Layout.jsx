import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  // Inicio, login y registro ocupan todo el ancho (hero e imagen lateral)
  const anchoCompleto = ['/', '/login', '/registro'].includes(pathname);

  return (
    <>
      <Navbar />
      <main className={anchoCompleto ? '' : 'page'}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}