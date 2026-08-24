package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class AssetResponseDto {

    private UUID id;
    private String assetTag;
    private String assetName;
    private String serialNumber;
    private String status;
    private LocalDate purchaseDate;
    private String categoryName;
}