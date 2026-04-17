# Mini Food Ordering System — Service-Based Architecture

## Overview

Xây dựng hệ thống đặt món ăn nội bộ cho nhân viên (ShopeeFood mini) sử dụng **Service-Based Architecture**. Hệ thống gồm **4 Spring Boot services** và **1 ReactJS frontend**.

## Architecture Diagram

```mermaid
graph TB
    subgraph Frontend
        FE["ReactJS App<br/>:3000"]
    end

    subgraph Services
        US["User Service<br/>:8081"]
        FS["Food Service<br/>:8082"]
        OS["Order Service<br/>:8083"]
        PS["Payment + Notification<br/>:8084"]
    end

    FE -->|REST API| US
    FE -->|REST API| FS
    FE -->|REST API| OS
    FE -->|REST API| PS

    OS -->|Validate User| US
    OS -->|Get Food Info| FS
    PS -->|Update Order Status| OS
    PS -->|Send Notification| PS
```

## Project Structure

```
e:\NAM4\NAM4_KTPM\Buoi5\
├── frontend/                    # ReactJS App
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── FoodList.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── OrderForm.jsx
│   │   │   ├── OrderList.jsx
│   │   │   ├── Payment.jsx
│   │   │   ├── Notification.jsx
│   │   │   └── Navbar.jsx
│   │   ├── services/
│   │   │   └── api.js           # Axios configuration
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── user-service/                # Spring Boot :8081
│   └── src/main/java/com/foodorder/userservice/
│       ├── controller/UserController.java
│       ├── model/User.java
│       ├── service/UserService.java
│       └── UserServiceApplication.java
│
├── food-service/                # Spring Boot :8082
│   └── src/main/java/com/foodorder/foodservice/
│       ├── controller/FoodController.java
│       ├── model/Food.java
│       ├── service/FoodService.java
│       └── FoodServiceApplication.java
│
├── order-service/               # Spring Boot :8083
│   └── src/main/java/com/foodorder/orderservice/
│       ├── controller/OrderController.java
│       ├── model/Order.java
│       ├── dto/
│       ├── service/OrderService.java
│       └── OrderServiceApplication.java
│
└── payment-service/             # Spring Boot :8084
    └── src/main/java/com/foodorder/paymentservice/
        ├── controller/PaymentController.java
        ├── model/Payment.java
        ├── service/PaymentService.java
        ├── service/NotificationService.java
        └── PaymentServiceApplication.java
```

---

## Proposed Changes

### 1. User Service (Port 8081)

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Đăng ký tài khoản mới |
| POST | `/api/login` | Đăng nhập |
| GET | `/api/users` | Lấy danh sách users |
| GET | `/api/users/{id}` | Lấy user theo ID (cho Order Service validate) |

#### Data Model — `User`

```java
public class User {
    private Long id;
    private String username;
    private String password;
    private String fullName;
    private String role; // "USER" or "ADMIN"
}
```

#### Key Details
- Lưu trữ: **In-memory** (ConcurrentHashMap) — đơn giản, không cần DB
- Password: Lưu plain text (đơn giản cho demo, không cần BCrypt)
- JWT: **Không dùng** — dùng simple token (username) trả về khi login
- Seed data: 1 admin (`admin/admin123`) + 1 user (`user1/user123`)

---

### 2. Food Service (Port 8082)

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/foods` | Lấy danh sách tất cả món ăn |
| GET | `/api/foods/{id}` | Lấy chi tiết 1 món |
| POST | `/api/foods` | Thêm món mới (ADMIN) |
| PUT | `/api/foods/{id}` | Sửa món (ADMIN) |
| DELETE | `/api/foods/{id}` | Xóa món (ADMIN) |

#### Data Model — `Food`

```java
public class Food {
    private Long id;
    private String name;
    private String description;
    private double price;
    private String imageUrl;
    private String category; // "Cơm", "Phở", "Đồ uống", etc.
}
```

#### Key Details
- Seed sẵn **8-10 món ăn Việt Nam**: Phở bò, Cơm tấm, Bánh mì, Bún bò Huế...
- Image: Dùng emoji hoặc placeholder URL
- Không cần auth phức tạp

---

### 3. Order Service (Port 8083)

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Tạo đơn hàng mới |
| GET | `/api/orders` | Lấy tất cả orders |
| GET | `/api/orders/{id}` | Lấy chi tiết 1 order |
| PUT | `/api/orders/{id}/status` | Cập nhật trạng thái order |

#### Data Model — `Order`

```java
public class Order {
    private Long id;
    private Long userId;
    private String username;
    private List<OrderItem> items;
    private double totalPrice;
    private String status; // "PENDING", "PAID", "CANCELLED"
    private LocalDateTime createdAt;
}

public class OrderItem {
    private Long foodId;
    private String foodName;
    private double price;
    private int quantity;
}
```

#### Inter-Service Communication
- **Gọi User Service** (`http://localhost:8081/api/users/{id}`) để validate user tồn tại
- **Gọi Food Service** (`http://localhost:8082/api/foods/{id}`) để lấy thông tin + giá món

---

### 4. Payment + Notification Service (Port 8084)

#### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments` | Tạo thanh toán cho order |
| GET | `/api/payments` | Lấy danh sách payments |
| GET | `/api/notifications` | Lấy danh sách thông báo |

#### Data Model — `Payment`

```java
public class Payment {
    private Long id;
    private Long orderId;
    private String method; // "COD" or "BANKING"
    private double amount;
    private String status; // "SUCCESS", "FAILED"
    private LocalDateTime paidAt;
}
```

#### Inter-Service Communication
- **Gọi Order Service** (`http://localhost:8083/api/orders/{id}/status`) để cập nhật trạng thái → `PAID`
- **Notification**: Console log + lưu in-memory danh sách notifications

#### Notification Format
```
[NOTIFICATION] User {username} đã đặt đơn #{orderId} thành công — {method} — {amount}đ
```

---

### 5. Frontend (ReactJS — Port 3000)

#### Pages/Components

| Component | Route | Description |
|-----------|-------|-------------|
| `Login` | `/login` | Form đăng nhập |
| `Register` | `/register` | Form đăng ký |
| `FoodList` | `/` | Danh sách món + nút thêm giỏ hàng |
| `Cart` | `/cart` | Giỏ hàng + nút đặt hàng |
| `OrderList` | `/orders` | Lịch sử đơn hàng |
| `Payment` | `/payment/:orderId` | Chọn phương thức thanh toán |
| `Navbar` | — | Navigation bar + trạng thái login |

#### Tech Stack
- **Vite** + React (nhanh hơn CRA)
- **Axios** cho HTTP requests
- **React Router** cho navigation
- **CSS** thuần (đẹp, modern design)

#### Design
- Dark theme với gradient accents (cam/đỏ — phù hợp food app)
- Card-based layout cho danh sách món
- Responsive design
- Micro-animations cho interactions

---

## User Review Required

> [!IMPORTANT]
> **Lưu trữ dữ liệu**: Tất cả services đều dùng **in-memory storage** (ConcurrentHashMap). Dữ liệu sẽ mất khi restart service. Bạn có muốn dùng **H2 Database** (embedded) thay thế không?

> [!IMPORTANT]
> **Authentication**: Plan hiện tại dùng simple username-based auth (không JWT). Có cần thêm JWT không?

> [!NOTE]
> **Deployment**: Plan hiện tại cấu hình cho **localhost** (tất cả services chạy trên 1 máy). Khi demo LAN, chỉ cần thay đổi IP trong file `api.js` của frontend.

---

## Open Questions

1. **H2 Database hay In-Memory?** — In-memory đơn giản hơn, nhưng H2 cho persistence khi dev.
2. **JWT hay Simple Auth?** — JWT phức tạp hơn nhưng gần thực tế hơn.
3. **Có cần Maven Wrapper?** — Để đảm bảo build được trên mọi máy.

---

## Verification Plan

### Automated Tests
- Chạy tất cả 4 services + frontend
- Test flow: Register → Login → Xem menu → Thêm giỏ hàng → Đặt order → Thanh toán → Nhận thông báo

### Manual Verification (Demo Scenario)
1. **Register**: Tạo tài khoản mới
2. **Login**: Đăng nhập với tài khoản vừa tạo
3. **Browse Foods**: Xem danh sách 10 món ăn
4. **Add to Cart**: Thêm 2-3 món vào giỏ
5. **Create Order**: Xác nhận đơn hàng
6. **Payment**: Chọn COD hoặc Banking → thanh toán
7. **Notification**: Xác nhận notification xuất hiện

### Inter-Service Communication Test
- Order Service gọi User Service → validate OK
- Order Service gọi Food Service → lấy thông tin món OK
- Payment Service gọi Order Service → update status OK
- Payment Service log notification OK
