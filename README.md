# AssetFlow — Enterprise Asset Management System

A full-stack **Asset Management System** built with **Spring Boot 3 (Java 21)**, **PostgreSQL**, and **React 19 (Vite)** for tracking organizational hardware, employee directory records, equipment categories, and asset allocation/return lifecycles.

---

## Key Features

- **Executive Analytics Dashboard**
  - Real-time KPI summary cards for total/available/maintenance assets, active employees, active allocations, and fleet utilization rate.
  - Interactive **Recharts** visualizations: Asset Status Distribution donut chart and Inventory by Category bar chart.
  - Recent allocations feed with employee avatars, asset tags, and status badges.
- **Asset Inventory Management**
  - Full CRUD for hardware assets with unique `assetTag` and `serialNumber` validation, purchase dates, category linking, and lifecycle statuses (`AVAILABLE`, `ASSIGNED`, `MAINTENANCE`).
  - Instant search, category filtering, status filter pills, and one-click **CSV Export**.
- **Employee Directory**
  - Employee onboarding & profile management (`ACTIVE` / `INACTIVE`) with Jakarta Bean Validation (email format & 10-digit phone number).
  - Live search by name, email, department, or role, status filtering, and **CSV Export**.
- **Allocations & Return Lifecycle**
  - Transactional asset assignment restricted to `ACTIVE` employees and `AVAILABLE` assets.
  - One-click **Return Asset** workflow that records the return date and automatically restores asset availability.
  - Safe deletion that restores asset availability if an active allocation is removed.
- **Asset Categories**
  - Full Create, Read, Update, and Delete (CRUD) support with linked-asset counts and referential protection before deletion.
- **API Documentation & Global Error Handling**
  - Interactive **Swagger UI / OpenAPI 3** docs at `/swagger-ui.html`.
  - Centralized `@RestControllerAdvice` exception handler returning clean JSON errors (`400`, `404`, `409`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Java 21, Spring Boot 3.5.15, Spring Web, Spring Data JPA, Jakarta Validation, Lombok, SpringDoc OpenAPI |
| **Database** | PostgreSQL |
| **Frontend** | React 19, Vite 8, React Router 7, Bootstrap 5, Recharts, Axios, SweetAlert2, React Icons |
| **Testing** | JUnit 5, Mockito, Spring Boot Test (`MockMvc`), ESLint |

---

## Project Structure

```text
Asset-Management-System/
├── backend/assetmanagement/
│   ├── src/main/java/com/ams/assetmanagement/
│   │   ├── config/          # CORS configuration
│   │   ├── controller/      # REST controllers (/employees, /categories, /assets, /allocations, /dashboard)
│   │   ├── dto/             # Request/Response DTOs with Jakarta validation
│   │   ├── entity/          # JPA entities (Employee, AssetCategory, Asset, Allocation)
│   │   ├── exception/       # ResourceNotFoundException & GlobalExceptionHandler
│   │   ├── repository/      # Spring Data JPA repositories
│   │   └── service/         # Business logic & transactional allocation workflows
│   ├── src/test/java/       # JUnit 5 + MockMvc + Mockito tests
│   └── frontend/            # React + Vite SPA
│       └── src/
│           ├── components/  # Navbar, Sidebar, StatusBadge, CRUD Forms
│           ├── pages/       # Dashboard, Assets, Employees, Allocations, Categories
│           ├── services/    # Axios API client
│           └── utils/       # SweetAlert2 dark-theme helpers, date formatters, CSV export
├── docs/                    # Architecture, API spec, ER diagram, and UI mockups
└── README.md
```

---

## REST API Endpoints

| Resource | Endpoints |
| --- | --- |
| **Dashboard** | `GET /dashboard` |
| **Employees** | `GET /employees`, `GET /employees/{id}`, `POST /employees`, `PUT /employees/{id}`, `DELETE /employees/{id}` |
| **Categories** | `GET /categories`, `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}` |
| **Assets** | `GET /assets`, `POST /assets`, `PUT /assets/{id}`, `DELETE /assets/{id}` |
| **Allocations** | `GET /allocations`, `POST /allocations`, `PATCH /allocations/{id}/return`, `DELETE /allocations/{id}` |

---

## Local Setup & Running

### Prerequisites
- **Java 21+**
- **Node.js 18+** & npm
- **PostgreSQL** running on `localhost:5432` with database `asset_management`

### 1. Configure Database
Update `backend/assetmanagement/src/main/resources/application.properties` if your PostgreSQL credentials differ:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/asset_management
spring.datasource.username=postgres
spring.datasource.password=<your-password>
```

### 2. Run the Backend
```bash
cd backend/assetmanagement
./gradlew bootRun
```
- Backend API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

### 3. Run the Frontend
```bash
cd backend/assetmanagement/frontend
npm install
npm run dev
```
- Web App: `http://localhost:5173`

---

## Running Tests & Quality Checks

### Backend Tests
```bash
cd backend/assetmanagement
./gradlew test
```

### Frontend Lint & Production Build
```bash
cd backend/assetmanagement/frontend
npm run lint
npm run build
```
