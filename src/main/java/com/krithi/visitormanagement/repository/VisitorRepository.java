package com.krithi.visitormanagement.repository;

import com.krithi.visitormanagement.entity.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    long countByStatus(String status);
}