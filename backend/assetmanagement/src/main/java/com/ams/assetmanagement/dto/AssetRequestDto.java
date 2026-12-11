package com.ams.assetmanagement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class AssetRequestDto {

    @NotBlank(message = "Asset Tag is required")
    private String assetTag;

    @NotBlank(message = "Asset Name is required")
    private String assetName;

    @NotBlank(message = "Serial Number is required")
    private String serialNumber;

    private String status;
    private LocalDate purchaseDate;

    @NotNull(message = "Category is required")
    private UUID categoryId;
}
