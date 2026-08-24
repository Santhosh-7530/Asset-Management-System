# ER Diagram — Asset Management System

## Entity-Relationship Diagram (Text Notation)

```
┌──────────────────────────────────────────────────────────────────┐
│                           users                                   │
├──────────────────────────────────────────────────────────────────┤
│ PK  id              UUID         NOT NULL DEFAULT gen_random_uuid()│
│     username        VARCHAR(100) NOT NULL UNIQUE                  │
│     email           VARCHAR(255) NOT NULL UNIQUE                  │
│     password_hash   VARCHAR(255) NOT NULL                         │
│     role            VARCHAR(20)  NOT NULL  CHECK IN (ADMIN,MANAGER)│
│     department      VARCHAR(100)                                  │
│     is_active       BOOLEAN      NOT NULL DEFAULT TRUE            │
│     created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()           │
│     updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()           │
└──────────────────────────────────────────────────────────────────┘
                │
                │ assigned_by / returned_by
                │ (FK on allocations)
                ▼

┌──────────────────────────────────────────────────────────────────┐
│                         employees                                 │
├──────────────────────────────────────────────────────────────────┤
│ PK  id              UUID         NOT NULL DEFAULT gen_random_uuid()│
│     employee_code   VARCHAR(50)  NOT NULL UNIQUE                  │
│     full_name       VARCHAR(255) NOT NULL                         │
│     email           VARCHAR(255) NOT NULL UNIQUE                  │
│     department      VARCHAR(100) NOT NULL                         │
│     job_title       VARCHAR(100) NOT NULL                         │
│     phone           VARCHAR(30)                                   │
│     status          VARCHAR(20)  NOT NULL  CHECK IN (ACTIVE,INACTIVE)│
│     created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()           │
│     updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()           │
└──────────────────────────────────────────────────────────────────┘
                │
                │ employee_id (FK)
                │
                ▼

┌──────────────────────────────────────────────────────────────────┐
│                         allocations                               │
├──────────────────────────────────────────────────────────────────┤
│ PK  id                  UUID         NOT NULL DEFAULT gen_random_uuid()│
│ FK  asset_id            UUID         NOT NULL → assets.id        │
│ FK  employee_id         UUID         NOT NULL → employees.id     │
│ FK  assigned_by_user_id UUID         NOT NULL → users.id         │
│ FK  returned_by_user_id UUID                  → users.id         │
│     assigned_at         TIMESTAMPTZ  NOT NULL                     │
│     expected_return_at  TIMESTAMPTZ                               │
│     returned_at         TIMESTAMPTZ                               │
│     condition_note      VARCHAR(500)                              │
│     status              VARCHAR(20)  NOT NULL CHECK IN (ACTIVE,CLOSED)│
│     created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()       │
│     updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()       │
└──────────────────────────────────────────────────────────────────┘
                │
                │ asset_id (FK)
                │
                ▼

┌──────────────────────────────────────────────────────────────────┐
│                           assets                                  │
├──────────────────────────────────────────────────────────────────┤
│ PK  id                  UUID         NOT NULL DEFAULT gen_random_uuid()│
│     asset_tag           VARCHAR(100) NOT NULL UNIQUE              │
│     name                VARCHAR(255) NOT NULL                     │
│     description         TEXT                                      │
│ FK  category_id         UUID         NOT NULL → asset_categories.id│
│     serial_number       VARCHAR(255) UNIQUE                       │
│     manufacturer        VARCHAR(255)                              │
│     model               VARCHAR(255)                              │
│     purchase_date       DATE                                      │
│     purchase_cost       NUMERIC(12,2)                             │
│     warranty_expiry     DATE                                      │
│     status              VARCHAR(30)  NOT NULL                     │
│                         CHECK IN (AVAILABLE,ASSIGNED,             │
│                                   UNDER_MAINTENANCE,RETIRED)      │
│     created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()       │
│     updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()       │
└──────────────────────────────────────────────────────────────────┘
                │
                │ category_id (FK)
                │
                ▼

┌──────────────────────────────────────────────────────────────────┐
│                       asset_categories                            │
├──────────────────────────────────────────────────────────────────┤
│ PK  id           UUID         NOT NULL DEFAULT gen_random_uuid()  │
│     name         VARCHAR(100) NOT NULL UNIQUE                     │
│     description  TEXT                                             │
│     created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()              │
│     updated_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()              │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                          audit_logs                               │
├──────────────────────────────────────────────────────────────────┤
│ PK  id              UUID         NOT NULL DEFAULT gen_random_uuid()│
│ FK  user_id         UUID         NOT NULL → users.id              │
│     action          VARCHAR(50)  NOT NULL (CREATE/UPDATE/DELETE)  │
│     resource_type   VARCHAR(100) NOT NULL (ASSET/EMPLOYEE/etc.)   │
│     resource_id     UUID         NOT NULL                         │
│     details         JSONB                                         │
│     performed_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()           │
└──────────────────────────────────────────────────────────────────┘
```

## Relationships Summary

| Relationship | Type | Constraint |
|---|---|---|
| asset_categories → assets | One-to-Many | assets.category_id NOT NULL |
| employees → allocations | One-to-Many | allocations.employee_id NOT NULL |
| assets → allocations | One-to-Many | allocations.asset_id NOT NULL |
| users → allocations (assigned_by) | One-to-Many | allocations.assigned_by_user_id NOT NULL |
| users → allocations (returned_by) | One-to-Many | allocations.returned_by_user_id NULLABLE |
| users → audit_logs | One-to-Many | audit_logs.user_id NOT NULL |

## Database Indexes

```sql
-- Performance indexes
CREATE INDEX idx_assets_status         ON assets(status);
CREATE INDEX idx_assets_category_id    ON assets(category_id);
CREATE INDEX idx_assets_asset_tag      ON assets(asset_tag);
CREATE INDEX idx_allocations_asset_id  ON allocations(asset_id);
CREATE INDEX idx_allocations_employee  ON allocations(employee_id);
CREATE INDEX idx_allocations_status    ON allocations(status);
CREATE INDEX idx_allocations_assigned  ON allocations(assigned_at DESC);
CREATE INDEX idx_employees_email       ON employees(email);
CREATE INDEX idx_employees_status      ON employees(status);
CREATE INDEX idx_audit_logs_resource   ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_user       ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_performed  ON audit_logs(performed_at DESC);
```

## Constraints Summary

```sql
-- Check constraints
ALTER TABLE assets       ADD CONSTRAINT chk_asset_status
  CHECK (status IN ('AVAILABLE','ASSIGNED','UNDER_MAINTENANCE','RETIRED'));

ALTER TABLE employees    ADD CONSTRAINT chk_employee_status
  CHECK (status IN ('ACTIVE','INACTIVE'));

ALTER TABLE allocations  ADD CONSTRAINT chk_alloc_status
  CHECK (status IN ('ACTIVE','CLOSED'));

ALTER TABLE allocations  ADD CONSTRAINT chk_return_after_assign
  CHECK (returned_at IS NULL OR returned_at >= assigned_at);

ALTER TABLE users        ADD CONSTRAINT chk_user_role
  CHECK (role IN ('ADMIN','MANAGER'));
```
