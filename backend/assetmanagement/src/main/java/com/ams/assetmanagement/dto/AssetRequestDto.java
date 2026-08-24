package com.ams.assetmanagement.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class AssetRequestDto {

    private String assetTag;
    private String assetName;
    private String serialNumber;
    private String status;
    private LocalDate purchaseDate;
    private UUID categoryId;
}