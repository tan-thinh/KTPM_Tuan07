import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import FoodList from './components/FoodList';
import Cart from './components/Cart';
import OrderList from './components/OrderList';
import Payment from './components/Payment';
import Notification from './components/Notification';
import Toast from './components/Toast';

function App() {
  // Auth state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast state
  const [toast, setToast] = useState(null);

  // --- Auth helpers ---
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    showToast('Đăng nhập thành công! 🎉', 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    showToast('Đã đăng xuất', 'info');
  };

  // --- Cart helpers ---
  const addToCart = (food) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === food.id);
      let updated;
      if (exists) {
        updated = prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { ...food, quantity: 1 }];
      }
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
    showToast(`Đã thêm ${food.name} vào giỏ hàng 🛒`, 'success');
  };

  const updateCartQty = (foodId, delta) => {
    setCart((prev) => {
      const updated = prev
        .map((item) =>
          item.id === foodId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0);
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCart = (foodId) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.id !== foodId);
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  // --- Toast helper ---
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} cartCount={cartCount} />

      <Routes>
        {/* Public routes */}
        <Route
          path="/login"
          element={
            user ? <Navigate to="/" /> : <Login onLogin={handleLogin} showToast={showToast} />
          }
        />
        <Route
          path="/register"
          element={
            user ? <Navigate to="/" /> : <Register showToast={showToast} />
          }
        />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            user ? (
              <FoodList addToCart={addToCart} user={user} showToast={showToast} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/cart"
          element={
            user ? (
              <Cart
                cart={cart}
                updateCartQty={updateCartQty}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
                user={user}
                showToast={showToast}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/orders"
          element={
            user ? (
              <OrderList user={user} showToast={showToast} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/payment/:orderId"
          element={
            user ? (
              <Payment user={user} showToast={showToast} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/notifications"
          element={
            user ? (
              <Notification showToast={showToast} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}

export default App;
