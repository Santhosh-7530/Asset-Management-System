package com.ams.assetmanagement.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class AllocationRequestDto {

    @NotNull(message = "Employee is required")
    private UUID employeeId;

    @NotNull(message = "Asset is required")
    private UUID assetId;

    private LocalDate allocationDate;
}
