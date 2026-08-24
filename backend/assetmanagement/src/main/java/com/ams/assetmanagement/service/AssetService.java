package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.AssetRequestDto;
import com.ams.assetmanagement.dto.AssetResponseDto;
import com.ams.assetmanagement.entity.Asset;
import com.ams.assetmanagement.entity.AssetCategory;
import com.ams.assetmanagement.repository.AssetCategoryRepository;
import com.ams.assetmanagement.repository.AssetRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AssetService {

    private final AssetRepository assetRepository;
    private final AssetCategoryRepository assetCategoryRepository;

    public AssetService(
            AssetRepository assetRepository,
            AssetCategoryRepository assetCategoryRepository) {

        this.assetRepository = assetRepository;
        this.assetCategoryRepository = assetCategoryRepository;
    }

    public AssetResponseDto createAsset(AssetRequestDto request) {

        AssetCategory category =
                assetCategoryRepository.findById(request.getCategoryId())
                        .orElseThrow(() ->
                                new RuntimeException("Category not found"));

        Asset asset = Asset.builder()
                .assetTag(request.getAssetTag())
                .assetName(request.getAssetName())
                .serialNumber(request.getSerialNumber())
                .status(request.getStatus())
                .purchaseDate(request.getPurchaseDate())
                .category(category)
                .build();

        Asset saved = assetRepository.save(asset);

        return AssetResponseDto.builder()
                .id(saved.getId())
                .assetTag(saved.getAssetTag())
                .assetName(saved.getAssetName())
                .serialNumber(saved.getSerialNumber())
                .status(saved.getStatus())
                .purchaseDate(saved.getPurchaseDate())
                .categoryName(saved.getCategory().getName())
                .build();
    }

    public List<Asset> getAllAssets() {
        return assetRepository.findAll();
    }

    public AssetResponseDto updateAsset(
            UUID id,
            AssetRequestDto request) {

        Asset asset = assetRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Asset not found"));

        AssetCategory category =
                assetCategoryRepository.findById(request.getCategoryId())
                        .orElseThrow(() ->
                                new RuntimeException("Category not found"));

        asset.setAssetTag(request.getAssetTag());
        asset.setAssetName(request.getAssetName());
        asset.setSerialNumber(request.getSerialNumber());
        asset.setStatus(request.getStatus());
        asset.setPurchaseDate(request.getPurchaseDate());
        asset.setCategory(category);

        Asset updated = assetRepository.save(asset);

        return AssetResponseDto.builder()
                .id(updated.getId())
                .assetTag(updated.getAssetTag())
                .assetName(updated.getAssetName())
                .serialNumber(updated.getSerialNumber())
                .status(updated.getStatus())
                .purchaseDate(updated.getPurchaseDate())
                .categoryName(updated.getCategory().getName())
                .build();
    }

    public void deleteAsset(UUID id) {
        assetRepository.deleteById(id);
    }
}