package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.DashboardResponseDto;
import com.ams.assetmanagement.repository.AllocationRepository;
import com.ams.assetmanagement.repository.AssetCategoryRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import com.ams.assetmanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final AssetRepository assetRepository;
    private final AssetCategoryRepository assetCategoryRepository;
    private final AllocationRepository allocationRepository;

    public DashboardService(
            EmployeeRepository employeeRepository,
            AssetRepository assetRepository,
            AssetCategoryRepository assetCategoryRepository,
            AllocationRepository allocationRepository) {

        this.employeeRepository = employeeRepository;
        this.assetRepository = assetRepository;
        this.assetCategoryRepository = assetCategoryRepository;
        this.allocationRepository = allocationRepository;
    }

    public DashboardResponseDto getDashboard() {
        long assignedAssets = assetRepository.countByStatusIgnoreCase("ASSIGNED")
                + assetRepository.countByStatusIgnoreCase("ALLOCATED");

        return DashboardResponseDto.builder()
                .totalEmployees(employeeRepository.count())
                .activeEmployees(employeeRepository.countByStatusIgnoreCase("ACTIVE"))
                .totalCategories(assetCategoryRepository.count())
                .totalAssets(assetRepository.count())
                .availableAssets(assetRepository.countByStatusIgnoreCase("AVAILABLE"))
                .assignedAssets(assignedAssets)
                .maintenanceAssets(assetRepository.countByStatusIgnoreCase("MAINTENANCE"))
                .totalAllocations(allocationRepository.count())
                .activeAllocations(allocationRepository.countByStatusIgnoreCase("ASSIGNED"))
                .build();
    }
}
