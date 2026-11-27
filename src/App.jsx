import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchProducts } from './store/thunks';
import AuthModal from './components/AuthModal';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const dispatch = useDispatch();

  // load the products from the API once, when the app starts
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <ProductGrid />
        <About />
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </>
  );
}
