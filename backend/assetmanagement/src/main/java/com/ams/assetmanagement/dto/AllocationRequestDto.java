package com.ams.assetmanagement.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class AllocationRequestDto {

    private UUID employeeId;
    private UUID assetId;
    private LocalDate allocationDate;
}