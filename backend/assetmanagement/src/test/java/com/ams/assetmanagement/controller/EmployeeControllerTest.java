package com.ams.assetmanagement.controller;

import com.ams.assetmanagement.dto.EmployeeRequestDto;
import com.ams.assetmanagement.dto.EmployeeResponseDto;
import com.ams.assetmanagement.exception.GlobalExceptionHandler;
import com.ams.assetmanagement.exception.ResourceNotFoundException;
import com.ams.assetmanagement.service.EmployeeService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EmployeeController.class)
@Import(GlobalExceptionHandler.class)
class EmployeeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private EmployeeService employeeService;

    @Test
    void createEmployee_returnsBadRequestOnInvalidPhone() throws Exception {
        EmployeeRequestDto request = new EmployeeRequestDto();
        request.setFullName("Alex Mercer");
        request.setEmail("alex@example.com");
        request.setPhoneNumber("123");

        mockMvc.perform(post("/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.phoneNumber").exists());
    }

    @Test
    void createEmployee_returnsCreatedEmployee() throws Exception {
        EmployeeRequestDto request = new EmployeeRequestDto();
        request.setFullName("Alex Mercer");
        request.setEmail("alex@example.com");
        request.setDepartment("Engineering");
        request.setJobTitle("Developer");
        request.setPhoneNumber("9876543210");
        request.setStatus("ACTIVE");

        EmployeeResponseDto response = EmployeeResponseDto.builder()
                .id(UUID.randomUUID())
                .fullName("Alex Mercer")
                .email("alex@example.com")
                .status("ACTIVE")
                .build();

        when(employeeService.createEmployee(any(EmployeeRequestDto.class))).thenReturn(response);

        mockMvc.perform(post("/employees")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value("Alex Mercer"));
    }

    @Test
    void getEmployee_returns404WhenNotFound() throws Exception {
        UUID id = UUID.randomUUID();
        when(employeeService.getEmployee(id)).thenThrow(new ResourceNotFoundException("Employee not found"));

        mockMvc.perform(get("/employees/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Employee not found"));
    }
}
