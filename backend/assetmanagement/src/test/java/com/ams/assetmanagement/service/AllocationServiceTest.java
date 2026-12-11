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
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AllocationServiceTest {

    @Mock
    private AllocationRepository allocationRepository;

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private AssetRepository assetRepository;

    @InjectMocks
    private AllocationService allocationService;

    @Test
    void assignAsset_marksAssetAssignedAndCreatesAllocation() {
        UUID empId = UUID.randomUUID();
        UUID assetId = UUID.randomUUID();

        Employee employee = Employee.builder()
                .id(empId)
                .fullName("Santhosh")
                .status("ACTIVE")
                .build();

        Asset asset = Asset.builder()
                .id(assetId)
                .assetName("MacBook Pro")
                .status("AVAILABLE")
                .build();

        AllocationRequestDto req = new AllocationRequestDto();
        req.setEmployeeId(empId);
        req.setAssetId(assetId);

        when(employeeRepository.findById(empId)).thenReturn(Optional.of(employee));
        when(assetRepository.findById(assetId)).thenReturn(Optional.of(asset));
        when(allocationRepository.save(any(Allocation.class))).thenAnswer(inv -> {
            Allocation saved = inv.getArgument(0);
            saved.setId(UUID.randomUUID());
            return saved;
        });

        AllocationResponseDto res = allocationService.assignAsset(req);

        assertEquals("ASSIGNED", asset.getStatus());
        assertEquals("ASSIGNED", res.getStatus());
        assertEquals("Santhosh", res.getEmployeeName());
        assertEquals("MacBook Pro", res.getAssetName());
        verify(assetRepository).save(asset);
    }

    @Test
    void assignAsset_rejectsUnavailableAsset() {
        UUID empId = UUID.randomUUID();
        UUID assetId = UUID.randomUUID();

        Employee employee = Employee.builder().id(empId).status("ACTIVE").build();
        Asset asset = Asset.builder().id(assetId).status("ASSIGNED").build();

        AllocationRequestDto req = new AllocationRequestDto();
        req.setEmployeeId(empId);
        req.setAssetId(assetId);

        when(employeeRepository.findById(empId)).thenReturn(Optional.of(employee));
        when(assetRepository.findById(assetId)).thenReturn(Optional.of(asset));

        assertThrows(IllegalStateException.class, () -> allocationService.assignAsset(req));
        verify(allocationRepository, never()).save(any());
    }

    @Test
    void assignAsset_rejectsInactiveEmployee() {
        UUID empId = UUID.randomUUID();
        Employee employee = Employee.builder().id(empId).status("INACTIVE").build();

        AllocationRequestDto req = new AllocationRequestDto();
        req.setEmployeeId(empId);
        req.setAssetId(UUID.randomUUID());

        when(employeeRepository.findById(empId)).thenReturn(Optional.of(employee));

        assertThrows(IllegalStateException.class, () -> allocationService.assignAsset(req));
    }

    @Test
    void returnAsset_restoresAssetAvailability() {
        UUID allocId = UUID.randomUUID();
        Asset asset = Asset.builder().id(UUID.randomUUID()).status("ASSIGNED").build();
        Allocation allocation = Allocation.builder()
                .id(allocId)
                .asset(asset)
                .assignedDate(LocalDate.now().minusDays(2))
                .status("ASSIGNED")
                .build();

        when(allocationRepository.findById(allocId)).thenReturn(Optional.of(allocation));
        when(allocationRepository.save(any(Allocation.class))).thenAnswer(inv -> inv.getArgument(0));

        Allocation updated = allocationService.returnAsset(allocId);

        assertEquals("RETURNED", updated.getStatus());
        assertNotNull(updated.getReturnDate());
        assertEquals("AVAILABLE", asset.getStatus());
    }

    @Test
    void deleteAllocation_restoresAssetIfStillAssigned() {
        UUID allocId = UUID.randomUUID();
        Asset asset = Asset.builder().id(UUID.randomUUID()).status("ASSIGNED").build();
        Allocation allocation = Allocation.builder()
                .id(allocId)
                .asset(asset)
                .status("ASSIGNED")
                .build();

        when(allocationRepository.findById(allocId)).thenReturn(Optional.of(allocation));

        allocationService.deleteAllocation(allocId);

        assertEquals("AVAILABLE", asset.getStatus());
        verify(assetRepository).save(asset);
        verify(allocationRepository).delete(allocation);
    }

    @Test
    void returnAsset_throwsWhenMissing() {
        UUID missing = UUID.randomUUID();
        when(allocationRepository.findById(missing)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> allocationService.returnAsset(missing));
    }
}
