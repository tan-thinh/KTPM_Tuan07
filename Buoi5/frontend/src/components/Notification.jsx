import { useState, useEffect } from 'react';
import { getNotifications } from '../services/api';

function Notification({ showToast }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error('Load notifications error:', err);
      setNotifications([]);
    } finally {
      setLoading(false);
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
        <h1 className="page-title">Thông báo 🔔</h1>
        <p className="page-subtitle">
          {notifications.length === 0
            ? 'Chưa có thông báo nào'
            : `${notifications.length} thông báo`}
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔔</div>
          <h3>Chưa có thông báo</h3>
          <p>Thông báo sẽ xuất hiện khi bạn thanh toán đơn hàng</p>
        </div>
      ) : (
        <div className="notification-list">
          {notifications.map((notif, index) => (
            <div
              key={index}
              className="notification-item"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div style={{ fontSize: '0.92rem' }}>
                {typeof notif === 'string' ? notif : notif.message || JSON.stringify(notif)}
              </div>
              {notif.createdAt && (
                <div className="time">
                  {new Date(notif.createdAt).toLocaleString('vi-VN')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-24">
        <button className="btn btn-secondary btn-sm" onClick={loadNotifications}>
          🔄 Làm mới
        </button>
      </div>
    </div>
  );
}

export default Notification;
