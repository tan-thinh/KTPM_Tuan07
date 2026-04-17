import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

function Register({ showToast }) {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password.trim() || !form.fullName.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp!');
      return;
    }

    if (form.password.length < 4) {
      setError('Mật khẩu phải có ít nhất 4 ký tự!');
      return;
    }

    setLoading(true);
    try {
      await registerUser({
        username: form.username,
        password: form.password,
        fullName: form.fullName,
        role: 'USER',
      });
      showToast('Đăng ký thành công! Hãy đăng nhập 🎉', 'success');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Đăng ký thất bại!';
      setError(typeof msg === 'string' ? msg : 'Đã xảy ra lỗi!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Tạo tài khoản 🍕</h1>
        <p className="auth-subtitle">Đăng ký để bắt đầu đặt món</p>

        {error && <div className="message message-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-fullname">Họ và tên</label>
            <input
              id="reg-fullname"
              className="form-input"
              type="text"
              name="fullName"
              placeholder="Nguyễn Văn A"
              value={form.fullName}
              onChange={handleChange}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-username">Tên đăng nhập</label>
            <input
              id="reg-username"
              className="form-input"
              type="text"
              name="username"
              placeholder="username"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">Mật khẩu</label>
            <input
              id="reg-password"
              className="form-input"
              type="password"
              name="password"
              placeholder="Tối thiểu 4 ký tự"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-confirm">Xác nhận mật khẩu</label>
            <input
              id="reg-confirm"
              className="form-input"
              type="password"
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu"
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-full"
            disabled={loading}
            id="register-submit"
          >
            {loading ? '⏳ Đang xử lý...' : '🎉 Đăng ký'}
          </button>
        </form>

        <p className="text-center mt-24" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Đã có tài khoản?{' '}
          <Link to="/login" className="link-text">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
