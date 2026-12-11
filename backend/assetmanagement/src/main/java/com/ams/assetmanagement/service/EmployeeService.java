package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.EmployeeRequestDto;
import com.ams.assetmanagement.dto.EmployeeResponseDto;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.exception.ResourceNotFoundException;
import com.ams.assetmanagement.repository.AllocationRepository;
import com.ams.assetmanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final AllocationRepository allocationRepository;

    public EmployeeService(
            EmployeeRepository employeeRepository,
            AllocationRepository allocationRepository) {
        this.employeeRepository = employeeRepository;
        this.allocationRepository = allocationRepository;
    }

    public EmployeeResponseDto createEmployee(EmployeeRequestDto request) {
        String email = request.getEmail().trim();
        if (employeeRepository.existsByEmailIgnoreCase(email)) {
            throw new IllegalStateException("An employee with email '" + email + "' already exists.");
        }

        Employee employee = Employee.builder()
                .fullName(request.getFullName().trim())
                .email(email)
                .department(request.getDepartment() != null ? request.getDepartment().trim() : null)
                .jobTitle(request.getJobTitle() != null ? request.getJobTitle().trim() : null)
                .phoneNumber(request.getPhoneNumber().trim())
                .status(normalizeStatus(request.getStatus()))
                .build();

        return toDto(employeeRepository.save(employee));
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployee(UUID id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
    }

    public EmployeeResponseDto updateEmployee(UUID id, EmployeeRequestDto request) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        String email = request.getEmail().trim();
        if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new IllegalStateException("An employee with email '" + email + "' already exists.");
        }

        employee.setFullName(request.getFullName().trim());
        employee.setEmail(email);
        employee.setDepartment(request.getDepartment() != null ? request.getDepartment().trim() : null);
        employee.setJobTitle(request.getJobTitle() != null ? request.getJobTitle().trim() : null);
        employee.setPhoneNumber(request.getPhoneNumber().trim());
        employee.setStatus(normalizeStatus(request.getStatus()));

        return toDto(employeeRepository.save(employee));
    }

    public void deleteEmployee(UUID id) {
        if (!employeeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Employee not found");
        }
        if (allocationRepository.existsByEmployeeId(id)) {
            throw new IllegalStateException("Cannot delete an employee with allocation history. Delete their allocations first.");
        }
        employeeRepository.deleteById(id);
    }

    private String normalizeStatus(String status) {
        return (status == null || status.isBlank()) ? "ACTIVE" : status.trim().toUpperCase();
    }

    private EmployeeResponseDto toDto(Employee employee) {
        return EmployeeResponseDto.builder()
                .id(employee.getId())
                .fullName(employee.getFullName())
                .email(employee.getEmail())
                .department(employee.getDepartment())
                .jobTitle(employee.getJobTitle())
                .phoneNumber(employee.getPhoneNumber())
                .status(employee.getStatus())
                .build();
    }
}
