package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AllocationRequestDto;
import com.ams.assetmanagement.dto.AllocationResponseDto;
import com.ams.assetmanagement.entity.Allocation;
import com.ams.assetmanagement.entity.Asset;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.exception.ResourceNotFoundException;
import com.ams.assetmanagement.repository.AllocationRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import com.ams.assetmanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class AllocationService {

    private final AllocationRepository allocationRepository;
    private final EmployeeRepository employeeRepository;
    private final AssetRepository assetRepository;

    public AllocationService(
            AllocationRepository allocationRepository,
            EmployeeRepository employeeRepository,
            AssetRepository assetRepository) {

        this.allocationRepository = allocationRepository;
        this.employeeRepository = employeeRepository;
        this.assetRepository = assetRepository;
    }

    @Transactional
    public AllocationResponseDto assignAsset(AllocationRequestDto request) {
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        if (!"ACTIVE".equalsIgnoreCase(employee.getStatus())) {
            throw new IllegalStateException("Cannot assign asset to an inactive employee.");
        }

        Asset asset = assetRepository.findById(request.getAssetId())
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found"));

        if (!"AVAILABLE".equalsIgnoreCase(asset.getStatus())) {
            throw new IllegalStateException("Asset is currently " + asset.getStatus() + " and cannot be assigned.");
        }

        asset.setStatus("ASSIGNED");
        assetRepository.save(asset);

        LocalDate assignedDate = request.getAllocationDate() != null
                ? request.getAllocationDate()
                : LocalDate.now();

        Allocation allocation = Allocation.builder()
                .employee(employee)
                .asset(asset)
                .assignedDate(assignedDate)
                .status("ASSIGNED")
                .build();

        Allocation saved = allocationRepository.save(allocation);

        return AllocationResponseDto.builder()
                .id(saved.getId())
                .employeeName(employee.getFullName())
                .assetName(asset.getAssetName())
                .assignedDate(saved.getAssignedDate())
                .status(saved.getStatus())
                .build();
    }

    public List<Allocation> getAllAllocations() {
        return allocationRepository.findAllByOrderByAssignedDateDesc();
    }

    @Transactional
    public Allocation returnAsset(UUID allocationId) {
        Allocation allocation = allocationRepository.findById(allocationId)
                .orElseThrow(() -> new ResourceNotFoundException("Allocation not found"));

        if ("RETURNED".equalsIgnoreCase(allocation.getStatus())) {
            throw new IllegalStateException("Asset has already been returned for this allocation.");
        }

        allocation.setReturnDate(LocalDate.now());
        allocation.setStatus("RETURNED");

        Asset asset = allocation.getAsset();
        if (asset != null) {
            asset.setStatus("AVAILABLE");
            assetRepository.save(asset);
        }

        return allocationRepository.save(allocation);
    }

    @Transactional
    public void deleteAllocation(UUID id) {
        Allocation allocation = allocationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Allocation not found"));

        // Restore asset availability when removing an unreturned allocation.
        if (!"RETURNED".equalsIgnoreCase(allocation.getStatus()) && allocation.getAsset() != null) {
            Asset asset = allocation.getAsset();
            asset.setStatus("AVAILABLE");
            assetRepository.save(asset);
        }

        allocationRepository.delete(allocation);
    }
}
