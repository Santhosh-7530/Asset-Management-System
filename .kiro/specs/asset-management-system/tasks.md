# Implementation Plan: Asset Management System

## Overview

Full-stack implementation plan for the Asset Management System covering Spring Boot 3 backend, PostgreSQL database, and React + Material UI frontend. Tasks are grouped into 20 phases executed sequentially. Each phase builds on the previous, starting with project bootstrap through to final deployment validation.

## Tasks

### Phase 1: Project Bootstrap & Infrastructure

- [ ] 1.1 Initialize Spring Boot 3 project using Spring Initializr with Java 21, Maven, and dependencies: Spring Web, Spring Security, Spring Data JPA, PostgreSQL Driver, Flyway, Lombok, Validation, SpringDoc OpenAPI
- [ ] 1.2 Create `pom.xml` with exact pinned dependency versions for all libraries
- [ ] 1.3 Configure `application.yml` with datasource, JPA, Flyway, JWT secret, and SpringDoc settings
- [ ] 1.4 Create `docker-compose.yml` at project root with `postgres` and `ams-backend` services
- [ ] 1.5 Initialize React + Vite frontend project in `/frontend` with TypeScript template
- [ ] 1.6 Install and pin exact versions of frontend dependencies: Material UI v5, React Router v6, React Query, Axios, Recharts, React Hook Form, Zod, Day.js
- [ ] 1.7 Configure Vite proxy to forward `/api` requests to `http://localhost:8080`
- [ ] 1.8 Set up ESLint + Prettier configuration for frontend project

### Phase 2: Database Schema

- [ ] 2.1 Write Flyway migration `V1__create_tables.sql` creating tables: `users`, `employees`, `asset_categories`, `assets`, `allocations`, `audit_logs` with all columns, constraints, and check constraints
- [ ] 2.2 Write Flyway migration `V2__create_indexes.sql` adding all performance indexes
- [ ] 2.3 Write Flyway migration `V3__seed_data.sql` inserting default admin user and sample asset categories
- [ ] 2.4 Verify migrations apply cleanly on a fresh PostgreSQL 16 container

### Phase 3: Backend — Security & Authentication

- [ ] 3.1 Create `User` JPA entity and `UserRepository`
- [ ] 3.2 Implement `JwtUtil` service for token generation and validation using HMAC-SHA256
- [ ] 3.3 Implement `JwtAuthenticationFilter` extending `OncePerRequestFilter`
- [ ] 3.4 Implement `CustomUserDetailsService` loading users by username from the database
- [ ] 3.5 Configure `SecurityFilterChain` bean with stateless session, CORS, public `/auth/**` and `/swagger-ui/**` paths, and JWT filter
- [ ] 3.6 Implement `AuthController` with `POST /api/v1/auth/login` returning JWT response DTO
- [ ] 3.7 Write integration tests for login success and failure cases

### Phase 4: Backend — Employee Module

- [ ] 4.1 Create `Employee` JPA entity with all fields and `EmployeeStatus` enum
- [ ] 4.2 Create `EmployeeRepository` extending `JpaRepository` with custom query methods for search and filtering
- [ ] 4.3 Create `EmployeeRequestDto`, `EmployeeResponseDto`, `EmployeeUpdateDto` records
- [ ] 4.4 Implement `EmployeeService` with: createEmployee, getEmployeeById, listEmployees (paginated/filtered), updateEmployee, deactivateEmployee, deleteEmployee
- [ ] 4.5 Implement `EmployeeController` mapping all service methods to REST endpoints under `/api/v1/employees`
- [ ] 4.6 Add `@PreAuthorize` role guards on admin-only endpoints
- [ ] 4.7 Write unit tests for `EmployeeService` covering all business rules
- [ ] 4.8 Write integration tests for `EmployeeController` using MockMvc

### Phase 5: Backend — Asset Category Module

- [ ] 5.1 Create `AssetCategory` JPA entity and `AssetCategoryRepository`
- [ ] 5.2 Create category DTOs (request/response)
- [ ] 5.3 Implement `AssetCategoryService` with CRUD operations and duplicate-name check
- [ ] 5.4 Implement `AssetCategoryController` under `/api/v1/categories`
- [ ] 5.5 Write unit and integration tests for category module

### Phase 6: Backend — Asset Module

- [ ] 6.1 Create `Asset` JPA entity with `AssetStatus` enum and `@ManyToOne` to `AssetCategory`
- [ ] 6.2 Create `AssetRepository` with custom JPQL queries for filtering and search
- [ ] 6.3 Create `AssetRequestDto`, `AssetResponseDto`, `AssetUpdateDto` records
- [ ] 6.4 Implement `AssetService` with: createAsset, getAssetById, listAssets (paginated/filtered/searchable), updateAsset, retireAsset, setMaintenance, setAvailable
- [ ] 6.5 Implement `AssetController` mapping all service methods under `/api/v1/assets`
- [ ] 6.6 Write unit tests for `AssetService` covering all status-transition business rules
- [ ] 6.7 Write integration tests for `AssetController`

### Phase 7: Backend — Allocation Module

- [ ] 7.1 Create `Allocation` JPA entity with `AllocationStatus` enum, `@ManyToOne` to `Asset`, `Employee`, and `User` (x2)
- [ ] 7.2 Create `AllocationRepository` with custom queries for history by asset, by employee, and by date range
- [ ] 7.3 Create `AllocationRequestDto`, `ReturnRequestDto`, `AllocationResponseDto` records
- [ ] 7.4 Implement `AllocationService` with: createAllocation (validates asset AVAILABLE + employee ACTIVE + no duplicate), returnAsset (validates not already closed + return date order), listAllocations (paginated/filtered)
- [ ] 7.5 Implement `AllocationController` under `/api/v1/allocations`
- [ ] 7.6 Write unit tests for `AllocationService` covering all business rule validations
- [ ] 7.7 Write integration tests for assign and return flows

### Phase 8: Backend — Dashboard Module

- [ ] 8.1 Create dashboard aggregation queries (native SQL or JPQL) for KPI counts grouped by status and category
- [ ] 8.2 Implement `DashboardService` with methods: getSummary, getAssetsByCategory, getRecentlyAssigned, getOverdueReturns
- [ ] 8.3 Implement `DashboardController` under `/api/v1/dashboard` with Manager-scope department filtering
- [ ] 8.4 Write unit tests for dashboard aggregation logic

### Phase 9: Backend — Audit Logging

- [ ] 9.1 Create `AuditLog` JPA entity with `details` as JSONB column (`@JdbcTypeCode(SqlTypes.JSON)`)
- [ ] 9.2 Create `AuditLogRepository` with filter queries
- [ ] 9.3 Implement `AuditService` writing log entries
- [ ] 9.4 Create `@Aspect` `AuditAspect` intercepting service write methods and delegating to `AuditService`
- [ ] 9.5 Implement `AuditLogController` under `/api/v1/admin/audit-logs` (ADMIN role only)
- [ ] 9.6 Write integration tests verifying audit entries are created for asset and allocation write operations

### Phase 10: Backend — Cross-Cutting Concerns

- [ ] 10.1 Implement `GlobalExceptionHandler` using `@RestControllerAdvice` handling: `MethodArgumentNotValidException`, `EntityNotFoundException`, `BusinessRuleException`, `DataIntegrityViolationException`, and generic `Exception`
- [ ] 10.2 Create custom `BusinessRuleException` for 422 business-rule violations
- [ ] 10.3 Configure CORS to allow React dev server origin (`http://localhost:5173`)
- [ ] 10.4 Configure SpringDoc OpenAPI with `@SecurityScheme` for Bearer JWT and project metadata
- [ ] 10.5 Add `@Operation` and `@ApiResponse` annotations to all controller methods
- [ ] 10.6 Verify Swagger UI is accessible at `/swagger-ui.html` with all endpoints and schemas listed

### Phase 11: Frontend — Project Structure & Auth

- [ ] 11.1 Set up React Router v6 routes: `/login`, `/dashboard`, `/employees`, `/assets`, `/allocations`, `/admin/categories`, `/admin/audit`
- [ ] 11.2 Implement `AuthContext` storing JWT in `localStorage`, providing `login()`, `logout()`, and `currentUser`
- [ ] 11.3 Implement `PrivateRoute` component redirecting unauthenticated users to `/login`
- [ ] 11.4 Create `LoginPage` with Material UI form, validation, and error Snackbar
- [ ] 11.5 Configure Axios instance with base URL and request interceptor attaching `Authorization: Bearer` header
- [ ] 11.6 Add Axios response interceptor handling 401 (redirect to login) and 403 responses

### Phase 12: Frontend — Layout & Navigation

- [ ] 12.1 Create `AppLayout` component with Material UI `Drawer` (persistent, 240px), `AppBar`, and main content area
- [ ] 12.2 Implement navigation menu with icons and active-state highlight for all routes
- [ ] 12.3 Add user info display and logout button in the `AppBar`
- [ ] 12.4 Make layout responsive: drawer collapses on mobile breakpoints behind a hamburger menu

### Phase 13: Frontend — Employee Module

- [ ] 13.1 Create `employeeApi.ts` with: `getEmployees`, `createEmployee`, `updateEmployee`, `deactivateEmployee`
- [ ] 13.2 Create `EmployeeListPage` with Material UI `DataGrid` (MUI X), filter panel, and search input
- [ ] 13.3 Implement React Query hooks: `useEmployees`, `useCreateEmployee`, `useUpdateEmployee`, `useDeactivateEmployee`
- [ ] 13.4 Create `EmployeeFormModal` for Add and Edit with React Hook Form + Zod validation
- [ ] 13.5 Add inline API error display on form fields for server-side validation errors
- [ ] 13.6 Add confirmation dialog for deactivate action

### Phase 14: Frontend — Asset Module

- [ ] 14.1 Create `assetApi.ts` with: `getAssets`, `getCategories`, `createAsset`, `updateAsset`, `retireAsset`, `setMaintenance`, `setAvailable`
- [ ] 14.2 Create `AssetListPage` with `DataGrid`, category/status filter dropdowns, and search input
- [ ] 14.3 Implement color-coded status `<Chip>` component for all four `AssetStatus` values
- [ ] 14.4 Create `AssetFormModal` for Add and Edit with React Hook Form + Zod and category select
- [ ] 14.5 Implement row action menu with context-sensitive options based on current asset status
- [ ] 14.6 Implement React Query hooks for all asset API calls with cache invalidation on status changes

### Phase 15: Frontend — Assignment & Return

- [ ] 15.1 Create `allocationApi.ts` with: `createAllocation`, `returnAsset`
- [ ] 15.2 Create `AssignAssetDialog` with searchable employee autocomplete, assignment date picker, and optional expected return date picker
- [ ] 15.3 Create `ReturnAssetDialog` with return date picker and condition note textarea with character counter (max 500)
- [ ] 15.4 On successful assign or return, invalidate React Query asset cache to update row status without full page reload
- [ ] 15.5 Display API error messages in Material UI `Snackbar` on mutation failure

### Phase 16: Frontend — Allocation History Module

- [ ] 16.1 Create `AllocationHistoryPage` with `DataGrid` showing allocation tag, name, employee, department, dates, and status
- [ ] 16.2 Add filter controls: date range pickers, status dropdown, department dropdown
- [ ] 16.3 Create `AllocationDetailModal` showing all Allocation fields including condition note and user names
- [ ] 16.4 Implement React Query hook `useAllocations` forwarding filter params to the API

### Phase 17: Frontend — Dashboard Module

- [ ] 17.1 Create `DashboardPage` layout with MUI `Grid` for responsive card arrangement
- [ ] 17.2 Create `KpiCard` component using MUI `Card` for each of the 6 KPI metrics with icon and color
- [ ] 17.3 Implement `AssetsByCategoryChart` using Recharts `BarChart`
- [ ] 17.4 Implement `StatusDistributionChart` using Recharts `PieChart`
- [ ] 17.5 Create `RecentlyAssignedTable` and `OverdueReturnsTable` using MUI `Table`
- [ ] 17.6 Fetch all dashboard data concurrently using React Query parallel queries
- [ ] 17.7 Add MUI `Skeleton` loading placeholders while dashboard data is fetching

### Phase 18: Frontend — Admin Pages

- [ ] 18.1 Create `CategoryManagementPage` with list, add/edit modal, and delete-with-confirmation
- [ ] 18.2 Create `AuditLogPage` with `DataGrid`, filter controls (type, user, date range), and detail modal

### Phase 19: Integration & End-to-End Testing

- [ ] 19.1 Write backend integration test for full assign → return flow verifying asset status transitions and audit entries
- [ ] 19.2 Write backend integration test verifying duplicate active allocation is rejected with HTTP 409
- [ ] 19.3 Write backend integration test verifying dashboard summary counts reflect actual database state
- [ ] 19.4 Write frontend tests for `LoginPage` form validation and API error display using React Testing Library
- [ ] 19.5 Write frontend tests for `EmployeeFormModal` covering required-field and duplicate-email validation

### Phase 20: Final Review & Deployment Prep

- [ ] 20.1 Review all Swagger annotations and confirm every endpoint has documented request body, responses, and error schemas
- [ ] 20.2 Create root `README.md` with prerequisites, setup steps, `docker compose up` instructions, default credentials, and key URLs
- [ ] 20.3 Create `/backend/README.md` with Maven build and test run instructions
- [ ] 20.4 Create `/frontend/README.md` with npm install and dev server instructions
- [ ] 20.5 Run full Maven build (`mvn clean verify`) and confirm all tests pass with zero failures
- [ ] 20.6 Run frontend build (`npm run build`) and confirm no TypeScript errors or build warnings
- [ ] 20.7 Test `docker compose up` from project root and verify backend connects to PostgreSQL, Flyway migrations run, and Swagger UI loads

## Task Dependency Graph

```json
{
  "waves": [
    { "wave": 1, "tasks": ["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8"] },
    { "wave": 2, "tasks": ["2.1","2.2","2.3","2.4"] },
    { "wave": 3, "tasks": ["3.1","3.2","3.3","3.4","3.5","3.6","3.7","11.1","11.2","11.3","11.4","11.5","11.6"] },
    { "wave": 4, "tasks": ["4.1","4.2","4.3","4.4","4.5","4.6","4.7","4.8","5.1","5.2","5.3","5.4","5.5","10.1","10.2","10.3","12.1","12.2","12.3","12.4"] },
    { "wave": 5, "tasks": ["6.1","6.2","6.3","6.4","6.5","6.6","6.7","10.4","10.5","10.6","13.1","13.2","13.3","13.4","13.5","13.6"] },
    { "wave": 6, "tasks": ["7.1","7.2","7.3","7.4","7.5","7.6","7.7","14.1","14.2","14.3","14.4","14.5","14.6"] },
    { "wave": 7, "tasks": ["8.1","8.2","8.3","8.4","9.1","9.2","9.3","9.4","9.5","9.6","15.1","15.2","15.3","15.4","15.5","16.1","16.2","16.3","16.4"] },
    { "wave": 8, "tasks": ["17.1","17.2","17.3","17.4","17.5","17.6","17.7","18.1","18.2"] },
    { "wave": 9, "tasks": ["19.1","19.2","19.3","19.4","19.5"] },
    { "wave": 10, "tasks": ["20.1","20.2","20.3","20.4","20.5","20.6","20.7"] }
  ]
}
```

## Notes

- Backend phases 3–10 can run in parallel with frontend phases 11–18 once Phase 1 and 2 are complete.
- Use `@Transactional` on all service methods performing multiple database writes.
- All JPA entities must use `UUID` primary keys generated by `gen_random_uuid()` (PostgreSQL) and mapped with `@GeneratedValue(strategy = GenerationType.UUID)`.
- DTOs must never expose entity internals. Use MapStruct or manual mapping in service layer.
- Frontend type definitions should be kept in `/frontend/src/types/` and shared across modules.
- Environment-specific config (DB credentials, JWT secret) must be passed via environment variables or Docker Compose `environment` block — never hardcoded.
