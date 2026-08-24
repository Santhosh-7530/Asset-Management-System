package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class AssetCategoryResponseDto {

    private UUID id;
    private String name;
    private String description;
}