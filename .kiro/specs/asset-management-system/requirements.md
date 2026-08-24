# Requirements Document

## Introduction

The Asset Management System (AMS) is a web-based application that enables organizations to track and manage physical and digital assets throughout their lifecycle. The system supports employee management, asset cataloging, asset assignment to employees, asset returns, allocation history tracking, and an operational dashboard. It is built on a Java 21 / Spring Boot 3 backend with a PostgreSQL database and a React + Material UI frontend, fully documented via Swagger.

---

## Glossary

- **AMS**: Asset Management System — the application described in this document.
- **Admin**: An authenticated user with full system privileges (create, read, update, delete all records).
- **Manager**: An authenticated user who can manage employees and assets within their department.
- **Employee**: A person registered in the system who can be assigned assets.
- **Asset**: A physical or digital item owned by the organization (laptop, monitor, phone, software license, etc.).
- **Asset_Category**: A classification group for assets (e.g., Electronics, Furniture, Software).
- **Allocation**: A record that links an Asset to an Employee for a specific time period.
- **Return**: The act of an Employee giving back an assigned Asset, closing the active Allocation.
- **Allocation_History**: The complete audit trail of all past and present Allocations for an Asset or Employee.
- **Dashboard**: A summary view showing real-time KPIs about assets, allocations, and employees.
- **Asset_Status**: The current state of an Asset — one of: `AVAILABLE`, `ASSIGNED`, `UNDER_MAINTENANCE`, `RETIRED`.
- **API**: Application Programming Interface — the RESTful HTTP interface exposed by the backend.
- **JWT**: JSON Web Token used for stateless authentication.
- **Swagger**: OpenAPI 3.0 documentation auto-generated and served by the backend.

---

## Requirements

### Requirement 1: User Authentication and Authorization

**User Story:** As an Admin or Manager, I want to authenticate securely and access only the features permitted by my role, so that sensitive asset data is protected from unauthorized access.

#### Acceptance Criteria

1. WHEN a user submits valid credentials (username and password), THE AMS SHALL return a signed JWT with a configurable expiry of no less than 15 minutes.
2. WHEN a user submits invalid credentials, THE AMS SHALL return HTTP 401 and a descriptive error message without revealing which field was incorrect.
3. WHILE a JWT is valid and unexpired, THE AMS SHALL authorize requests that carry it in the `Authorization: Bearer` header.
4. IF a request arrives without a valid JWT, THEN THE AMS SHALL return HTTP 401 and reject the request.
5. WHILE a user holds the Admin role, THE AMS SHALL permit access to all API endpoints.
6. WHILE a user holds the Manager role, THE AMS SHALL restrict write access to endpoints outside the user's assigned department.
7. THE AMS SHALL store passwords using bcrypt with a minimum cost factor of 12.
8. WHEN a JWT expires, THE AMS SHALL require the user to re-authenticate to obtain a new token.

---

### Requirement 2: Employee Management

**User Story:** As an Admin, I want to create, view, update, and deactivate employee records, so that the system always reflects the current workforce.

#### Acceptance Criteria

1. THE AMS SHALL maintain an Employee record containing: employee ID (system-generated UUID), full name, email address, department, job title, phone number, and status (`ACTIVE` / `INACTIVE`).
2. WHEN an Admin submits a valid new employee form, THE AMS SHALL persist the Employee record and return HTTP 201 with the created resource.
3. IF an Admin submits an employee record with a duplicate email address, THEN THE AMS SHALL return HTTP 409 and a descriptive conflict message.
4. WHEN an Admin requests the employee list, THE AMS SHALL return a paginated, sortable list of all Employee records.
5. WHEN an Admin submits updated employee fields for an existing employee, THE AMS SHALL update only the supplied fields and return the full updated record.
6. WHEN an Admin deactivates an Employee, THE AMS SHALL set the employee status to `INACTIVE` and prevent new Allocations from being created for that Employee.
7. IF an Admin attempts to delete an Employee who has at least one active Allocation, THEN THE AMS SHALL return HTTP 422 and require all assets to be returned before deletion.
8. THE AMS SHALL support searching Employees by full name, email, or department using a case-insensitive partial match.

---

### Requirement 3: Asset Category Management

**User Story:** As an Admin, I want to define and manage asset categories, so that assets can be consistently classified and filtered.

#### Acceptance Criteria

1. THE AMS SHALL maintain an Asset_Category record containing: category ID (system-generated UUID), name, and description.
2. WHEN an Admin creates a new Asset_Category with a unique name, THE AMS SHALL persist the record and return HTTP 201.
3. IF an Admin submits an Asset_Category with a name that already exists, THEN THE AMS SHALL return HTTP 409.
4. WHEN an Admin requests the category list, THE AMS SHALL return all Asset_Category records sorted alphabetically by name.
5. WHEN an Admin updates an Asset_Category, THE AMS SHALL apply the changes and return the updated record.
6. IF an Admin attempts to delete an Asset_Category that is referenced by at least one Asset, THEN THE AMS SHALL return HTTP 422 and a descriptive message.

---

### Requirement 4: Asset Management

**User Story:** As an Admin or Manager, I want to register, view, update, and retire assets, so that the organization always has an accurate inventory.

#### Acceptance Criteria

1. THE AMS SHALL maintain an Asset record containing: asset ID (system-generated UUID), asset tag (unique human-readable code), name, description, category, purchase date, purchase cost, serial number, manufacturer, model, warranty expiry date, and status (`AVAILABLE`, `ASSIGNED`, `UNDER_MAINTENANCE`, `RETIRED`).
2. WHEN an Admin submits a valid new asset form, THE AMS SHALL persist the Asset record with status `AVAILABLE` and return HTTP 201.
3. IF an Admin submits an asset with a duplicate asset tag or serial number, THEN THE AMS SHALL return HTTP 409 and identify the conflicting field.
4. WHEN a user requests the asset list, THE AMS SHALL return a paginated, sortable, and filterable list supporting filters on: category, status, and purchase date range.
5. WHEN an Admin updates asset fields, THE AMS SHALL apply the changes and return the full updated record.
6. WHEN an Admin retires an Asset, THE AMS SHALL set the Asset status to `RETIRED` and prevent new Allocations for that Asset.
7. IF an Admin attempts to retire an Asset with status `ASSIGNED`, THEN THE AMS SHALL return HTTP 422 and require the Asset to be returned before retirement.
8. THE AMS SHALL support searching Assets by asset tag, name, serial number, or manufacturer using a case-insensitive partial match.
9. WHEN an Admin sets an Asset status to `UNDER_MAINTENANCE`, THE AMS SHALL record the maintenance start timestamp and prevent new Allocations until status returns to `AVAILABLE`.

---

### Requirement 5: Asset Assignment

**User Story:** As an Admin or Manager, I want to assign an available asset to an active employee, so that asset usage is formally tracked and accountable.

#### Acceptance Criteria

1. WHEN an Admin submits a valid assignment request containing an asset ID, an employee ID, and an assignment date, THE AMS SHALL create an Allocation record, set the Asset status to `ASSIGNED`, and return HTTP 201 with the Allocation details.
2. IF an Admin attempts to assign an Asset whose status is not `AVAILABLE`, THEN THE AMS SHALL return HTTP 422 and state the current Asset status.
3. IF an Admin attempts to assign an Asset to an Employee whose status is `INACTIVE`, THEN THE AMS SHALL return HTTP 422 and a descriptive message.
4. THE AMS SHALL allow an optional expected return date to be recorded on an Allocation at the time of assignment.
5. WHEN an assignment is created, THE AMS SHALL record the creating user's ID as the `assigned_by` field on the Allocation.
6. THE AMS SHALL prevent duplicate active Allocations: IF an Asset already has an active Allocation, THEN THE AMS SHALL return HTTP 409.

---

### Requirement 6: Asset Return

**User Story:** As an Admin or Manager, I want to record the return of an assigned asset, so that the asset becomes available for future allocation.

#### Acceptance Criteria

1. WHEN an Admin submits a valid return request containing an allocation ID and a return date, THE AMS SHALL set the Allocation `returned_at` timestamp, set the Asset status to `AVAILABLE`, and return HTTP 200 with the closed Allocation record.
2. IF an Admin submits a return request for an Allocation that is already closed, THEN THE AMS SHALL return HTTP 422 and a descriptive message.
3. IF the supplied return date is before the Allocation's `assigned_at` date, THEN THE AMS SHALL return HTTP 400 and a descriptive validation error.
4. WHEN a return is processed, THE AMS SHALL record the processing user's ID as the `returned_by` field on the Allocation.
5. THE AMS SHALL allow an optional condition note (free text, maximum 500 characters) to be recorded on the Allocation at the time of return.

---

### Requirement 7: Allocation History

**User Story:** As an Admin or Manager, I want to view the complete allocation history for any asset or employee, so that I can audit usage and accountability.

#### Acceptance Criteria

1. WHEN a user requests allocation history for a specific Asset, THE AMS SHALL return all Allocation records for that Asset in reverse chronological order, paginated with a default page size of 20.
2. WHEN a user requests allocation history for a specific Employee, THE AMS SHALL return all Allocation records for that Employee in reverse chronological order, paginated with a default page size of 20.
3. THE AMS SHALL support filtering Allocation history by: date range (`assigned_at`), allocation status (`ACTIVE` / `CLOSED`), and department.
4. WHEN a user requests the full allocation list without filters, THE AMS SHALL return all Allocation records paginated and sortable by `assigned_at` or `returned_at`.
5. THE AMS SHALL include in each Allocation record: allocation ID, asset details (ID, tag, name), employee details (ID, name, department), `assigned_at`, `returned_at` (nullable), `assigned_by`, `returned_by` (nullable), expected return date (nullable), and condition note (nullable).

---

### Requirement 8: Dashboard

**User Story:** As an Admin or Manager, I want a real-time dashboard showing key asset metrics, so that I can make informed decisions about asset utilization.

#### Acceptance Criteria

1. THE AMS Dashboard SHALL display the following KPI counts updated on each page load: total assets, available assets, assigned assets, assets under maintenance, retired assets, and total active employees.
2. THE AMS Dashboard SHALL display the top 5 most recently assigned assets with employee name, asset name, and assignment date.
3. THE AMS Dashboard SHALL display the top 5 assets with the nearest overdue expected return date.
4. THE AMS Dashboard SHALL display a breakdown of asset count by Asset_Category rendered as a chart (bar or pie).
5. THE AMS Dashboard SHALL display asset status distribution as a chart.
6. WHEN an Admin views the Dashboard, THE AMS SHALL include all departments in the metrics.
7. WHILE a Manager views the Dashboard, THE AMS SHALL filter all metrics to the Manager's assigned department.

---

### Requirement 9: API Documentation

**User Story:** As a developer, I want auto-generated, interactive API documentation, so that I can understand and test all endpoints without reading source code.

#### Acceptance Criteria

1. THE AMS SHALL expose a Swagger UI at `/swagger-ui.html` listing all API endpoints with request/response schemas, HTTP methods, paths, and authentication requirements.
2. THE AMS SHALL expose an OpenAPI 3.0 JSON specification at `/v3/api-docs`.
3. WHEN a developer sends a request from the Swagger UI with a valid JWT, THE AMS SHALL process the request and return the real response.
4. THE AMS SHALL document all error responses (400, 401, 403, 404, 409, 422) with example payloads in the OpenAPI spec.

---

### Requirement 10: Data Validation and Error Handling

**User Story:** As a developer integrating with the AMS API, I want consistent, descriptive error responses, so that I can handle failures gracefully on the client side.

#### Acceptance Criteria

1. IF any API request contains a missing required field, THEN THE AMS SHALL return HTTP 400 with a JSON body listing all invalid fields and their violation messages.
2. IF a resource referenced by ID does not exist, THEN THE AMS SHALL return HTTP 404 with a JSON body containing the resource type and the requested ID.
3. THE AMS SHALL return all error responses in a consistent JSON envelope: `{ "timestamp": ..., "status": ..., "error": ..., "message": ..., "path": ... }`.
4. IF an unhandled exception occurs, THEN THE AMS SHALL return HTTP 500, log the full stack trace internally, and return a generic error message without exposing internal details to the client.

---

### Requirement 11: Audit Logging

**User Story:** As an Admin, I want every create, update, and delete action to be logged with the acting user's identity and timestamp, so that the system maintains a complete and tamper-evident audit trail.

#### Acceptance Criteria

1. WHEN any write operation (POST, PUT, PATCH, DELETE) is performed, THE AMS SHALL persist an audit log entry containing: action type, resource type, resource ID, acting user ID, and UTC timestamp.
2. THE AMS SHALL expose an endpoint for Admins to query audit logs, filterable by resource type, resource ID, user ID, and date range, returning paginated results.
3. THE AMS SHALL NOT permit any user — including Admin — to modify or delete audit log entries via the API.

---

### Requirement 12: Database Design

**User Story:** As a developer, I want a well-structured relational schema, so that the application data is consistent, normalized, and queryable.

#### Acceptance Criteria

1. THE AMS database SHALL contain at minimum the following tables: `users`, `employees`, `asset_categories`, `assets`, `allocations`, `audit_logs`.
2. THE AMS database schema SHALL enforce referential integrity using foreign key constraints between `assets → asset_categories`, `allocations → assets`, and `allocations → employees`.
3. THE AMS database SHALL include indexes on all foreign key columns and on frequently queried columns: `assets.status`, `assets.asset_tag`, `allocations.assigned_at`, `employees.email`.
4. THE AMS database migrations SHALL be managed by Flyway, applied automatically on application startup.
5. THE AMS SHALL use PostgreSQL UUID primary keys for all tables.

---

### Requirement 13: Frontend — Employee Module

**User Story:** As an Admin, I want a responsive Employee Management UI, so that I can manage employee records without using the API directly.

#### Acceptance Criteria

1. THE AMS frontend SHALL provide an Employee List page displaying employees in a Material UI DataGrid with columns: ID, full name, email, department, job title, status, and actions (Edit, Deactivate).
2. THE AMS frontend SHALL provide an Add Employee modal/form with client-side validation for required fields (full name, email, department, job title).
3. THE AMS frontend SHALL provide an Edit Employee modal/form pre-populated with existing data.
4. WHEN a form submission fails due to a server validation error, THE AMS frontend SHALL display the error message returned by the API inline on the relevant field.
5. THE AMS frontend SHALL support filtering the Employee List by status and department using a filter panel.

---

### Requirement 14: Frontend — Asset Module

**User Story:** As an Admin or Manager, I want a responsive Asset Management UI, so that I can view and manage all assets.

#### Acceptance Criteria

1. THE AMS frontend SHALL provide an Asset List page displaying assets in a Material UI DataGrid with columns: asset tag, name, category, status, purchase date, and actions (Edit, Assign, Retire).
2. THE AMS frontend SHALL provide an Add Asset modal/form with client-side validation for required fields (name, category, asset tag, purchase date).
3. THE AMS frontend SHALL provide an Edit Asset modal/form pre-populated with existing data.
4. THE AMS frontend SHALL provide status badge chips color-coded by Asset_Status: green for `AVAILABLE`, blue for `ASSIGNED`, orange for `UNDER_MAINTENANCE`, red for `RETIRED`.
5. THE AMS frontend SHALL support filtering assets by category and status using dropdown filters.

---

### Requirement 15: Frontend — Assignment and Return Module

**User Story:** As an Admin or Manager, I want an intuitive UI for assigning and returning assets, so that allocations can be processed quickly.

#### Acceptance Criteria

1. THE AMS frontend SHALL provide an Assign Asset dialog triggered from the Asset List, containing a searchable employee dropdown, an assignment date picker, and an optional expected return date picker.
2. THE AMS frontend SHALL provide a Return Asset dialog triggered from the Asset List (for assets with status `ASSIGNED`), containing a return date picker and an optional condition note field.
3. WHEN an assignment or return action succeeds, THE AMS frontend SHALL update the asset row status without a full page reload.
4. WHEN an assignment or return action fails, THE AMS frontend SHALL display the API error message in a Material UI Snackbar.

---

### Requirement 16: Frontend — Allocation History Module

**User Story:** As an Admin or Manager, I want to view the full allocation history in the UI, so that I can audit asset usage visually.

#### Acceptance Criteria

1. THE AMS frontend SHALL provide an Allocation History page displaying all allocations in a Material UI DataGrid with columns: allocation ID, asset tag, asset name, employee name, department, assigned date, return date, status, and actions (View Details).
2. THE AMS frontend SHALL provide date range pickers and status/department dropdowns to filter the allocation history table.
3. THE AMS frontend SHALL provide an Allocation Detail modal showing all fields of the Allocation record including condition note and assigned/returned by user names.

---

### Requirement 17: Frontend — Dashboard Module

**User Story:** As an Admin or Manager, I want an at-a-glance dashboard, so that I can monitor asset health and utilization immediately upon login.

#### Acceptance Criteria

1. THE AMS frontend Dashboard SHALL render KPI summary cards for: Total Assets, Available, Assigned, Under Maintenance, Retired, and Active Employees using Material UI Card components.
2. THE AMS frontend Dashboard SHALL render a bar or pie chart showing asset counts by category using a charting library compatible with React (e.g., Recharts).
3. THE AMS frontend Dashboard SHALL render a status distribution chart.
4. THE AMS frontend Dashboard SHALL display a "Recently Assigned" table and an "Overdue Returns" table with the data described in Requirement 8.
5. WHEN the Dashboard page loads, THE AMS frontend SHALL fetch all dashboard data concurrently to minimize load time.

---

### Requirement 18: Architecture and DevOps Constraints

**User Story:** As a developer, I want the system to follow clean architecture principles and include project bootstrapping artifacts, so that the codebase is maintainable and deployable.

#### Acceptance Criteria

1. THE AMS backend SHALL follow a layered architecture: Controller → Service → Repository, with no direct dependency from Controller to Repository.
2. THE AMS backend SHALL use Spring Data JPA repositories for all database access.
3. THE AMS backend SHALL separate Data Transfer Objects (DTOs) from JPA entity classes; entities SHALL NOT be serialized directly in API responses.
4. THE AMS SHALL include a `docker-compose.yml` at the project root that starts the PostgreSQL database and the Spring Boot application as services.
5. THE AMS backend `pom.xml` SHALL declare exact versions for all dependencies, using Java 21 and Spring Boot 3.x.
6. THE AMS frontend `package.json` SHALL declare exact versions for all dependencies.
