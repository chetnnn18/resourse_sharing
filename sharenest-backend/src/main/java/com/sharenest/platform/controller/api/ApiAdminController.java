package com.sharenest.platform.controller.api;

import com.sharenest.platform.entity.*;
import com.sharenest.platform.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class ApiAdminController {

    private final UserService userService;
    private final ItemService itemService;
    private final BorrowRequestService requestService;
    private final ApiItemController itemController;

    public ApiAdminController(UserService userService, ItemService itemService,
                               BorrowRequestService requestService, ApiItemController itemController) {
        this.userService = userService;
        this.itemService = itemService;
        this.requestService = requestService;
        this.itemController = itemController;
    }

    // ── Stats ─────────────────────────────────────────────────────────────────

    @GetMapping("/stats")
    public ResponseEntity<?> stats() {
        List<User> users       = userService.findAll();
        List<Item> items       = itemService.findAll();
        List<BorrowRequest> requests = requestService.findAll();

        long adminCount   = users.stream().filter(u -> u.getRole() == Role.ADMIN).count();
        long pendingItems = itemService.findByApprovalStatus(ResourceApprovalStatus.PENDING).size();
        long availItems   = items.stream().filter(i -> i.getStatus() == ItemStatus.AVAILABLE).count();
        long pendingReqs  = requests.stream().filter(r -> r.getStatus() == BorrowStatus.PENDING).count();

        // Recent users (last 5)
        List<Map<String, Object>> recentUsers = users.stream()
            .sorted(Comparator.comparing(User::getCreatedAt).reversed())
            .limit(5)
            .map(u -> Map.<String, Object>of(
                "id",        u.getId(),
                "fullName",  u.getFullName(),
                "email",     u.getEmail(),
                "role",      u.getRole().name(),
                "createdAt", u.getCreatedAt()
            ))
            .collect(Collectors.toList());

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("totalUsers",        users.size());
        result.put("adminUsers",        adminCount);
        result.put("regularUsers",      users.size() - adminCount);
        result.put("totalItems",        items.size());
        result.put("availableItems",    availItems);
        result.put("pendingResources",  pendingItems);
        result.put("totalRequests",     requests.size());
        result.put("pendingRequests",   pendingReqs);
        result.put("recentUsers",       recentUsers);
        return ResponseEntity.ok(result);
    }

    // ── Users ─────────────────────────────────────────────────────────────────

    @GetMapping("/users")
    public ResponseEntity<?> users() {
        return ResponseEntity.ok(
            userService.findAll().stream().map(u -> {
                Map<String, Object> m = new LinkedHashMap<>();
                m.put("id",        u.getId());
                m.put("fullName",  u.getFullName());
                m.put("email",     u.getEmail());
                m.put("phone",     u.getPhone());
                m.put("address",   u.getAddress());
                m.put("role",      u.getRole().name());
                m.put("enabled",   u.isEnabled());
                m.put("createdAt", u.getCreatedAt());
                return m;
            }).toList()
        );
    }

    @PostMapping("/users/{id}/toggle")
    public ResponseEntity<?> toggleUser(@PathVariable Long id) {
        try {
            User u = userService.toggleEnabled(id);
            return ResponseEntity.ok(Map.of("id", u.getId(), "enabled", u.isEnabled()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Items ─────────────────────────────────────────────────────────────────

    @GetMapping("/items")
    public ResponseEntity<?> items() {
        return ResponseEntity.ok(itemService.findAll().stream().map(itemController::toMap).toList());
    }

    @GetMapping("/resources/pending")
    public ResponseEntity<?> pending() {
        return ResponseEntity.ok(
            itemService.findByApprovalStatus(ResourceApprovalStatus.PENDING)
                .stream().map(itemController::toMap).toList()
        );
    }

    @PostMapping("/resources/{id}/approve")
    public ResponseEntity<?> approveItem(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(itemController.toMap(itemService.approve(id)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/resources/{id}/reject")
    public ResponseEntity<?> rejectItem(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(itemController.toMap(itemService.reject(id)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Requests ──────────────────────────────────────────────────────────────

    @GetMapping("/requests")
    public ResponseEntity<?> requests() {
        return ResponseEntity.ok(
            requestService.findAll().stream().map(req -> {
                Map<String, Object> m = new LinkedHashMap<>();
                m.put("id",        req.getId());
                m.put("startDate", req.getStartDate());
                m.put("endDate",   req.getEndDate());
                m.put("status",    req.getStatus());
                m.put("createdAt", req.getCreatedAt());
                if (req.getItem() != null) m.put("item", itemController.toMap(req.getItem()));
                if (req.getBorrower() != null) m.put("borrower", Map.of(
                    "id", req.getBorrower().getId(),
                    "fullName", req.getBorrower().getFullName(),
                    "email", req.getBorrower().getEmail()
                ));
                return m;
            }).toList()
        );
    }
}
