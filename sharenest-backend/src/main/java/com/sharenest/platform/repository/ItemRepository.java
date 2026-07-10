package com.sharenest.platform.repository;

import com.sharenest.platform.entity.*;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ItemRepository extends JpaRepository<Item, Long> {

    @EntityGraph(attributePaths = {"category", "owner"})
    List<Item> findAll();

    @EntityGraph(attributePaths = {"category", "owner"})
    List<Item> findByOwner(User owner);

    @EntityGraph(attributePaths = {"category", "owner"})
    List<Item> findByApprovalStatus(ResourceApprovalStatus approvalStatus);

    @EntityGraph(attributePaths = {"category", "owner"})
    Optional<Item> findById(Long id);

    @EntityGraph(attributePaths = {"category", "owner"})
    @Query("""
        SELECT i FROM Item i
        WHERE i.approvalStatus = 'APPROVED'
        AND (:keyword IS NULL OR LOWER(i.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
             OR LOWER(i.location) LIKE LOWER(CONCAT('%', :keyword, '%')))
        AND (:categoryId IS NULL OR i.category.id = :categoryId)
        ORDER BY i.createdAt DESC
    """)
    List<Item> searchApproved(
        @Param("keyword") String keyword,
        @Param("categoryId") Long categoryId
    );

    @EntityGraph(attributePaths = {"category", "owner"})
    @Query("SELECT i FROM Item i WHERE i.approvalStatus = 'APPROVED' ORDER BY i.createdAt DESC LIMIT 6")
    List<Item> findLatest6();
}
