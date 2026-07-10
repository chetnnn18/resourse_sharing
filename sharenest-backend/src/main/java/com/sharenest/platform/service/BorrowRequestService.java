package com.sharenest.platform.service;

import com.sharenest.platform.dto.BorrowRequestForm;
import com.sharenest.platform.entity.*;
import com.sharenest.platform.exception.*;
import com.sharenest.platform.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class BorrowRequestService {

    private final BorrowRequestRepository requestRepository;
    private final ItemRepository itemRepository;

    public BorrowRequestService(BorrowRequestRepository requestRepository, ItemRepository itemRepository) {
        this.requestRepository = requestRepository;
        this.itemRepository = itemRepository;
    }

    public BorrowRequest create(Long itemId, BorrowRequestForm form, User borrower) {
        Item item = itemRepository.findById(itemId)
            .orElseThrow(() -> new ResourceNotFoundException("Item not found: " + itemId));

        if (item.getOwner().getId().equals(borrower.getId())) {
            throw new IllegalStateException("You cannot borrow your own item.");
        }
        if (item.getStatus() != ItemStatus.AVAILABLE) {
            throw new IllegalStateException("Item is not available for borrowing.");
        }
        if (item.getApprovalStatus() != ResourceApprovalStatus.APPROVED) {
            throw new IllegalStateException("Item has not been approved yet.");
        }
        if (form.getEndDate().isBefore(form.getStartDate())) {
            throw new IllegalArgumentException("End date cannot be before start date.");
        }

        BorrowRequest req = new BorrowRequest();
        req.setItem(item);
        req.setBorrower(borrower);
        req.setStartDate(form.getStartDate());
        req.setEndDate(form.getEndDate());
        req.setMessage(form.getMessage());
        req.setStatus(BorrowStatus.PENDING);
        return requestRepository.save(req);
    }

    @Transactional(readOnly = true)
    public List<BorrowRequest> findByBorrower(User borrower) {
        return requestRepository.findByBorrower(borrower);
    }

    @Transactional(readOnly = true)
    public List<BorrowRequest> findByItemOwner(User owner) {
        return requestRepository.findByItem_Owner(owner);
    }

    @Transactional(readOnly = true)
    public List<BorrowRequest> findAll() {
        return requestRepository.findAll();
    }

    @Transactional(readOnly = true)
    public BorrowRequest findById(Long id) {
        return requestRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Borrow request not found: " + id));
    }

    public BorrowRequest approve(Long id, User currentUser) {
        BorrowRequest req = findById(id);
        assertIsOwner(req, currentUser);
        if (req.getStatus() != BorrowStatus.PENDING) {
            throw new IllegalStateException("Only PENDING requests can be approved.");
        }
        req.setStatus(BorrowStatus.APPROVED);
        req.getItem().setStatus(ItemStatus.BORROWED);
        itemRepository.save(req.getItem());
        return requestRepository.save(req);
    }

    public BorrowRequest reject(Long id, User currentUser) {
        BorrowRequest req = findById(id);
        assertIsOwner(req, currentUser);
        if (req.getStatus() != BorrowStatus.PENDING) {
            throw new IllegalStateException("Only PENDING requests can be rejected.");
        }
        req.setStatus(BorrowStatus.REJECTED);
        return requestRepository.save(req);
    }

    public BorrowRequest markReturned(Long id, User currentUser) {
        BorrowRequest req = findById(id);
        assertIsOwner(req, currentUser);
        if (req.getStatus() != BorrowStatus.APPROVED) {
            throw new IllegalStateException("Only APPROVED requests can be marked returned.");
        }
        req.setStatus(BorrowStatus.RETURNED);
        req.getItem().setStatus(ItemStatus.AVAILABLE);
        itemRepository.save(req.getItem());
        return requestRepository.save(req);
    }

    public BorrowRequest cancel(Long id, User currentUser) {
        BorrowRequest req = findById(id);
        if (!req.getBorrower().getId().equals(currentUser.getId())) {
            throw new AccessDeniedForResourceException("Only the borrower can cancel this request.");
        }
        if (req.getStatus() != BorrowStatus.PENDING) {
            throw new IllegalStateException("Only PENDING requests can be cancelled.");
        }
        req.setStatus(BorrowStatus.CANCELLED);
        return requestRepository.save(req);
    }

    private void assertIsOwner(BorrowRequest req, User user) {
        if (!req.getItem().getOwner().getId().equals(user.getId()) && user.getRole() != Role.ADMIN) {
            throw new AccessDeniedForResourceException("You don't own this item.");
        }
    }
}
