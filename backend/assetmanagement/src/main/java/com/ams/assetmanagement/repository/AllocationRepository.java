package com.ams.assetmanagement.repository;

import com.ams.assetmanagement.entity.Allocation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AllocationRepository
        extends JpaRepository<Allocation, UUID> {
}