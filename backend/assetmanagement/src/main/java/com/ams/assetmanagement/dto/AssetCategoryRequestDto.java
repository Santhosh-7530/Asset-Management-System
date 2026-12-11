package com.ams.assetmanagement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AssetCategoryRequestDto {

    @NotBlank(message = "Category Name is required")
    @Size(min = 2, max = 100, message = "Category Name must be between 2 and 100 characters")
    private String name;

    private String description;
}
