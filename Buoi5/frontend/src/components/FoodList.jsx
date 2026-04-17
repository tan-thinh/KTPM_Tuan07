import { useState, useEffect } from 'react';
import { getFoods } from '../services/api';

// Emoji map cho các loại món ăn
const FOOD_EMOJI = {
  'Phở': '🍜',
  'Cơm': '🍚',
  'Bún': '🍜',
  'Bánh mì': '🥖',
  'Đồ uống': '🧋',
  'Tráng miệng': '🍮',
  'Gỏi': '🥗',
  'Hủ tiếu': '🍜',
};

// Dữ liệu mock khi chưa có backend
const MOCK_FOODS = [
  { id: 1, name: 'Phở Bò Tái Nạm', description: 'Phở bò truyền thống với nước dùng ninh xương 12 tiếng, thịt bò tái mềm và nạm giòn', price: 55000, category: 'Phở', imageUrl: '🍜' },
  { id: 2, name: 'Cơm Tấm Sườn Bì Chả', description: 'Cơm tấm Sài Gòn với sườn nướng than hoa, bì heo và chả trứng thơm ngon', price: 45000, category: 'Cơm', imageUrl: '🍚' },
  { id: 3, name: 'Bún Bò Huế', description: 'Bún bò Huế cay nồng đặc trưng với giò heo, huyết và chả cua', price: 50000, category: 'Bún', imageUrl: '🍜' },
  { id: 4, name: 'Bánh Mì Thịt Nướng', description: 'Bánh mì giòn rụm với thịt nướng, rau sống, đồ chua và nước sốt đặc biệt', price: 30000, category: 'Bánh mì', imageUrl: '🥖' },
  { id: 5, name: 'Gỏi Cuốn Tôm Thịt', description: 'Gỏi cuốn tươi mát với tôm, thịt heo, bún, rau sống cuốn bánh tráng', price: 35000, category: 'Gỏi', imageUrl: '🥗' },
  { id: 6, name: 'Cơm Chiên Dương Châu', description: 'Cơm chiên vàng giòn với tôm, lạp xưởng, trứng và rau củ tươi', price: 40000, category: 'Cơm', imageUrl: '🍚' },
  { id: 7, name: 'Hủ Tiếu Nam Vang', description: 'Hủ tiếu nước trong với thịt bằm, tôm, gan heo và giá đỗ giòn', price: 45000, category: 'Hủ tiếu', imageUrl: '🍜' },
  { id: 8, name: 'Trà Sữa Trân Châu', description: 'Trà sữa thơm béo với trân châu đường đen dai mềm', price: 35000, category: 'Đồ uống', imageUrl: '🧋' },
  { id: 9, name: 'Chè Bưởi', description: 'Chè bưởi mát lạnh với cùi bưởi dẻo, đậu xanh và nước cốt dừa béo ngậy', price: 25000, category: 'Tráng miệng', imageUrl: '🍮' },
  { id: 10, name: 'Bún Chả Hà Nội', description: 'Bún chả với thịt nướng than, chả viên thơm lừng kèm nước mắm chua ngọt', price: 48000, category: 'Bún', imageUrl: '🍜' },
];

function FoodList({ addToCart, user, showToast }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Tất cả');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const data = await getFoods();
      setFoods(data);
    } catch (err) {
      // Fallback to mock data if backend is not available
      console.warn('⚠️ Food Service unavailable, using mock data');
      setFoods(MOCK_FOODS);
    } finally {
      setLoading(false);
    }
  };

  // Get unique categories
  const categories = ['Tất cả', ...new Set(foods.map((f) => f.category))];

  // Filter & search
  const filtered = foods.filter((food) => {
    const matchCategory = filter === 'Tất cả' || food.category === filter;
    const matchSearch =
      food.name.toLowerCase().includes(search.toLowerCase()) ||
      food.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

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

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Thực đơn hôm nay 🍽️</h1>
        <p className="page-subtitle">Chọn món ngon cho bữa ăn của bạn</p>
      </div>

      {/* Search & Filter */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          className="form-input"
          type="text"
          placeholder="🔍 Tìm kiếm món ăn..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: '200px' }}
          id="food-search"
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(cat)}
            >
              {FOOD_EMOJI[cat] || '📋'} {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Food Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>Không tìm thấy món ăn</h3>
          <p>Thử tìm kiếm với từ khóa khác</p>
        </div>
      ) : (
        <div className="food-grid">
          {filtered.map((food, index) => (
            <div
              key={food.id}
              className="food-card"
              style={{ animationDelay: `${index * 0.05}s`, animation: `fadeInUp 0.4s ease ${index * 0.05}s both` }}
            >
              <div className="food-card-image">
                {food.imageUrl && food.imageUrl.length <= 4 ? food.imageUrl : FOOD_EMOJI[food.category] || '🍽️'}
                <span className="food-card-category">{food.category}</span>
              </div>
              <div className="food-card-body">
                <h3 className="food-card-name">{food.name}</h3>
                <p className="food-card-desc">{food.description}</p>
                <div className="food-card-footer">
                  <div className="food-card-price">
                    {formatPrice(food.price)}
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addToCart(food)}
                    id={`add-to-cart-${food.id}`}
                  >
                    + Thêm
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FoodList;
