package com.ams.assetmanagement.entity;

import jakarta.persistence.*;
import lombok.*;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.entity.Asset;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "allocations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Allocation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    @ManyToOne
    @JoinColumn(name = "asset_id")
    private Asset asset;

    private LocalDate assignedDate;

    private LocalDate returnDate;

    private String status;
}