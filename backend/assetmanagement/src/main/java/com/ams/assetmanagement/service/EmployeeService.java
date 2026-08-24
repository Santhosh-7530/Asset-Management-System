package com.ams.assetmanagement.service;

import com.ams.assetmanagement.dto.EmployeeRequestDto;
import com.ams.assetmanagement.dto.EmployeeResponseDto;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }
    

    public EmployeeResponseDto createEmployee(EmployeeRequestDto request) {

        Employee employee = Employee.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .department(request.getDepartment())
                .jobTitle(request.getJobTitle())
                .phoneNumber(request.getPhoneNumber())
                .status(request.getStatus())
                .build();

        Employee saved = employeeRepository.save(employee);

        return EmployeeResponseDto.builder()
                .id(saved.getId())
                .fullName(saved.getFullName())
                .email(saved.getEmail())
                .department(saved.getDepartment())
                .jobTitle(saved.getJobTitle())
                .phoneNumber(saved.getPhoneNumber())
                .status(saved.getStatus())
                .build();
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployee(UUID id) {
        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Employee not found"));
    }

    public EmployeeResponseDto updateEmployee(
        UUID id,
        EmployeeRequestDto request) {

    Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not found"));

    employee.setFullName(request.getFullName());
    employee.setEmail(request.getEmail());
    employee.setDepartment(request.getDepartment());
    employee.setJobTitle(request.getJobTitle());
    employee.setPhoneNumber(request.getPhoneNumber());
    employee.setStatus(request.getStatus());

    Employee updated = employeeRepository.save(employee);

    return EmployeeResponseDto.builder()
            .id(updated.getId())
            .fullName(updated.getFullName())
            .email(updated.getEmail())
            .department(updated.getDepartment())
            .jobTitle(updated.getJobTitle())
            .phoneNumber(updated.getPhoneNumber())
            .status(updated.getStatus())
            .build();
}

    public void deleteEmployee(UUID id) {
        employeeRepository.deleteById(id);
    }
}