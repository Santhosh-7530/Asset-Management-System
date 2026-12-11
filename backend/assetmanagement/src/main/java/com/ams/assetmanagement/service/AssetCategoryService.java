package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AssetCategoryRequestDto;
import com.ams.assetmanagement.dto.AssetCategoryResponseDto;
import com.ams.assetmanagement.entity.AssetCategory;
import com.ams.assetmanagement.exception.ResourceNotFoundException;
import com.ams.assetmanagement.repository.AssetCategoryRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AssetCategoryService {

    private final AssetCategoryRepository assetCategoryRepository;
    private final AssetRepository assetRepository;

    public AssetCategoryService(
            AssetCategoryRepository assetCategoryRepository,
            AssetRepository assetRepository) {
        this.assetCategoryRepository = assetCategoryRepository;
        this.assetRepository = assetRepository;
    }

    public AssetCategoryResponseDto createCategory(AssetCategoryRequestDto request) {
        String trimmedName = request.getName().trim();
        if (assetCategoryRepository.existsByNameIgnoreCase(trimmedName)) {
            throw new IllegalStateException("Category '" + trimmedName + "' already exists.");
        }

        AssetCategory category = AssetCategory.builder()
                .name(trimmedName)
                .description(request.getDescription() != null ? request.getDescription().trim() : null)
                .build();

        return toDto(assetCategoryRepository.save(category));
    }

    public List<AssetCategory> getAllCategories() {
        return assetCategoryRepository.findAll();
    }

    public AssetCategoryResponseDto updateCategory(UUID id, AssetCategoryRequestDto request) {
        AssetCategory category = assetCategoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        String trimmedName = request.getName().trim();
        if (assetCategoryRepository.existsByNameIgnoreCaseAndIdNot(trimmedName, id)) {
            throw new IllegalStateException("Category '" + trimmedName + "' already exists.");
        }

        category.setName(trimmedName);
        category.setDescription(request.getDescription() != null ? request.getDescription().trim() : null);

        return toDto(assetCategoryRepository.save(category));
    }

    public void deleteCategory(UUID id) {
        if (!assetCategoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found");
        }
        if (assetRepository.existsByCategoryId(id)) {
            throw new IllegalStateException("Category is assigned to existing assets. Reassign or delete those assets first.");
        }
        assetCategoryRepository.deleteById(id);
    }

    private AssetCategoryResponseDto toDto(AssetCategory category) {
        return AssetCategoryResponseDto.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .build();
    }
}
