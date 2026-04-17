import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById, createPayment } from '../services/api';

function Payment({ user, showToast }) {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [method, setMethod] = useState('COD');
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const data = await getOrderById(orderId);
      setOrder(data);
      if (data.status === 'PAID') {
        setPaid(true);
      }
    } catch (err) {
      console.error('Load order error:', err);
      showToast('Không tìm thấy đơn hàng!', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async () => {
    setPaying(true);
    try {
      await createPayment({
        orderId: Number(orderId),
        method,
        amount: order.totalPrice,
      });
      setPaid(true);
      showToast('Thanh toán thành công! 🎉', 'success');
    } catch (err) {
      console.error('Payment error:', err);
      showToast('Thanh toán thất bại!', 'error');
    } finally {
      setPaying(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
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

  if (!order) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">❌</div>
          <h3>Không tìm thấy đơn hàng</h3>
          <button className="btn btn-primary" onClick={() => navigate('/orders')}>
            📋 Xem đơn hàng
          </button>
        </div>
      </div>
    );
  }

  if (paid) {
    return (
      <div className="page-container">
        <div className="payment-container">
          <div className="payment-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✅</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>
              Thanh toán thành công!
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Đơn hàng #{orderId} đã được thanh toán bằng {method === 'COD' ? 'tiền mặt' : 'chuyển khoản'}
            </p>
            <div className="order-total" style={{ fontSize: '1.5rem', marginBottom: '32px' }}>
              {formatPrice(order.totalPrice)}
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-primary" onClick={() => navigate('/orders')}>
                📋 Xem đơn hàng
              </button>
              <button className="btn btn-secondary" onClick={() => navigate('/')}>
                🍽️ Đặt thêm
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Thanh toán 💳</h1>
        <p className="page-subtitle">Đơn hàng #{orderId}</p>
      </div>

      <div className="payment-container">
        <div className="payment-card">
          {/* Order Info */}
          <div className="payment-order-info">
            <h3 style={{ marginBottom: '16px', fontSize: '1rem', fontWeight: 700 }}>
              Chi tiết đơn hàng
            </h3>
            <ul className="order-items-list">
              {order.items && order.items.map((item, i) => (
                <li key={i}>
                  <span>{item.foodName} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="cart-summary-total" style={{ marginTop: '16px' }}>
              <span>Tổng cộng</span>
              <span className="price">{formatPrice(order.totalPrice)}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <h3 style={{ marginBottom: '16px', fontSize: '1rem', fontWeight: 700 }}>
            Phương thức thanh toán
          </h3>
          <div className="payment-methods">
            <div
              className={`payment-method ${method === 'COD' ? 'selected' : ''}`}
              onClick={() => setMethod('COD')}
              id="payment-cod"
            >
              <span className="payment-method-icon">💵</span>
              <div className="payment-method-info">
                <h4>Tiền mặt (COD)</h4>
                <p>Thanh toán khi nhận hàng</p>
              </div>
            </div>

            <div
              className={`payment-method ${method === 'BANKING' ? 'selected' : ''}`}
              onClick={() => setMethod('BANKING')}
              id="payment-banking"
            >
              <span className="payment-method-icon">🏦</span>
              <div className="payment-method-info">
                <h4>Chuyển khoản (Banking)</h4>
                <p>Chuyển khoản ngân hàng</p>
              </div>
            </div>
          </div>

          {/* Pay Button */}
          <button
            className="btn btn-primary btn-lg btn-full"
            onClick={handlePay}
            disabled={paying}
            id="confirm-payment"
          >
            {paying ? '⏳ Đang xử lý...' : `💳 Xác nhận thanh toán ${formatPrice(order.totalPrice)}`}
          </button>

          <button
            className="btn btn-ghost btn-full mt-16"
            onClick={() => navigate('/orders')}
          >
            ← Quay lại đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
}

export default Payment;
