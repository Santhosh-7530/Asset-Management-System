package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponseDto {

    private long totalEmployees;
    private long totalCategories;
    private long totalAssets;
    private long totalAllocations;
}