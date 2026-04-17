package com.foodorder.paymentservice.service;

import com.foodorder.paymentservice.model.Notification;
import com.foodorder.paymentservice.repository.NotificationRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public void sendNotification(String message) {
        Notification notif = new Notification(message);
        notificationRepository.save(notif);
        // Console log (giả lập gửi thông báo)
        System.out.println("🔔 [NOTIFICATION] " + message);
    }

    public List<Notification> getAllNotifications() {
        // Trả về mới nhất trước
        return notificationRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }
}
