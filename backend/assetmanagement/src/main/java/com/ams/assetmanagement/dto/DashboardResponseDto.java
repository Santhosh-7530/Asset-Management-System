package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponseDto {

    private long totalEmployees;
    private long activeEmployees;
    private long totalCategories;
    private long totalAssets;
    private long availableAssets;
    private long assignedAssets;
    private long maintenanceAssets;
    private long totalAllocations;
    private long activeAllocations;
}
