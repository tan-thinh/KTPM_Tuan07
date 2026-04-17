package com.foodorder.paymentservice.controller;

import com.foodorder.paymentservice.model.Notification;
import com.foodorder.paymentservice.model.Payment;
import com.foodorder.paymentservice.service.NotificationService;
import com.foodorder.paymentservice.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class PaymentController {

    private final PaymentService paymentService;
    private final NotificationService notificationService;

    public PaymentController(PaymentService paymentService, NotificationService notificationService) {
        this.paymentService = paymentService;
        this.notificationService = notificationService;
    }

    // POST /api/payments — Tạo thanh toán
    @PostMapping("/payments")
    public ResponseEntity<?> createPayment(@RequestBody Payment payment) {
        try {
            Payment created = paymentService.createPayment(payment);
            return ResponseEntity.ok(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    // GET /api/payments — Lấy danh sách payments
    @GetMapping("/payments")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    // GET /api/notifications — Lấy danh sách thông báo
    @GetMapping("/notifications")
    public ResponseEntity<List<Notification>> getNotifications() {
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }
}
