package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.AllocationRequestDto;
import com.ams.assetmanagement.dto.AllocationResponseDto;
import com.ams.assetmanagement.entity.Allocation;
import com.ams.assetmanagement.service.AllocationService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/allocations")
public class AllocationController {

    private final AllocationService allocationService;

    public AllocationController(AllocationService allocationService) {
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
    public AllocationResponseDto assignAsset(@Valid @RequestBody AllocationRequestDto request) {
        return allocationService.assignAsset(request);
    }

    @DeleteMapping("/{id}")
    public void deleteAllocation(@PathVariable UUID id) {
        allocationService.deleteAllocation(id);
    }
}
