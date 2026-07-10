package com.sharenest.platform.controller.api;

import com.sharenest.platform.dto.ItemForm;
import com.sharenest.platform.entity.*;
import com.sharenest.platform.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/items")
public class ApiItemController {

    private final ItemService itemService;
    private final UserService userService;
    private final CategoryService categoryService;

    public ApiItemController(ItemService itemService, UserService userService, CategoryService categoryService) {
        this.itemService = itemService;
        this.userService = userService;
        this.categoryService = categoryService;
    }

    // ── Browse (public) ───────────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<?> browse(
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) Long categoryId
    ) {
        return ResponseEntity.ok(
            itemService.search(keyword, categoryId).stream().map(this::toMap).toList()
        );
    }

    @GetMapping("/latest")
    public ResponseEntity<?> latest() {
        return ResponseEntity.ok(itemService.getLatest().stream().map(this::toMap).toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOne(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(toMap(itemService.findById(id)));
        } catch (Exception e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        }
    }

    // ── Current user's items (protected) ──────────────────────────────────────

    @GetMapping("/my")
    public ResponseEntity<?> myItems(Authentication auth) {
        User user = userService.findByEmail(auth.getName());
        return ResponseEntity.ok(itemService.findByOwner(user).stream().map(this::toMap).toList());
    }

    // ── Create ────────────────────────────────────────────────────────────────

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            ItemForm form = parseItemForm(body);
            Item item = itemService.create(form, user);
            return ResponseEntity.ok(toMap(item));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Update ────────────────────────────────────────────────────────────────

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, Object> body, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            ItemForm form = parseItemForm(body);
            Item item = itemService.update(id, form, user);
            return ResponseEntity.ok(toMap(item));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Delete ────────────────────────────────────────────────────────────────

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            itemService.delete(id, user);
            return ResponseEntity.ok(Map.of("message", "Item deleted."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private ItemForm parseItemForm(Map<String, Object> body) {
        ItemForm form = new ItemForm();
        form.setTitle(getString(body, "title"));
        form.setDescription(getString(body, "description"));
        form.setLocation(getString(body, "location"));
        form.setImageUrl(getString(body, "imageUrl"));

        Object priceObj = body.get("price");
        if (priceObj != null) {
            form.setPrice(new BigDecimal(priceObj.toString()));
        } else {
            form.setPrice(BigDecimal.ZERO);
        }

        Object catId = body.get("categoryId");
        if (catId != null) form.setCategoryId(Long.parseLong(catId.toString()));

        Object statusStr = body.get("status");
        if (statusStr != null) {
            try { form.setStatus(ItemStatus.valueOf(statusStr.toString())); } catch (Exception ignored) {}
        }
        return form;
    }

    private String getString(Map<String, Object> body, String key) {
        Object val = body.get(key);
        return val != null ? val.toString().trim() : null;
    }

    Map<String, Object> toMap(Item item) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id",             item.getId());
        m.put("title",          item.getTitle());
        m.put("description",    item.getDescription());
        m.put("location",       item.getLocation());
        m.put("imageUrl",       item.getImageUrl());
        m.put("price",          item.getPrice());
        m.put("status",         item.getStatus());
        m.put("approvalStatus", item.getApprovalStatus());
        m.put("createdAt",      item.getCreatedAt());
        m.put("updatedAt",      item.getUpdatedAt());

        Category category = item.getCategory();
        if (category != null) {
            m.put("category", Map.of("id", category.getId(), "name", category.getName()));
        }

        User owner = item.getOwner();
        if (owner != null) {
            Map<String, Object> ownerMap = new LinkedHashMap<>();
            ownerMap.put("id",       owner.getId());
            ownerMap.put("fullName", owner.getFullName());
            ownerMap.put("email",    owner.getEmail());
            ownerMap.put("phone",    owner.getPhone());
            m.put("owner", ownerMap);
        }
        return m;
    }
}
