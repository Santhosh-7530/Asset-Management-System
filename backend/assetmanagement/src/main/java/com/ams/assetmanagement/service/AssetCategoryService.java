package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AssetCategoryRequestDto;
import com.ams.assetmanagement.dto.AssetCategoryResponseDto;
import com.ams.assetmanagement.entity.AssetCategory;
import com.ams.assetmanagement.repository.AssetCategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AssetCategoryService {

    private final AssetCategoryRepository assetCategoryRepository;

    public AssetCategoryService(AssetCategoryRepository assetCategoryRepository) {
        this.assetCategoryRepository = assetCategoryRepository;
    }

    public AssetCategoryResponseDto createCategory(
            AssetCategoryRequestDto request) {

        AssetCategory category = AssetCategory.builder()
                .name(request.getName())
                .description(request.getDescription())
                .build();

        AssetCategory saved =
                assetCategoryRepository.save(category);

        return AssetCategoryResponseDto.builder()
                .id(saved.getId())
                .name(saved.getName())
                .description(saved.getDescription())
                .build();
    }

    public List<AssetCategory> getAllCategories() {
        return assetCategoryRepository.findAll();
    }

    public void deleteCategory(UUID id) {
    assetCategoryRepository.deleteById(id);
}
}