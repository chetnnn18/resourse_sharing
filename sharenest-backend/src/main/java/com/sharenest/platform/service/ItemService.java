package com.sharenest.platform.service;

import com.sharenest.platform.dto.ItemForm;
import com.sharenest.platform.entity.*;
import com.sharenest.platform.exception.*;
import com.sharenest.platform.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ItemService {

    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;

    public ItemService(ItemRepository itemRepository, CategoryRepository categoryRepository) {
        this.itemRepository = itemRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<Item> search(String keyword, Long categoryId) {
        return itemRepository.searchApproved(
            (keyword == null || keyword.isBlank()) ? null : keyword.trim(),
            categoryId
        );
    }

    @Transactional(readOnly = true)
    public List<Item> getLatest() { return itemRepository.findLatest6(); }

    @Transactional(readOnly = true)
    public Item findById(Long id) {
        return itemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Item not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<Item> findByOwner(User owner) { return itemRepository.findByOwner(owner); }

    @Transactional(readOnly = true)
    public List<Item> findAll() { return itemRepository.findAll(); }

    @Transactional(readOnly = true)
    public List<Item> findByApprovalStatus(ResourceApprovalStatus status) {
        return itemRepository.findByApprovalStatus(status);
    }

    public Item create(ItemForm form, User owner) {
        Category category = categoryRepository.findById(form.getCategoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + form.getCategoryId()));

        Item item = new Item();
        applyForm(item, form, category);
        item.setOwner(owner);
        item.setApprovalStatus(ResourceApprovalStatus.PENDING);
        return itemRepository.save(item);
    }

    public Item update(Long id, ItemForm form, User requestingUser) {
        Item item = findById(id);

        if (!item.getOwner().getId().equals(requestingUser.getId())
                && requestingUser.getRole() != Role.ADMIN) {
            throw new AccessDeniedForResourceException("You don't have permission to edit this item.");
        }

        Category category = categoryRepository.findById(form.getCategoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + form.getCategoryId()));

        applyForm(item, form, category);
        // Re-submit for approval if status changes or item is updated
        if (item.getApprovalStatus() == ResourceApprovalStatus.REJECTED) {
            item.setApprovalStatus(ResourceApprovalStatus.PENDING);
        }
        return itemRepository.save(item);
    }

    public void delete(Long id, User requestingUser) {
        Item item = findById(id);
        if (!item.getOwner().getId().equals(requestingUser.getId())
                && requestingUser.getRole() != Role.ADMIN) {
            throw new AccessDeniedForResourceException("You don't have permission to delete this item.");
        }
        itemRepository.delete(item);
    }

    public Item approve(Long id) {
        Item item = findById(id);
        item.setApprovalStatus(ResourceApprovalStatus.APPROVED);
        return itemRepository.save(item);
    }

    public Item reject(Long id) {
        Item item = findById(id);
        item.setApprovalStatus(ResourceApprovalStatus.REJECTED);
        return itemRepository.save(item);
    }

    private void applyForm(Item item, ItemForm form, Category category) {
        item.setTitle(form.getTitle());
        item.setDescription(form.getDescription());
        item.setLocation(form.getLocation());
        item.setPrice(form.getPrice());
        item.setStatus(form.getStatus() != null ? form.getStatus() : ItemStatus.AVAILABLE);
        item.setCategory(category);
        if (form.getImageUrl() != null && !form.getImageUrl().isBlank()) {
            item.setImageUrl(form.getImageUrl());
        }
    }
}
