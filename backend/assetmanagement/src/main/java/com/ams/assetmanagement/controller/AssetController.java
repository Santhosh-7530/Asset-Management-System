package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.AssetRequestDto;
import com.ams.assetmanagement.dto.AssetResponseDto;
import com.ams.assetmanagement.entity.Asset;
import com.ams.assetmanagement.service.AssetService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/assets")
public class AssetController {

    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    @PostMapping
    public AssetResponseDto createAsset(@Valid @RequestBody AssetRequestDto request) {
        return assetService.createAsset(request);
    }

    @GetMapping
    public List<Asset> getAllAssets() {
        return assetService.getAllAssets();
    }

    @PutMapping("/{id}")
    public AssetResponseDto updateAsset(
            @PathVariable UUID id,
            @Valid @RequestBody AssetRequestDto request) {
        return assetService.updateAsset(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteAsset(@PathVariable UUID id) {
        assetService.deleteAsset(id);
    }
}
