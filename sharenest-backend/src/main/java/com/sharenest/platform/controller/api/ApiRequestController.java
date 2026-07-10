package com.sharenest.platform.controller.api;

import com.sharenest.platform.dto.BorrowRequestForm;
import com.sharenest.platform.entity.*;
import com.sharenest.platform.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/requests")
public class ApiRequestController {

    private final BorrowRequestService requestService;
    private final UserService userService;
    private final ApiItemController itemController;

    public ApiRequestController(BorrowRequestService requestService, UserService userService, ApiItemController itemController) {
        this.requestService = requestService;
        this.userService = userService;
        this.itemController = itemController;
    }

    @PostMapping("/items/{itemId}/borrow")
    public ResponseEntity<?> borrow(
        @PathVariable Long itemId,
        @RequestBody BorrowRequestForm form,
        Authentication auth
    ) {
        try {
            User user = userService.findByEmail(auth.getName());
            BorrowRequest req = requestService.create(itemId, form, user);
            return ResponseEntity.ok(toMap(req));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> myRequests(Authentication auth) {
        User user = userService.findByEmail(auth.getName());
        return ResponseEntity.ok(
            requestService.findByBorrower(user).stream().map(this::toMap).toList()
        );
    }

    @GetMapping("/incoming")
    public ResponseEntity<?> incoming(Authentication auth) {
        User user = userService.findByEmail(auth.getName());
        return ResponseEntity.ok(
            requestService.findByItemOwner(user).stream().map(this::toMap).toList()
        );
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Long id, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            return ResponseEntity.ok(toMap(requestService.approve(id, user)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Long id, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            return ResponseEntity.ok(toMap(requestService.reject(id, user)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<?> markReturned(@PathVariable Long id, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            return ResponseEntity.ok(toMap(requestService.markReturned(id, user)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable Long id, Authentication auth) {
        try {
            User user = userService.findByEmail(auth.getName());
            return ResponseEntity.ok(toMap(requestService.cancel(id, user)));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    private Map<String, Object> toMap(BorrowRequest req) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id",        req.getId());
        m.put("startDate", req.getStartDate());
        m.put("endDate",   req.getEndDate());
        m.put("message",   req.getMessage());
        m.put("status",    req.getStatus());
        m.put("createdAt", req.getCreatedAt());

        if (req.getItem() != null) m.put("item", itemController.toMap(req.getItem()));

        if (req.getBorrower() != null) {
            m.put("borrower", Map.of(
                "id",       req.getBorrower().getId(),
                "fullName", req.getBorrower().getFullName(),
                "email",    req.getBorrower().getEmail(),
                "phone",    req.getBorrower().getPhone()
            ));
        }
        return m;
    }
}
