package com.sharenest.platform.controller.api;

import com.sharenest.platform.entity.Item;
import com.sharenest.platform.repository.ItemRepository;
import com.sharenest.platform.service.ItemService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class ApiItemControllerLazyLoadingTest {

    @Autowired
    private ItemService itemService;

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private ApiItemController itemController;

    @Test
    void toMapShouldWorkForDetachedItemsWithLazyRelations() {
        Item item = itemRepository.findAll().stream().findFirst().orElseThrow(() -> new IllegalStateException("No items found"));

        Map<String, Object> mapped = assertDoesNotThrow(() -> itemController.toMap(item));

        assertNotNull(mapped);
        assertTrue(mapped.containsKey("category"));
        assertTrue(mapped.containsKey("owner"));
        assertNotNull(mapped.get("title"));
    }
}
