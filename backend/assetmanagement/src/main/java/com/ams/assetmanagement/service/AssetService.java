package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AssetRequestDto;
import com.ams.assetmanagement.dto.AssetResponseDto;
import com.ams.assetmanagement.entity.Asset;
import com.ams.assetmanagement.entity.AssetCategory;
import com.ams.assetmanagement.exception.ResourceNotFoundException;
import com.ams.assetmanagement.repository.AllocationRepository;
import com.ams.assetmanagement.repository.AssetCategoryRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AssetService {

    private final AssetRepository assetRepository;
    private final AssetCategoryRepository assetCategoryRepository;
    private final AllocationRepository allocationRepository;

    public AssetService(
            AssetRepository assetRepository,
            AssetCategoryRepository assetCategoryRepository,
            AllocationRepository allocationRepository) {

        this.assetRepository = assetRepository;
        this.assetCategoryRepository = assetCategoryRepository;
        this.allocationRepository = allocationRepository;
    }

    public AssetResponseDto createAsset(AssetRequestDto request) {
        String assetTag = request.getAssetTag().trim();
        String serialNumber = request.getSerialNumber().trim();

        if (assetRepository.existsByAssetTagIgnoreCase(assetTag)) {
            throw new IllegalStateException("Asset Tag '" + assetTag + "' already exists.");
        }
        if (assetRepository.existsBySerialNumberIgnoreCase(serialNumber)) {
            throw new IllegalStateException("Serial Number '" + serialNumber + "' already exists.");
        }

        AssetCategory category = assetCategoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Asset asset = Asset.builder()
                .assetTag(assetTag)
                .assetName(request.getAssetName().trim())
                .serialNumber(serialNumber)
                .status(normalizeStatus(request.getStatus()))
                .purchaseDate(request.getPurchaseDate())
                .category(category)
                .build();

        return toDto(assetRepository.save(asset));
    }

    public List<Asset> getAllAssets() {
        return assetRepository.findAll();
    }

    public AssetResponseDto updateAsset(UUID id, AssetRequestDto request) {
        Asset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found"));

        String assetTag = request.getAssetTag().trim();
        String serialNumber = request.getSerialNumber().trim();

        if (assetRepository.existsByAssetTagIgnoreCaseAndIdNot(assetTag, id)) {
            throw new IllegalStateException("Asset Tag '" + assetTag + "' already exists.");
        }
        if (assetRepository.existsBySerialNumberIgnoreCaseAndIdNot(serialNumber, id)) {
            throw new IllegalStateException("Serial Number '" + serialNumber + "' already exists.");
        }

        AssetCategory category = assetCategoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        asset.setAssetTag(assetTag);
        asset.setAssetName(request.getAssetName().trim());
        asset.setSerialNumber(serialNumber);
        asset.setStatus(normalizeStatus(request.getStatus()));
        asset.setPurchaseDate(request.getPurchaseDate());
        asset.setCategory(category);

        return toDto(assetRepository.save(asset));
    }

    public void deleteAsset(UUID id) {
        if (!assetRepository.existsById(id)) {
            throw new ResourceNotFoundException("Asset not found");
        }
        if (allocationRepository.existsByAssetId(id)) {
            throw new IllegalStateException("Cannot delete an asset with allocation history. Delete its allocations first.");
        }
        assetRepository.deleteById(id);
    }

    private String normalizeStatus(String status) {
        if (status == null || status.isBlank()) {
            return "AVAILABLE";
        }
        String normalized = status.trim().toUpperCase();
        return "ALLOCATED".equals(normalized) ? "ASSIGNED" : normalized;
    }

    private AssetResponseDto toDto(Asset asset) {
        return AssetResponseDto.builder()
                .id(asset.getId())
                .assetTag(asset.getAssetTag())
                .assetName(asset.getAssetName())
                .serialNumber(asset.getSerialNumber())
                .status(asset.getStatus())
                .purchaseDate(asset.getPurchaseDate())
                .categoryName(asset.getCategory().getName())
                .build();
    }
}
