import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DISHES, getDish } from './data/menu';
import { deliveryFeeFor } from './lib/format';

const STORAGE_KEY = 'white-rabbit-state-v1';

const EMPTY_STATE = {
  cart: {},
  orders: [],
  bookings: [],
  profile: { name: '', phone: '' },
  address: '',
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw);
    const cart = {};
    if (parsed.cart && typeof parsed.cart === 'object') {
      for (const [id, qty] of Object.entries(parsed.cart)) {
        if (getDish(id) && Number.isFinite(+qty) && +qty > 0) cart[id] = Math.min(99, Math.floor(+qty));
      }
    }
    return {
      cart,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      profile: {
        name: parsed.profile?.name || '',
        phone: parsed.profile?.phone || '',
      },
      address: parsed.address || '',
    };
  } catch {
    return EMPTY_STATE;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* хранилище недоступно — работаем в памяти */
    }
  }, [state]);

  useEffect(() => {
    const map = timers.current;
    return () => {
      for (const t of map.values()) clearTimeout(t);
      map.clear();
    };
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    const t = timers.current.get(id);
    if (t) {
      clearTimeout(t);
      timers.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((list) => [...list.slice(-3), { id, message, type }]);
      const t = setTimeout(() => dismissToast(id), 3600);
      timers.current.set(id, t);
      return id;
    },
    [dismissToast]
  );

  // ── Корзина ───────────────────────────────────────────────────────
  const addToCart = useCallback((id, qty = 1) => {
    if (!getDish(id)) return;
    setState((s) => {
      const next = Math.min(99, (s.cart[id] || 0) + qty);
      return { ...s, cart: { ...s.cart, [id]: next } };
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    setState((s) => {
      const cart = { ...s.cart };
      const next = Math.floor(qty);
      if (next <= 0) delete cart[id];
      else cart[id] = Math.min(99, next);
      return { ...s, cart };
    });
  }, []);

  const inc = useCallback((id) => {
    setState((s) => {
      const cur = s.cart[id] || 0;
      if (cur >= 99) return s;
      return { ...s, cart: { ...s.cart, [id]: cur + 1 } };
    });
  }, []);

  const dec = useCallback((id) => {
    setState((s) => {
      const cur = s.cart[id] || 0;
      if (cur <= 0) return s;
      const cart = { ...s.cart };
      if (cur === 1) delete cart[id];
      else cart[id] = cur - 1;
      return { ...s, cart };
    });
  }, []);
  const removeFromCart = useCallback((id) => setQty(id, 0), [setQty]);

  const clearCart = useCallback(() => {
    setState((s) => ({ ...s, cart: {} }));
  }, []);

  const repeatOrder = useCallback((order) => {
    if (!order?.items?.length) return 0;
    const valid = order.items.filter((it) => getDish(it.id) && it.qty > 0);
    if (!valid.length) return 0;
    const added = valid.reduce((acc, it) => acc + it.qty, 0);
    setState((s) => {
      const cart = { ...s.cart };
      for (const it of valid) {
        cart[it.id] = Math.min(99, (cart[it.id] || 0) + it.qty);
      }
      return { ...s, cart };
    });
    return added;
  }, []);

  // ── Заказы ────────────────────────────────────────────────────────
  const placeOrder = useCallback((payload) => {
    const order = {
      ...payload,
      id: `ord-${Date.now()}`,
      number: `WR-${String(Math.floor(100000 + Math.random() * 900000))}`,
      createdAt: new Date().toISOString(),
      status: 'accepted',
      statusLabel: 'Принят',
    };
    setState((s) => ({
      ...s,
      cart: {},
      orders: [order, ...s.orders],
      profile: {
        name: payload.customer?.name || s.profile.name,
        phone: payload.customer?.phone || s.profile.phone,
      },
    }));
    return order;
  }, []);

  // ── Профиль ───────────────────────────────────────────────────────
  const saveProfile = useCallback((profile) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...profile } }));
  }, []);

  const setAddress = useCallback((address) => {
    setState((s) => ({ ...s, address }));
  }, []);

  // ── Бронирования ──────────────────────────────────────────────────
  const addBooking = useCallback((booking) => {
    const item = {
      ...booking,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      statusLabel: 'Ожидает подтверждения',
    };
    setState((s) => ({ ...s, bookings: [item, ...s.bookings] }));
    return item;
  }, []);

  const resetAll = useCallback(() => {
    setState(EMPTY_STATE);
  }, []);

  const derived = useMemo(() => {
    const cartItems = Object.entries(state.cart)
      .map(([id, qty]) => {
        const dish = getDish(id);
        return dish ? { dish, qty, sum: dish.price * qty } : null;
      })
      .filter(Boolean);
    const cartCount = cartItems.reduce((acc, it) => acc + it.qty, 0);
    const cartTotal = cartItems.reduce((acc, it) => acc + it.sum, 0);
    return { cartItems, cartCount, cartTotal };
  }, [state.cart]);

  const value = useMemo(
    () => ({
      ...state,
      ...derived,
      dishes: DISHES,
      addToCart,
      setQty,
      inc,
      dec,
      removeFromCart,
      clearCart,
      repeatOrder,
      placeOrder,
      saveProfile,
      setAddress,
      addBooking,
      resetAll,
      toasts,
      toast,
      dismissToast,
      deliveryFeeFor,
    }),
    [
      state,
      derived,
      addToCart,
      setQty,
      inc,
      dec,
      removeFromCart,
      clearCart,
      repeatOrder,
      placeOrder,
      saveProfile,
      setAddress,
      addBooking,
      resetAll,
      toasts,
      toast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
