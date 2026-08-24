package com.ams.assetmanagement.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "assets")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Asset {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String assetTag;

    @Column(nullable = false)
    private String assetName;

    @Column(nullable = false, unique = true)
    private String serialNumber;

    private String status;

    private LocalDate purchaseDate;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private AssetCategory category;
}