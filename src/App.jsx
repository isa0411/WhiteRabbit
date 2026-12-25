import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './store';
import Layout from './components/Layout';
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Delivery from './pages/Delivery';
import Contacts from './pages/Contacts';
import Profile from './pages/Profile';

function NotFound() {
  return (
    <div className="container-wr flex flex-col items-center justify-center py-36 text-center">
      <div className="eyebrow">Ошибка 404</div>
      <h1 className="mt-5 font-display text-[56px] font-semibold text-cream">Страница не найдена</h1>
      <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-muted">
        Возможно, ссылка устарела. Вернитесь на главную — там меню White Rabbit, доставка и
        бронирование стола.
      </p>
      <Link to="/" className="btn-primary mt-8">
        На главную
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </StoreProvider>
  );
}
