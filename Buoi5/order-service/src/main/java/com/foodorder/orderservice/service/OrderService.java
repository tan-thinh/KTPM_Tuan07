package com.foodorder.orderservice.service;

import com.foodorder.orderservice.model.Order;
import com.foodorder.orderservice.model.OrderItem;
import com.foodorder.orderservice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate;

    @Value("${user.service.url}")
    private String userServiceUrl;

    @Value("${food.service.url}")
    private String foodServiceUrl;

    public OrderService(OrderRepository orderRepository, RestTemplate restTemplate) {
        this.orderRepository = orderRepository;
        this.restTemplate = restTemplate;
    }

    public Order createOrder(Order order) {
        // 1. Validate user exists (inter-service call)
        try {
            restTemplate.getForObject(userServiceUrl + "/users/" + order.getUserId(), Object.class);
            System.out.println("✅ Order Service → User Service: User #" + order.getUserId() + " validated");
        } catch (Exception e) {
            System.out.println("⚠️ Order Service → User Service: Validation skipped (service unavailable)");
        }

        // 2. Validate foods exist and get prices (inter-service call)
        if (order.getItems() != null) {
            double calculatedTotal = 0;
            for (OrderItem item : order.getItems()) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> food = restTemplate.getForObject(
                            foodServiceUrl + "/foods/" + item.getFoodId(), Map.class);
                    if (food != null) {
                        item.setFoodName((String) food.get("name"));
                        double price = ((Number) food.get("price")).doubleValue();
                        item.setPrice(price);
                        System.out.println("✅ Order Service → Food Service: Food #" + item.getFoodId() + " = " + food.get("name"));
                    }
                } catch (Exception e) {
                    System.out.println("⚠️ Order Service → Food Service: Food #" + item.getFoodId() + " validation skipped");
                }
                calculatedTotal += item.getPrice() * item.getQuantity();
            }
            order.setTotalPrice(calculatedTotal);
        }

        // 3. Create order
        order.setStatus("PENDING");
        order.setCreatedAt(LocalDateTime.now());
        Order saved = orderRepository.save(order);

        System.out.println("🛒 Order #" + saved.getId() + " created — " + order.getUsername() + " — " + order.getTotalPrice() + "đ");
        return saved;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(String id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng với ID: " + id));
    }

    public Order updateOrderStatus(String id, String status) {
        Order order = getOrderById(id);
        order.setStatus(status);
        orderRepository.save(order);
        System.out.println("📋 Order #" + id + " status → " + status);
        return order;
    }
}
