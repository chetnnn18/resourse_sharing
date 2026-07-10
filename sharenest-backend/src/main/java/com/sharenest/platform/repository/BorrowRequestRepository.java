package com.sharenest.platform.repository;

import com.sharenest.platform.entity.*;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BorrowRequestRepository extends JpaRepository<BorrowRequest, Long> {

    @EntityGraph(attributePaths = {"item", "borrower"})
    List<BorrowRequest> findAll();

    @EntityGraph(attributePaths = {"item", "borrower"})
    List<BorrowRequest> findByBorrower(User borrower);

    @EntityGraph(attributePaths = {"item", "borrower"})
    List<BorrowRequest> findByItem_Owner(User owner);

    @EntityGraph(attributePaths = {"item", "borrower"})
    List<BorrowRequest> findByItem(Item item);
}
