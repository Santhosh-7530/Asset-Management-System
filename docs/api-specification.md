# API Specification — Asset Management System

**Base URL:** `http://localhost:8080/api/v1`  
**Auth:** Bearer JWT in `Authorization` header  
**Content-Type:** `application/json`  
**API Docs:** `http://localhost:8080/swagger-ui.html`  
**OpenAPI JSON:** `http://localhost:8080/v3/api-docs`

---

## Standard Error Envelope

```json
{
  "timestamp": "2025-07-02T10:00:00Z",
  "status": 422,
  "error": "Unprocessable Entity",
  "message": "Asset is currently ASSIGNED. Return the asset before retiring.",
  "path": "/api/v1/assets/3fa85f64-5717-4562-b3fc-2c963f66afa6/retire"
}
```

---

## 1. Authentication

### POST /auth/login
Authenticate and receive a JWT.

**Request Body:**
```json
{
  "username": "admin@company.com",
  "password": "secretPassword"
}
```

**Response 200:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
  "tokenType": "Bearer",
  "expiresIn": 3600,
  "role": "ADMIN"
}
```

**Response 401:**
```json
{
  "timestamp": "2025-07-02T10:00:00Z",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid credentials",
  "path": "/api/v1/auth/login"
}
```

---

## 2. Employees

### GET /employees
Get paginated, filterable employee list.

**Query Params:**
| Param | Type | Default | Description |
|---|---|---|---|
| page | int | 0 | Zero-based page index |
| size | int | 10 | Page size (max 100) |
| sort | string | fullName,asc | Field and direction |
| status | string | — | ACTIVE or INACTIVE |
| department | string | — | Exact department name |
| search | string | — | Partial match on name or email |

**Response 200:**
```json
{
  "content": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "employeeCode": "EMP-001",
      "fullName": "Jane Doe",
      "email": "jane@company.com",
      "department": "IT",
      "jobTitle": "Software Engineer",
      "phone": "+1-555-0100",
      "status": "ACTIVE",
      "createdAt": "2025-01-01T08:00:00Z"
    }
  ],
  "totalElements": 78,
  "totalPages": 8,
  "page": 0,
  "size": 10
}
```

---

### POST /employees
Create a new employee. **Role: ADMIN**

**Request Body:**
```json
{
  "fullName": "Jane Doe",
  "email": "jane@company.com",
  "department": "IT",
  "jobTitle": "Software Engineer",
  "phone": "+1-555-0100"
}
```

**Response 201:** Full Employee object (see GET /employees).

**Response 409:**
```json
{
  "status": 409,
  "error": "Conflict",
  "message": "An employee with email 'jane@company.com' already exists."
}
```

---

### GET /employees/{id}
Get a single employee by UUID.

**Response 200:** Full Employee object.  
**Response 404:** Standard not-found envelope.

---

### PATCH /employees/{id}
Partial update of an employee. **Role: ADMIN**

**Request Body (all fields optional):**
```json
{
  "fullName": "Jane M. Doe",
  "jobTitle": "Senior Software Engineer",
  "phone": "+1-555-0199"
}
```

**Response 200:** Updated Employee object.

---

### PATCH /employees/{id}/deactivate
Set employee status to INACTIVE. **Role: ADMIN**

**Response 200:** Updated Employee object with `"status": "INACTIVE"`.  
**Response 422:** If employee has active allocations.

---

### DELETE /employees/{id}
Delete employee record. **Role: ADMIN**

**Response 204:** No content.  
**Response 422:** If employee has any allocation records.

---

## 3. Asset Categories

### GET /categories
Get all categories sorted alphabetically.

**Response 200:**
```json
[
  {
    "id": "uuid",
    "name": "Electronics",
    "description": "Electronic devices and peripherals"
  }
]
```

### POST /categories
**Role: ADMIN** | **Response 201:** Full Category object.

**Request Body:**
```json
{ "name": "Electronics", "description": "Electronic devices and peripherals" }
```

### PATCH /categories/{id}
**Role: ADMIN** | **Response 200:** Updated Category object.

### DELETE /categories/{id}
**Role: ADMIN** | **Response 204** or **422** if referenced by assets.

---

## 4. Assets

### GET /assets
Get paginated, filterable asset list.

**Query Params:**
| Param | Type | Default | Description |
|---|---|---|---|
| page | int | 0 | Page index |
| size | int | 10 | Page size |
| sort | string | name,asc | Field,direction |
| status | string | — | AVAILABLE / ASSIGNED / UNDER_MAINTENANCE / RETIRED |
| categoryId | UUID | — | Filter by category |
| purchaseDateFrom | date | — | ISO date (inclusive) |
| purchaseDateTo | date | — | ISO date (inclusive) |
| search | string | — | Partial match on tag, name, serial, manufacturer |

**Response 200:**
```json
{
  "content": [
    {
      "id": "uuid",
      "assetTag": "LAPTOP-042",
      "name": "Dell XPS 15",
      "description": "15-inch laptop",
      "category": { "id": "uuid", "name": "Electronics" },
      "serialNumber": "SN-ABCDE123",
      "manufacturer": "Dell",
      "model": "XPS 15 9530",
      "purchaseDate": "2024-01-15",
      "purchaseCost": 1599.00,
      "warrantyExpiry": "2027-01-15",
      "status": "AVAILABLE",
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ],
  "totalElements": 248,
  "totalPages": 25,
  "page": 0,
  "size": 10
}
```

---

### POST /assets
Create a new asset. **Role: ADMIN or MANAGER**

**Request Body:**
```json
{
  "assetTag": "LAPTOP-043",
  "name": "Dell XPS 15",
  "description": "15-inch OLED laptop",
  "categoryId": "uuid",
  "serialNumber": "SN-XYZ999",
  "manufacturer": "Dell",
  "model": "XPS 15 9530",
  "purchaseDate": "2025-07-01",
  "purchaseCost": 1599.00,
  "warrantyExpiry": "2028-07-01"
}
```

**Response 201:** Full Asset object.  
**Response 409:** Duplicate assetTag or serialNumber.

---

### GET /assets/{id}
**Response 200:** Full Asset object.

---

### PATCH /assets/{id}
**Role: ADMIN or MANAGER** | **Response 200:** Updated Asset object.

---

### PATCH /assets/{id}/retire
Set asset status to RETIRED. **Role: ADMIN**

**Response 200:** Updated Asset object.  
**Response 422:** If asset status is ASSIGNED.

---

### PATCH /assets/{id}/maintenance
Set asset status to UNDER_MAINTENANCE. **Role: ADMIN**

**Response 200:** Updated Asset object.

---

### PATCH /assets/{id}/available
Return asset to AVAILABLE from UNDER_MAINTENANCE. **Role: ADMIN**

**Response 200:** Updated Asset object.

---

## 5. Allocations (Assignments)

### POST /allocations
Assign an asset to an employee. **Role: ADMIN or MANAGER**

**Request Body:**
```json
{
  "assetId": "uuid",
  "employeeId": "uuid",
  "assignedAt": "2025-07-02T09:00:00Z",
  "expectedReturnAt": "2025-12-31T17:00:00Z"
}
```

**Response 201:**
```json
{
  "id": "uuid",
  "asset": { "id": "uuid", "assetTag": "LAPTOP-043", "name": "Dell XPS 15" },
  "employee": { "id": "uuid", "fullName": "Jane Doe", "department": "IT" },
  "assignedAt": "2025-07-02T09:00:00Z",
  "expectedReturnAt": "2025-12-31T17:00:00Z",
  "returnedAt": null,
  "status": "ACTIVE",
  "assignedByUserId": "uuid",
  "returnedByUserId": null,
  "conditionNote": null
}
```

**Response 422:** Asset not AVAILABLE, or Employee not ACTIVE.  
**Response 409:** Asset already has an active allocation.

---

### PATCH /allocations/{id}/return
Return an asset. **Role: ADMIN or MANAGER**

**Request Body:**
```json
{
  "returnedAt": "2025-07-02T17:00:00Z",
  "conditionNote": "Minor scratch on back cover."
}
```

**Response 200:** Updated Allocation object with `status: "CLOSED"`.  
**Response 422:** Allocation already closed, or return date before assignment date.

---

### GET /allocations
Get paginated allocation history. **Role: ADMIN or MANAGER**

**Query Params:**
| Param | Type | Description |
|---|---|---|
| page | int | Page index |
| size | int | Page size (default 20) |
| sort | string | assignedAt,desc |
| status | string | ACTIVE or CLOSED |
| assetId | UUID | Filter by asset |
| employeeId | UUID | Filter by employee |
| department | string | Filter by department |
| assignedAtFrom | datetime | ISO datetime |
| assignedAtTo | datetime | ISO datetime |

**Response 200:** Paginated list of full Allocation objects.

---

### GET /allocations/{id}
**Response 200:** Full Allocation object.

---

## 6. Dashboard

### GET /dashboard/summary
Get KPI summary counts.

**Response 200:**
```json
{
  "totalAssets": 248,
  "availableAssets": 142,
  "assignedAssets": 89,
  "underMaintenanceAssets": 12,
  "retiredAssets": 5,
  "activeEmployees": 78
}
```

---

### GET /dashboard/assets-by-category
**Response 200:**
```json
[
  { "categoryName": "Electronics", "count": 120 },
  { "categoryName": "Furniture", "count": 80 },
  { "categoryName": "Software", "count": 50 }
]
```

---

### GET /dashboard/recently-assigned
Get top 5 most recently assigned assets.

**Response 200:**
```json
[
  {
    "allocationId": "uuid",
    "assetTag": "LAPTOP-042",
    "assetName": "Dell XPS 15",
    "employeeName": "Jane Doe",
    "assignedAt": "2025-07-01T10:00:00Z"
  }
]
```

---

### GET /dashboard/overdue-returns
Get top 5 allocations with nearest past expected return date.

**Response 200:**
```json
[
  {
    "allocationId": "uuid",
    "assetTag": "PHONE-012",
    "assetName": "iPhone 14 Pro",
    "employeeName": "Bob Smith",
    "expectedReturnAt": "2025-06-27T17:00:00Z",
    "daysOverdue": 5
  }
]
```

---

## 7. Audit Logs

### GET /admin/audit-logs
**Role: ADMIN** — Get paginated audit log.

**Query Params:** `page`, `size`, `sort`, `resourceType`, `resourceId`, `userId`, `from`, `to`

**Response 200:**
```json
{
  "content": [
    {
      "id": "uuid",
      "userId": "uuid",
      "action": "CREATE",
      "resourceType": "ASSET",
      "resourceId": "uuid",
      "details": { "assetTag": "LAPTOP-043" },
      "performedAt": "2025-07-02T09:01:00Z"
    }
  ],
  "totalElements": 1024,
  "totalPages": 52
}
```

---

## HTTP Status Code Summary

| Code | Meaning | When Used |
|---|---|---|
| 200 | OK | Successful GET, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation errors (missing/invalid fields) |
| 401 | Unauthorized | Missing or invalid JWT |
| 403 | Forbidden | Insufficient role |
| 404 | Not Found | Resource ID does not exist |
| 409 | Conflict | Duplicate unique field or duplicate active allocation |
| 422 | Unprocessable Entity | Business rule violation |
| 500 | Internal Server Error | Unexpected exception |
