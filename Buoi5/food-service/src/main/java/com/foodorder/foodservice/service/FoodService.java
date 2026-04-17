package com.foodorder.foodservice.service;

import com.foodorder.foodservice.model.Food;
import com.foodorder.foodservice.repository.FoodRepository;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class FoodService {

    private final FoodRepository foodRepository;

    public FoodService(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    @PostConstruct
    public void init() {
        if (foodRepository.count() == 0) {
            foodRepository.save(new Food("Phở Bò Tái Nạm",
                    "Phở bò truyền thống với nước dùng ninh xương 12 tiếng, thịt bò tái mềm và nạm giòn",
                    55000, "🍜", "Phở"));

            foodRepository.save(new Food("Cơm Tấm Sườn Bì Chả",
                    "Cơm tấm Sài Gòn với sườn nướng than hoa, bì heo và chả trứng thơm ngon",
                    45000, "🍚", "Cơm"));

            foodRepository.save(new Food("Bún Bò Huế",
                    "Bún bò Huế cay nồng đặc trưng với giò heo, huyết và chả cua",
                    50000, "🍜", "Bún"));

            foodRepository.save(new Food("Bánh Mì Thịt Nướng",
                    "Bánh mì giòn rụm với thịt nướng, rau sống, đồ chua và nước sốt đặc biệt",
                    30000, "🥖", "Bánh mì"));

            foodRepository.save(new Food("Gỏi Cuốn Tôm Thịt",
                    "Gỏi cuốn tươi mát với tôm, thịt heo, bún, rau sống cuốn bánh tráng",
                    35000, "🥗", "Gỏi"));

            foodRepository.save(new Food("Cơm Chiên Dương Châu",
                    "Cơm chiên vàng giòn với tôm, lạp xưởng, trứng và rau củ tươi",
                    40000, "🍚", "Cơm"));

            foodRepository.save(new Food("Hủ Tiếu Nam Vang",
                    "Hủ tiếu nước trong với thịt bằm, tôm, gan heo và giá đỗ giòn",
                    45000, "🍜", "Hủ tiếu"));

            foodRepository.save(new Food("Trà Sữa Trân Châu",
                    "Trà sữa thơm béo với trân châu đường đen dai mềm",
                    35000, "🧋", "Đồ uống"));

            foodRepository.save(new Food("Chè Bưởi",
                    "Chè bưởi mát lạnh với cùi bưởi dẻo, đậu xanh và nước cốt dừa béo ngậy",
                    25000, "🍮", "Tráng miệng"));

            foodRepository.save(new Food("Bún Chả Hà Nội",
                    "Bún chả với thịt nướng than, chả viên thơm lừng kèm nước mắm chua ngọt",
                    48000, "🍜", "Bún"));

            System.out.println("✅ Food Service: Seeded 10 Vietnamese dishes");
        }
    }

    public Food addFood(Food food) {
        return foodRepository.save(food);
    }

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

        public Food getFoodById(String id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy món ăn với ID: " + id));
    }

        public Food updateFood(String id, Food updated) {
        Food existing = getFoodById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setImageUrl(updated.getImageUrl());
        existing.setCategory(updated.getCategory());
        return foodRepository.save(existing);
    }

        public void deleteFood(String id) {
        if (!foodRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy món ăn với ID: " + id);
        }
        foodRepository.deleteById(id);
    }
}
