package com.foodorder.paymentservice.service;

import com.foodorder.paymentservice.model.Payment;
import com.foodorder.paymentservice.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final RestTemplate restTemplate;
    private final NotificationService notificationService;

    @Value("${order.service.url}")
    private String orderServiceUrl;

    public PaymentService(PaymentRepository paymentRepository, RestTemplate restTemplate, NotificationService notificationService) {
        this.paymentRepository = paymentRepository;
        this.restTemplate = restTemplate;
        this.notificationService = notificationService;
    }

    public Payment createPayment(Payment payment) {
        payment.setStatus("SUCCESS");
        payment.setPaidAt(LocalDateTime.now());
        Payment saved = paymentRepository.save(payment);

        // Inter-service call: cập nhật trạng thái order → PAID
        try {
            restTemplate.put(
                    orderServiceUrl + "/orders/" + payment.getOrderId() + "/status",
                    Map.of("status", "PAID")
            );
            System.out.println("✅ Payment Service → Order Service: Order #" + payment.getOrderId() + " → PAID");
        } catch (Exception e) {
            System.out.println("⚠️ Payment Service → Order Service: Update failed — " + e.getMessage());
        }

        // Lấy thông tin order để tạo notification
        String username = "Unknown";
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> order = restTemplate.getForObject(
                    orderServiceUrl + "/orders/" + payment.getOrderId(), Map.class);
            if (order != null) {
                username = (String) order.get("username");
            }
        } catch (Exception e) {
            System.out.println("⚠️ Could not fetch order details for notification");
        }

        // Tạo notification
        String methodName = "COD".equals(payment.getMethod()) ? "Tiền mặt" : "Chuyển khoản";
        String formattedAmount = String.format("%,.0fđ", payment.getAmount());
        String message = String.format("User %s đã thanh toán đơn #%s thành công — %s — %s",
                username, payment.getOrderId(), methodName, formattedAmount);
        notificationService.sendNotification(message);

        System.out.println("💳 Payment #" + saved.getId() + " — Order #" + payment.getOrderId() + " — " + payment.getMethod() + " — " + formattedAmount);
        return saved;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}
