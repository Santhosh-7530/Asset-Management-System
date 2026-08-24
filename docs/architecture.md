# Architecture Diagram — Asset Management System

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT TIER                                     │
│                                                                          │
│   ┌──────────────────────────────────────────────────────────────────┐  │
│   │                     React (Vite) SPA                             │  │
│   │                                                                  │  │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │  │
│   │  │Dashboard │  │Employees │  │  Assets  │  │  Allocations │   │  │
│   │  │  Module  │  │  Module  │  │  Module  │  │    Module    │   │  │
│   │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘   │  │
│   │                                                                  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  Material UI Component Library  +  Recharts              │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   │                                                                  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  React Query (data fetching) + Axios (HTTP client)       │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   │                                                                  │  │
│   │  ┌──────────────────────────────────────────────────────────┐  │  │
│   │  │  React Router v6 + Auth Context (JWT storage)            │  │  │
│   │  └──────────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS / REST / JSON
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          API GATEWAY TIER                                │
│                                                                          │
│   ┌──────────────────────────────────────────────────────────────────┐  │
│   │  Spring Security Filter Chain                                    │  │
│   │  ┌────────────────────┐    ┌───────────────────────────────────┐ │  │
│   │  │ JWT Authentication │    │ Role-Based Authorization Filter   │ │  │
│   │  │ Filter             │───▶│ (ADMIN / MANAGER)                 │ │  │
│   │  └────────────────────┘    └───────────────────────────────────┘ │  │
│   └──────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│   ┌──────────────────────────────────────────────────────────────────┐  │
│   │  Swagger / SpringDoc OpenAPI 3.0  (/swagger-ui.html)             │  │
│   └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        APPLICATION TIER (Spring Boot 3 / Java 21)       │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │  REST Controllers (@RestController)                             │    │
│  │  AuthController │ EmployeeController │ AssetController         │    │
│  │  AllocationController │ DashboardController │ AuditController  │    │
│  └──────────────────────────────┬──────────────────────────────────┘    │
│                                 │                                        │
│  ┌──────────────────────────────▼──────────────────────────────────┐    │
│  │  Service Layer (@Service)                                       │    │
│  │  AuthService │ EmployeeService │ AssetService                  │    │
│  │  AllocationService │ DashboardService │ AuditService           │    │
│  └──────────────────────────────┬──────────────────────────────────┘    │
│                                 │                                        │
│  ┌──────────────────────────────▼──────────────────────────────────┐    │
│  │  Repository Layer (Spring Data JPA)                             │    │
│  │  UserRepository │ EmployeeRepository │ AssetRepository         │    │
│  │  AssetCategoryRepository │ AllocationRepository                │    │
│  │  AuditLogRepository                                             │    │
│  └──────────────────────────────┬──────────────────────────────────┘    │
│                                 │                                        │
│  ┌──────────────────────────────▼──────────────────────────────────┐    │
│  │  DTO / Mapper Layer (MapStruct)                                 │    │
│  │  Request DTOs ↔ Entity ↔ Response DTOs                         │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │  Cross-Cutting Concerns                                         │    │
│  │  GlobalExceptionHandler │ AuditAspect (@Aspect)                │    │
│  │  Flyway Migrations │ Bean Validation (Jakarta)                 │    │
│  └─────────────────────────────────────────────────────────────────┘    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ JDBC / JPA
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          DATA TIER                                       │
│                                                                          │
│   ┌──────────────────────────────────────────────────────────────────┐  │
│   │                     PostgreSQL 16                                │  │
│   │                                                                  │  │
│   │  users │ employees │ asset_categories │ assets                  │  │
│   │  allocations │ audit_logs                                       │  │
│   │                                                                  │  │
│   │  Managed by Flyway migrations (V1__init.sql, V2__seed.sql ...)  │  │
│   └──────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

## Component Responsibilities

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend SPA | React 18 + Vite | UI rendering, client-side routing, JWT management |
| UI Components | Material UI v5 | Consistent design system |
| Charts | Recharts | Dashboard visualizations |
| HTTP Client | Axios + React Query | REST calls, caching, loading states |
| API Security | Spring Security 6 | JWT filter, RBAC |
| API Docs | SpringDoc OpenAPI 3 | Auto-generated Swagger UI |
| Controllers | Spring MVC | Route handling, request/response mapping |
| Services | Spring Beans | Business logic, transaction management |
| Repositories | Spring Data JPA | Database queries via Hibernate ORM |
| Mapper | MapStruct | Entity ↔ DTO conversion |
| Migrations | Flyway | Versioned schema management |
| Database | PostgreSQL 16 | Relational persistence |

## Security Flow

```
Client Request
     │
     ▼
[JWT Authentication Filter]
     │
     ├── No token / Invalid token ──▶ HTTP 401
     │
     ▼
[Role Authorization Check]
     │
     ├── Insufficient role ──────────▶ HTTP 403
     │
     ▼
[Controller → Service → Repository]
     │
     ▼
[Response DTO returned to client]
```

## Docker Compose Topology

```
docker-compose.yml
├── postgres (image: postgres:16)
│     ports: 5432:5432
│     volumes: postgres_data:/var/lib/postgresql/data
│
└── ams-backend (build: ./backend)
      ports: 8080:8080
      depends_on: postgres
      environment:
        SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/ams_db
```
