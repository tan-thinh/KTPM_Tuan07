package com.foodorder.userservice.service;

import com.foodorder.userservice.model.User;
import com.foodorder.userservice.repository.UserRepository;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostConstruct
    public void init() {
        // Seed data
        if (userRepository.count() == 0) {
            userRepository.save(new User("admin", "admin123", "Quản trị viên", "ADMIN"));
            userRepository.save(new User("user1", "user123", "Nguyễn Văn A", "USER"));
            userRepository.save(new User("user2", "user123", "Trần Thị B", "USER"));
            System.out.println("✅ User Service: Seeded 3 users (admin, user1, user2)");
        }
    }

    public User register(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username '" + user.getUsername() + "' đã tồn tại!");
        }
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }
        return userRepository.save(user);
    }

    public User login(String username, String password) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Sai tên đăng nhập hoặc mật khẩu!"));
        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Sai tên đăng nhập hoặc mật khẩu!");
        }
        return user;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user với ID: " + id));
    }
}
