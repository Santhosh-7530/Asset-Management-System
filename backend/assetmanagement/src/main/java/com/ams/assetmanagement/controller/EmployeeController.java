package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.EmployeeRequestDto;
import com.ams.assetmanagement.dto.EmployeeResponseDto;
import com.ams.assetmanagement.entity.Employee;
import com.ams.assetmanagement.service.EmployeeService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @PostMapping
    public EmployeeResponseDto createEmployee(
        @Valid @RequestBody EmployeeRequestDto request) {

        return employeeService.createEmployee(request);
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employee getEmployee(@PathVariable UUID id) {
        return employeeService.getEmployee(id);
    }

   @PutMapping("/{id}")
    public EmployeeResponseDto updateEmployee(
        @PathVariable UUID id,
        @Valid @RequestBody EmployeeRequestDto request) {

        return employeeService.updateEmployee(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable UUID id) {
        employeeService.deleteEmployee(id);
    }
}