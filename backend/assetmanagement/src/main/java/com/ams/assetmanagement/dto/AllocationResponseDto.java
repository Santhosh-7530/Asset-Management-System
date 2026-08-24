package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class AllocationResponseDto {

    private UUID id;
    private String employeeName;
    private String assetName;
    private LocalDate assignedDate;
    private String status;
}