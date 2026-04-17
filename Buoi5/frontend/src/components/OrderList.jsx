import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrders } from '../services/api';

function OrderList({ user, showToast }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      // Filter orders for current user (or show all if admin)
      const userOrders = user.role === 'ADMIN'
        ? data
        : data.filter((o) => o.userId === user.id || o.username === user.username);
      // Sort by newest first
      userOrders.sort((a, b) => (b.id || 0) - (a.id || 0));
      setOrders(userOrders);
    } catch (err) {
      console.error('Load orders error:', err);
      showToast('Không thể tải danh sách đơn hàng', 'error');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PAID':
        return <span className="badge badge-paid">✓ Đã thanh toán</span>;
      case 'CANCELLED':
        return <span className="badge badge-cancelled">✕ Đã hủy</span>;
      case 'PENDING':
      default:
        return <span className="badge badge-pending">⏳ Chờ thanh toán</span>;
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loader">
          <div className="loader-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Đơn hàng của bạn 📋</h1>
        <p className="page-subtitle">
          {orders.length === 0 ? 'Chưa có đơn hàng nào' : `${orders.length} đơn hàng`}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>Chưa có đơn hàng</h3>
          <p>Hãy đặt món ăn đầu tiên của bạn!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            🍽️ Xem thực đơn
          </button>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order, index) => (
            <div
              key={order.id}
              className="order-card"
              style={{ animation: `fadeInUp 0.3s ease ${index * 0.05}s both` }}
            >
              <div className="order-card-header">
                <div>
                  <div className="order-id">Đơn hàng #{order.id}</div>
                  <div className="order-date">{formatDate(order.createdAt)}</div>
                </div>
                {getStatusBadge(order.status)}
              </div>

              <ul className="order-items-list">
                {order.items && order.items.map((item, i) => (
                  <li key={i}>
                    <span>{item.foodName} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="order-card-footer">
                <div className="order-total">
                  Tổng: {formatPrice(order.totalPrice)}
                </div>
                {order.status === 'PENDING' && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/payment/${order.id}`)}
                  >
                    💳 Thanh toán
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderList;
