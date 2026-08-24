# UI Mockups — Asset Management System

All screens use Material UI v5 components with a light theme, primary color `#1976d2` (MUI default blue), and a persistent left-side navigation drawer.

---

## Layout Shell

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ╔═══╗  Asset Management System           [Admin User ▾]  [🔔]  [Logout]│
│  ╚═══╝                                                                   │
├────────────┬────────────────────────────────────────────────────────────┤
│            │                                                             │
│ 🏠 Dashboard│                   MAIN CONTENT AREA                        │
│            │                                                             │
│ 👥 Employees│                                                             │
│            │                                                             │
│ 📦 Assets  │                                                             │
│            │                                                             │
│ 🔗 Assign  │                                                             │
│            │                                                             │
│ 📋 History │                                                             │
│            │                                                             │
│ ⚙️  Admin   │                                                             │
│   Categories│                                                            │
│   Users    │                                                             │
│   Audit Log│                                                             │
│            │                                                             │
└────────────┴────────────────────────────────────────────────────────────┘
```

---

## Screen 1: Dashboard

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Dashboard                                                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐        │
│  │Total Assets│  │ Available  │  │  Assigned  │  │Maintenance │        │
│  │    248     │  │    142     │  │    89      │  │    12      │        │
│  │ 📦 blue    │  │  ✅ green  │  │  🔵 teal   │  │  🟡 amber  │        │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘        │
│                                                                          │
│  ┌────────────┐  ┌────────────┐                                         │
│  │  Retired   │  │  Active    │                                         │
│  │     5      │  │ Employees  │                                         │
│  │  🔴 red    │  │    78      │                                         │
│  └────────────┘  └────────────┘                                         │
│                                                                          │
│  ┌───────────────────────────────────┐  ┌──────────────────────────────┐│
│  │   Assets by Category (Bar Chart)  │  │  Status Distribution (Pie)  ││
│  │                                   │  │                              ││
│  │  Electronics ████████████  120    │  │    ● Available  57%          ││
│  │  Furniture   ████████      80     │  │    ● Assigned   36%          ││
│  │  Software    █████         50     │  │    ● Maint.      5%          ││
│  │  Other       ██            20     │  │    ● Retired     2%          ││
│  │                                   │  │                              ││
│  └───────────────────────────────────┘  └──────────────────────────────┘│
│                                                                          │
│  ┌───────────────────────────────────┐  ┌──────────────────────────────┐│
│  │   Recently Assigned (top 5)       │  │  Overdue Returns (top 5)    ││
│  │                                   │  │                              ││
│  │  Asset       Employee  Date       │  │  Asset        Employee  Days ││
│  │  LAPTOP-042  Jane Doe  2025-07-01 │  │  PHONE-012    Bob Smith  +5  ││
│  │  PHONE-088   J. Smith  2025-07-01 │  │  LAPTOP-039   A. Jones  +3  ││
│  │  MONITOR-011 A. Jones  2025-06-30 │  │  MONITOR-007  K. Patel  +1  ││
│  │  ...                              │  │  ...                        ││
│  └───────────────────────────────────┘  └──────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Screen 2: Employee List

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Employees                                           [+ Add Employee]    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Filter: [Department ▾] [Status ▾]    🔍 [Search by name or email...]   │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │  #  │  Name          │ Email             │ Dept      │ Status │ ⚙️ │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │  1  │ Jane Doe       │ jane@company.com  │ IT        │ ●Active│Edit│ │
│  │  2  │ John Smith     │ john@company.com  │ Finance   │ ●Active│Edit│ │
│  │  3  │ Alice Johnson  │ alice@company.com │ HR        │ ○Inact.│Edit│ │
│  │  4  │ Bob Williams   │ bob@company.com   │ IT        │ ●Active│Edit│ │
│  │  ...│ ...            │ ...               │ ...       │ ...    │ ...│ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │                                        Rows per page: 10 ▾  1-10/78│ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Add / Edit Employee Modal

```
┌──────────────────────────────────────────────────────┐
│  Add Employee                                    [✕]  │
├──────────────────────────────────────────────────────┤
│                                                       │
│  Full Name *                                          │
│  ┌────────────────────────────────────────────────┐  │
│  │ Jane Doe                                       │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│  Email Address *                                      │
│  ┌────────────────────────────────────────────────┐  │
│  │ jane.doe@company.com                           │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│  Department *           Job Title *                   │
│  ┌───────────────────┐  ┌───────────────────────┐    │
│  │ IT              ▾ │  │ Software Engineer     │    │
│  └───────────────────┘  └───────────────────────┘    │
│                                                       │
│  Phone Number                                         │
│  ┌────────────────────────────────────────────────┐  │
│  │ +1 555-0100                                    │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│                           [Cancel]  [Save Employee]   │
└──────────────────────────────────────────────────────┘
```

---

## Screen 3: Asset List

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Assets                                               [+ Add Asset]      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Category: [All ▾]   Status: [All ▾]   🔍 [Search tag, name, serial...]  │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ Tag        │ Name          │ Category    │ Status        │ Date  │⚙️│ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ LAPTOP-042 │ Dell XPS 15   │ Electronics │ ✅ Available  │ 2024  │ •│ │
│  │ PHONE-088  │ iPhone 14 Pro │ Electronics │ 🔵 Assigned   │ 2023  │ •│ │
│  │ MON-011    │ LG 27" 4K     │ Electronics │ 🟡 Maintenance│ 2022  │ •│ │
│  │ CHAIR-005  │ Ergonomic Pro │ Furniture   │ ✅ Available  │ 2021  │ •│ │
│  │ LIC-101    │ Adobe CC      │ Software    │ 🔴 Retired    │ 2020  │ •│ │
│  │ ...        │ ...           │ ...         │ ...           │ ...   │ •│ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │                                       Rows per page: 10 ▾  1-10/248│ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  Action menu (⚙️) options for AVAILABLE asset:                           │
│    [Edit] [Assign] [Set Maintenance] [Retire]                            │
│                                                                          │
│  Action menu (⚙️) options for ASSIGNED asset:                            │
│    [Edit] [Return Asset] [View History]                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Add / Edit Asset Modal

```
┌────────────────────────────────────────────────────────────┐
│  Add Asset                                             [✕]  │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Asset Tag *                    Name *                      │
│  ┌─────────────────────┐  ┌──────────────────────────┐     │
│  │ LAPTOP-043          │  │ Dell XPS 15              │     │
│  └─────────────────────┘  └──────────────────────────┘     │
│                                                             │
│  Category *                     Serial Number              │
│  ┌──────────────────────────┐  ┌──────────────────────┐    │
│  │ Electronics           ▾  │  │ SN-ABCDE123          │    │
│  └──────────────────────────┘  └──────────────────────┘    │
│                                                             │
│  Manufacturer              Model                            │
│  ┌──────────────────┐  ┌──────────────────────────────┐    │
│  │ Dell             │  │ XPS 15 9530                  │    │
│  └──────────────────┘  └──────────────────────────────┘    │
│                                                             │
│  Purchase Date *           Purchase Cost                    │
│  ┌──────────────────┐  ┌──────────────────────────────┐    │
│  │ 📅 2025-07-01    │  │ $ 1,599.00                   │    │
│  └──────────────────┘  └──────────────────────────────┘    │
│                                                             │
│  Warranty Expiry                                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 📅 2028-07-01                                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Description                                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 15-inch laptop with OLED display                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│                               [Cancel]  [Save Asset]        │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 4: Assign Asset Dialog

```
┌────────────────────────────────────────────────────────────┐
│  Assign Asset: LAPTOP-043 (Dell XPS 15)                [✕] │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Assign To (Employee) *                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 🔍 Search employee...                                │  │
│  │ ──────────────────────────────────────────────────── │  │
│  │   Jane Doe — IT Department                           │  │
│  │   John Smith — Finance                               │  │
│  │   Bob Williams — IT Department                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Assignment Date *          Expected Return Date            │
│  ┌──────────────────┐  ┌──────────────────────────────┐    │
│  │ 📅 2025-07-02    │  │ 📅 Optional...               │    │
│  └──────────────────┘  └──────────────────────────────┘    │
│                                                             │
│                             [Cancel]  [Assign Asset]        │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 5: Return Asset Dialog

```
┌────────────────────────────────────────────────────────────┐
│  Return Asset: PHONE-088 (iPhone 14 Pro)               [✕] │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Currently assigned to: John Smith (Finance)               │
│  Assigned on: 2025-01-15                                    │
│                                                             │
│  Return Date *                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ 📅 2025-07-02                                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Condition Note (optional, max 500 chars)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Minor scratch on back cover.                         │  │
│  │                                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│  characters: 29/500                                         │
│                                                             │
│                          [Cancel]  [Confirm Return]         │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 6: Allocation History

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Allocation History                                                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  From: [📅 2025-01-01]  To: [📅 2025-07-02]                             │
│  Status: [All ▾]   Department: [All ▾]                                   │
│                                                [🔄 Reset]  [🔍 Apply]    │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │ Asset Tag  │ Asset Name    │ Employee      │ Dept  │ Assigned  │Ret│⚙│ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ LAPTOP-042 │ Dell XPS 15   │ Jane Doe      │ IT    │ 2025-01-10│ - │👁│ │
│  │ PHONE-088  │ iPhone 14 Pro │ John Smith    │ Fin.  │ 2025-01-15│ - │👁│ │
│  │ MON-011    │ LG 27" 4K     │ Alice Johnson │ HR    │ 2024-11-01│2025│👁│ │
│  │ CHAIR-005  │ Ergonomic Pro │ Bob Williams  │ IT    │ 2024-09-15│2024│👁│ │
│  │ ...        │ ...           │ ...           │ ...   │ ...       │...│ │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │                                      Rows per page: 20 ▾  1-20/312│ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Allocation Detail Modal

```
┌────────────────────────────────────────────────────────────┐
│  Allocation Details                                    [✕]  │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Allocation ID:   3fa85f64-5717-4562-b3fc-2c963f66afa6     │
│  Status:          🔵 ACTIVE                                 │
│                                                             │
│  ── Asset ─────────────────────────────────────────────    │
│  Tag:             LAPTOP-042                                │
│  Name:            Dell XPS 15                               │
│  Category:        Electronics                               │
│                                                             │
│  ── Employee ──────────────────────────────────────────    │
│  Name:            Jane Doe                                  │
│  Department:      IT                                        │
│  Email:           jane@company.com                          │
│                                                             │
│  ── Allocation ────────────────────────────────────────    │
│  Assigned At:     2025-01-10 09:30 UTC                      │
│  Expected Return: 2025-07-10                                │
│  Returned At:     —                                         │
│  Assigned By:     admin@company.com                         │
│  Returned By:     —                                         │
│  Condition Note:  —                                         │
│                                                             │
│                                             [Close]         │
└────────────────────────────────────────────────────────────┘
```

---

## Screen 7: Login Page

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│                                                                          │
│               ┌────────────────────────────────────────┐                │
│               │                                        │                │
│               │        📦 Asset Management             │                │
│               │              System                    │                │
│               │                                        │                │
│               │  Username                              │                │
│               │  ┌──────────────────────────────────┐  │                │
│               │  │ admin@company.com                 │  │                │
│               │  └──────────────────────────────────┘  │                │
│               │                                        │                │
│               │  Password                              │                │
│               │  ┌──────────────────────────────────┐  │                │
│               │  │ ••••••••••••              👁      │  │                │
│               │  └──────────────────────────────────┘  │                │
│               │                                        │                │
│               │  ┌──────────────────────────────────┐  │                │
│               │  │          Sign In                  │  │                │
│               │  └──────────────────────────────────┘  │                │
│               │                                        │                │
│               └────────────────────────────────────────┘                │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Component Color Reference

| State / Status | Color | MUI Chip Variant |
|---|---|---|
| AVAILABLE | `success` (#2e7d32 green) | `<Chip color="success">` |
| ASSIGNED | `primary` (#1976d2 blue) | `<Chip color="primary">` |
| UNDER_MAINTENANCE | `warning` (#e65100 orange) | `<Chip color="warning">` |
| RETIRED | `error` (#c62828 red) | `<Chip color="error">` |
| ACTIVE (employee) | `success` | `<Chip color="success">` |
| INACTIVE (employee) | `default` | `<Chip color="default">` |
| ACTIVE (allocation) | `primary` | `<Chip color="primary">` |
| CLOSED (allocation) | `default` | `<Chip color="default">` |

## Frontend Route Structure

```
/login                      → LoginPage
/dashboard                  → DashboardPage
/employees                  → EmployeeListPage
/employees/:id              → EmployeeDetailPage (future)
/assets                     → AssetListPage
/assets/:id                 → AssetDetailPage (future)
/allocations                → AllocationHistoryPage
/admin/categories           → CategoryManagementPage
/admin/users                → UserManagementPage
/admin/audit                → AuditLogPage
```
