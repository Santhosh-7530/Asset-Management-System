# Design Document — Asset Management System

## Overview

The Asset Management System (AMS) is a three-tier web application that enables organizations to track physical and digital assets throughout their entire lifecycle — from procurement and assignment to return and retirement. The system supports two roles (Admin and Manager), provides a React SPA frontend, a Spring Boot 3 REST API backend, and a PostgreSQL 16 relational database.

### Key Design Goals

- Stateless JWT authentication so the backend scales horizontally without shared session state.
- Role-based access control (ADMIN / MANAGER) enforced at the Spring Security layer.
- Clean layered architecture (Controller → Service → Repository) with MapStruct DTO mapping so entities never leak into API responses.
- Full audit trail via an AOP aspect that intercepts all write operations and persists audit log entries transparently.
- Flyway-managed, versioned database migrations applied automatically on startup.
- Docker Compose topology for zero-friction local development and CI.


## Architecture

### High-Level System Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT TIER                                    │
│                                                                          │
│   ┌──────────────────────────────────────────────────────────────────┐  │
│   │              React 18 + Vite SPA (port 5173 dev)                 │  │
│   │                                                                  │  │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │  │
│   │  │Dashboard │  │Employees │  │  Assets  │  │  Allocations │   │  │
│   │  │  Module  │  │  Module  │  │  Module  │  │    Module    │   │  │
│   │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘   │  │
│   │                                                                  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  Material UI v5 + Recharts                               │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  React Query v5 + Axios (HTTP client / cache)            │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  React Router v6 + AuthContext (JWT in memory/storage)   │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS / REST / JSON
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 API TIER — Spring Boot 3 / Java 21 (port 8080)           │
│                                                                          │
│  Spring Security Filter Chain                                            │
│  ┌─────────────────────┐    ┌──────────────────────────────────────┐    │
│  │ JwtAuthenticationFilter│→│ RoleBasedAuthorizationFilter (RBAC) │    │
│  └─────────────────────┘    └──────────────────────────────────────┘    │
│                                                                          │
│  REST Controllers → Service Layer → Repository Layer                     │
│  MapStruct DTO mapping │ GlobalExceptionHandler │ AuditAspect            │
│  SpringDoc OpenAPI 3 (Swagger UI at /swagger-ui.html)                    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ JDBC / JPA (HikariCP pool)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     DATA TIER — PostgreSQL 16 (port 5432)                │
│                                                                          │
│   users │ employees │ asset_categories │ assets │ allocations            │
│   audit_logs                                                             │
│   Flyway migrations applied on startup (V1__init.sql, V2__seed.sql)      │
└─────────────────────────────────────────────────────────────────────────┘
```

### Request / Response Flow

```
Browser → [JwtAuthFilter] → 401 if no/invalid token
                          ↓ valid token
               [RoleAuthFilter] → 403 if role insufficient
                          ↓ authorized
           [Controller] → [Service] → [Repository] → PostgreSQL
                          ↓
               [MapStruct mapper] → Response DTO → JSON → Browser
```

The `AuditAspect` intercepts all `@PostMapping`, `@PatchMapping`, and `@DeleteMapping` methods in the service layer, persists an `AuditLog` entry, and returns transparently without affecting the primary response.


## Components and Interfaces

### Backend Package Structure

```
com.ams
├── AmsApplication.java                  // @SpringBootApplication entry point
│
├── config/
│   ├── SecurityConfig.java              // Spring Security filter chain, CORS
│   ├── JwtConfig.java                   // @ConfigurationProperties jwt.*
│   └── OpenApiConfig.java               // SpringDoc Swagger configuration
│
├── security/
│   ├── JwtTokenProvider.java            // generate / validate / parse JWT
│   ├── JwtAuthenticationFilter.java     // OncePerRequestFilter
│   └── CustomUserDetailsService.java    // loads UserDetails from UserRepository
│
├── controller/
│   ├── AuthController.java              // POST /api/v1/auth/login
│   ├── EmployeeController.java          // CRUD /api/v1/employees
│   ├── AssetCategoryController.java     // CRUD /api/v1/categories
│   ├── AssetController.java             // CRUD + status /api/v1/assets
│   ├── AllocationController.java        // POST /api/v1/allocations, PATCH return
│   ├── DashboardController.java         // GET /api/v1/dashboard/*
│   └── AuditLogController.java          // GET /api/v1/admin/audit-logs
│
├── service/
│   ├── AuthService.java / impl
│   ├── EmployeeService.java / impl
│   ├── AssetCategoryService.java / impl
│   ├── AssetService.java / impl
│   ├── AllocationService.java / impl
│   ├── DashboardService.java / impl
│   └── AuditLogService.java / impl
│
├── repository/
│   ├── UserRepository.java
│   ├── EmployeeRepository.java
│   ├── AssetCategoryRepository.java
│   ├── AssetRepository.java
│   ├── AllocationRepository.java
│   └── AuditLogRepository.java
│
├── entity/
│   ├── User.java
│   ├── Employee.java
│   ├── AssetCategory.java
│   ├── Asset.java
│   ├── Allocation.java
│   └── AuditLog.java
│
├── dto/
│   ├── request/
│   │   ├── LoginRequest.java
│   │   ├── CreateEmployeeRequest.java
│   │   ├── UpdateEmployeeRequest.java
│   │   ├── CreateAssetCategoryRequest.java
│   │   ├── UpdateAssetCategoryRequest.java
│   │   ├── CreateAssetRequest.java
│   │   ├── UpdateAssetRequest.java
│   │   ├── CreateAllocationRequest.java
│   │   └── ReturnAllocationRequest.java
│   └── response/
│       ├── LoginResponse.java
│       ├── EmployeeResponse.java
│       ├── AssetCategoryResponse.java
│       ├── AssetResponse.java
│       ├── AllocationResponse.java
│       ├── PagedResponse.java           // generic wrapper
│       ├── DashboardSummaryResponse.java
│       ├── AssetByCategoryResponse.java
│       ├── RecentlyAssignedResponse.java
│       ├── OverdueReturnResponse.java
│       └── AuditLogResponse.java
│
├── mapper/
│   ├── EmployeeMapper.java
│   ├── AssetCategoryMapper.java
│   ├── AssetMapper.java
│   ├── AllocationMapper.java
│   └── AuditLogMapper.java
│
├── exception/
│   ├── ResourceNotFoundException.java
│   ├── ConflictException.java
│   ├── BusinessRuleException.java       // HTTP 422 scenarios
│   └── GlobalExceptionHandler.java      // @RestControllerAdvice
│
└── aspect/
    └── AuditAspect.java                 // @Aspect, @AfterReturning on write ops
```

