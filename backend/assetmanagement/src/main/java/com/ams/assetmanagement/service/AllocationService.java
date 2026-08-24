package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AllocationRequestDto;
import com.ams.assetmanagement.dto.AllocationResponseDto;
import com.ams.assetmanagement.entity.Allocation;
import com.ams.assetmanagement.entity.Asset;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.repository.AllocationRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import com.ams.assetmanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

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

    public AllocationResponseDto assignAsset(
            AllocationRequestDto request) {

        System.out.println("========== DEBUG ==========");
        System.out.println("Employee ID = " + request.getEmployeeId());
        System.out.println("Asset ID = " + request.getAssetId());

        System.out.println("----- All Employees -----");
        employeeRepository.findAll()
                .forEach(e ->
                        System.out.println(
                                e.getId() + " | " + e.getFullName()));

        System.out.println("----- All Assets -----");
        assetRepository.findAll()
                .forEach(a ->
                        System.out.println(
                                a.getId() + " | " + a.getAssetName()));

        System.out.println("===========================");

        Employee employee = employeeRepository.findById(
                        request.getEmployeeId())
                .orElseThrow(() ->
                        new RuntimeException("Employee not found"));

        Asset asset = assetRepository.findById(
                        request.getAssetId())
                .orElseThrow(() ->
                        new RuntimeException("Asset not found"));

        if ("ASSIGNED".equals(asset.getStatus())) {
            throw new RuntimeException("Asset is already assigned");
        }

        asset.setStatus("ASSIGNED");
        assetRepository.save(asset);

        Allocation allocation = Allocation.builder()
                .employee(employee)
                .asset(asset)
                .assignedDate(LocalDate.now())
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
        return allocationRepository.findAll();
    }

    public Allocation returnAsset(UUID allocationId) {

        Allocation allocation = allocationRepository.findById(allocationId)
                .orElseThrow(() ->
                        new RuntimeException("Allocation not found"));

        allocation.setReturnDate(LocalDate.now());
        allocation.setStatus("RETURNED");

        Asset asset = allocation.getAsset();
        asset.setStatus("AVAILABLE");
        assetRepository.save(asset);

        return allocationRepository.save(allocation);
    }

    public void deleteAllocation(UUID id) {
        allocationRepository.deleteById(id);
    }
}