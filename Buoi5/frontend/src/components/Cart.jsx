import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/api';
import { useState } from 'react';

function Cart({ cart, updateCartQty, removeFromCart, clearCart, user, showToast }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrder = async () => {
    if (cart.length === 0) {
      showToast('Giỏ hàng trống!', 'error');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        userId: user.id,
        username: user.username,
        items: cart.map((item) => ({
          foodId: item.id,
          foodName: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        totalPrice: subtotal,
      };

      const order = await createOrder(orderData);
      clearCart();
      showToast(`Đơn hàng #${order.id} đã được tạo! 🎉`, 'success');
      navigate(`/payment/${order.id}`);
    } catch (err) {
      console.error('Order error:', err);
      showToast('Không thể tạo đơn hàng. Vui lòng thử lại!', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3>Giỏ hàng trống</h3>
          <p>Hãy thêm món ăn ngon vào giỏ hàng nào!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            🍽️ Xem thực đơn
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Giỏ hàng 🛒</h1>
        <p className="page-subtitle">{itemCount} món trong giỏ hàng</p>
      </div>

      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map((item, index) => (
            <div
              key={item.id}
              className="cart-item"
              style={{ animation: `fadeInUp 0.3s ease ${index * 0.05}s both` }}
            >
              <div className="cart-item-emoji">
                {item.imageUrl && item.imageUrl.length <= 4 ? item.imageUrl : '🍽️'}
              </div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">{formatPrice(item.price)}</div>
              </div>
              <div className="cart-item-controls">
                <button
                  className="cart-qty-btn"
                  onClick={() => updateCartQty(item.id, -1)}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <span className="cart-qty">{item.quantity}</span>
                <button
                  className="cart-qty-btn"
                  onClick={() => updateCartQty(item.id, 1)}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
              <button
                className="cart-item-remove"
                onClick={() => removeFromCart(item.id)}
                aria-label="Xóa khỏi giỏ"
                title="Xóa"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary">
          <h3>📝 Tóm tắt đơn hàng</h3>

          {cart.map((item) => (
            <div key={item.id} className="cart-summary-row">
              <span className="label">
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}

          <div className="cart-summary-total">
            <span>Tổng cộng</span>
            <span className="price">{formatPrice(subtotal)}</span>
          </div>

          <button
            className="btn btn-primary btn-lg btn-full mt-24"
            onClick={handleOrder}
            disabled={loading}
            id="place-order"
          >
            {loading ? '⏳ Đang xử lý...' : '🚀 Đặt hàng ngay'}
          </button>

          <button
            className="btn btn-ghost btn-full mt-8"
            onClick={() => navigate('/')}
          >
            ← Tiếp tục chọn món
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
