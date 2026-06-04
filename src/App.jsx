import { useState } from 'react';
import { NavOverlay, Footer } from './components/Nav';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const onNav = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const navProps = {
    onOpen: () => setMenuOpen(true),
    onNav,
  };

  return (
    <div className="fz-app">
      {page === 'home' && <HomePage {...navProps} />}
      {page === 'menu' && <MenuPage {...navProps} />}
      {page === 'blog' && <BlogPage {...navProps} />}
      {page === 'contact' && <ContactPage {...navProps} />}
      {page === 'about' && <ContactPage {...navProps} />}
      <Footer />
      <NavOverlay open={menuOpen} onClose={() => setMenuOpen(false)} onNav={onNav} />
    </div>
  );
}
