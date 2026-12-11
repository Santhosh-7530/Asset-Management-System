package com.ams.assetmanagement.repository;

import com.ams.assetmanagement.entity.Allocation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AllocationRepository extends JpaRepository<Allocation, UUID> {

    List<Allocation> findAllByOrderByAssignedDateDesc();

    boolean existsByAssetIdAndStatusIgnoreCase(UUID assetId, String status);

    boolean existsByEmployeeIdAndStatusIgnoreCase(UUID employeeId, String status);

    boolean existsByAssetId(UUID assetId);

    boolean existsByEmployeeId(UUID employeeId);

    long countByStatusIgnoreCase(String status);
}
