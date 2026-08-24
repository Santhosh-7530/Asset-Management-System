package com.ams.assetmanagement.dto;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class EmployeeResponseDto {

    private UUID id;
    private String fullName;
    private String email;
    private String department;
    private String jobTitle;
    private String phoneNumber;
    private String status;
}