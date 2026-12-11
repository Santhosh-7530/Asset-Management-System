package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.AssetCategoryRequestDto;
import com.ams.assetmanagement.dto.AssetCategoryResponseDto;
import com.ams.assetmanagement.entity.AssetCategory;
import com.ams.assetmanagement.service.AssetCategoryService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/categories")
public class AssetCategoryController {

    private final AssetCategoryService assetCategoryService;

    public AssetCategoryController(AssetCategoryService assetCategoryService) {
        this.assetCategoryService = assetCategoryService;
    }

    @PostMapping
    public AssetCategoryResponseDto createCategory(@Valid @RequestBody AssetCategoryRequestDto request) {
        return assetCategoryService.createCategory(request);
    }

    @GetMapping
    public List<AssetCategory> getAllCategories() {
        return assetCategoryService.getAllCategories();
    }

    @PutMapping("/{id}")
    public AssetCategoryResponseDto updateCategory(
            @PathVariable UUID id,
            @Valid @RequestBody AssetCategoryRequestDto request) {
        return assetCategoryService.updateCategory(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable UUID id) {
        assetCategoryService.deleteCategory(id);
    }
}
