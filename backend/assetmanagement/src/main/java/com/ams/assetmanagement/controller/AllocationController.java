package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.AllocationRequestDto;
import com.ams.assetmanagement.dto.AllocationResponseDto;
import com.ams.assetmanagement.service.AllocationService;
import org.springframework.web.bind.annotation.*;
import com.ams.assetmanagement.entity.Allocation;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/allocations")
public class AllocationController {

    private final AllocationService allocationService;

    public AllocationController(
            AllocationService allocationService) {
        this.allocationService = allocationService;
    }

    @GetMapping
    public List<Allocation> getAllAllocations() {
        return allocationService.getAllAllocations();
    }
    @PatchMapping("/{id}/return")
    public Allocation returnAsset(@PathVariable UUID id) {
        return allocationService.returnAsset(id);
    }

    @PostMapping
    public AllocationResponseDto assignAsset(
            @RequestBody AllocationRequestDto request) {

        return allocationService.assignAsset(request);
    }

    @DeleteMapping("/{id}")
    public void deleteAllocation(@PathVariable UUID id) {
    allocationService.deleteAllocation(id);
}
}