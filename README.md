# Inventa POS — Point of Sale for Businesses

A full-stack, multi-store and multi-branch **Point of Sale (POS)** platform built with **Spring Boot 3.5** (Java 17+ / MySQL 8) and **React 19 + Vite 7** (Tailwind CSS v4, Redux Toolkit, Radix UI, Lenis).

Inventa POS streamlines checkout billing, real-time branch inventory synchronization, customer loyalty, subscription plans, and role-based operations for **Super Admins**, **Store Admins**, **Branch Managers**, and **Cashiers**.

---

## Screenshots

### Landing Page & Interactive Counter Preview (Light Mode)
![Inventa POS Landing Hero](./docs/screenshots/landing-hero-light.png)

### Interactive Product Demo (Dark Mode)
![Inventa POS Interactive Demo in Dark Mode](./docs/screenshots/landing-demo-dark.png)

### Authentication
![Inventa POS Login Page](./docs/screenshots/login-page.png)

### Super Admin Dashboard
![Inventa POS Super Admin Dashboard](./docs/screenshots/super-admin-dashboard.png)

---

## Key Features

- **Fast Billing & Checkout**: Interactive counter terminal with live SKU/product search, cart quantity controls, automatic 18% GST calculation, hold/resume bills, and UPI / Card / Cash payment support.
- **Multi-Store & Multi-Branch Management**: Centralized onboarding and management of stores, branches, and store-wide catalogs.
- **Real-Time Inventory Tracking**: Branch-level stock quantities, low-stock and out-of-stock status indicators, and inventory consistency checks.
- **Role-Based Access Control (RBAC)**:
  - **Super Admin** (`ROLE_ADMIN`): Store approvals, subscription plans, platform-wide KPIs, and settings.
  - **Store Admin** (`ROLE_STORE_ADMIN`): Store configuration, branch creation, catalog, and store analytics.
  - **Branch Manager** (`ROLE_STORE_MANAGER`): Branch inventory, staff shifts, orders, and branch analytics.
  - **Cashier** (`ROLE_BRANCH_CASHIER`): POS terminal checkout, customer lookup, and shift reports.
- **Analytics & Reporting**: Daily/weekly/monthly sales overviews, store registration trends, and category breakdowns.
- **Modern UI & Smooth UX**:
  - Light & Dark theme support across all sections.
  - Lenis smooth scrolling with automatic `prefers-reduced-motion` support.
  - Responsive desktop and mobile navigation.

---

## User Flow by Role

```mermaid
flowchart TD
    Start(["Visitor / User"]) --> Landing["Landing Page (/)"]
    Landing -->|"New Business"| Onboarding["Store Onboarding (/auth/onboarding)"]
    Onboarding --> PendingApproval["Store Created (PENDING)"]
    PendingApproval --> SuperAdminReview

    Landing -->|"Existing User"| Login["Sign In (/auth/login)"]
    Login --> RoleCheck{"Role Routing"}

    %% Super Admin Flow
    RoleCheck -->|"ROLE_ADMIN"| SuperAdmin["Super Admin Dashboard (/super-admin)"]
    SuperAdmin --> SuperAdminReview["Review Pending Store Requests"]
    SuperAdminReview -->|"Approve / Block"| StoreList["Manage All Stores & Subscriptions"]
    StoreList --> PlatformStats["Platform KPIs & Registration Analytics"]

    %% Store Admin Flow
    RoleCheck -->|"ROLE_STORE_ADMIN"| StoreAdmin["Store Dashboard (/store)"]
    StoreAdmin --> Branches["Create & Manage Branches"]
    StoreAdmin --> Catalog["Manage Products & Categories"]
    StoreAdmin --> StoreStaff["Assign Branch Managers & Staff"]
    Branches --> StoreAnalytics["Store-Wide Sales & Reports"]

    %% Branch Manager Flow
    RoleCheck -->|"ROLE_STORE_MANAGER"| BranchMgr["Branch Dashboard (/branch)"]
    BranchMgr --> Inventory["Manage Branch Inventory & Low Stock"]
    BranchMgr --> BranchCashiers["Manage Branch Cashiers & Shifts"]
    BranchMgr --> BranchOrders["Track Branch Orders & Refunds"]

    %% Cashier Flow
    RoleCheck -->|"ROLE_BRANCH_CASHIER"| Cashier["Cashier POS Terminal (/cashier)"]
    Cashier --> AddItems["Search / Scan Products into Cart"]
    AddItems --> Customer["Attach Customer & Loyalty Points"]
    Customer --> Checkout["Calculate 18% GST & Pay (UPI / Card / Cash)"]
    Checkout --> Receipt["Generate Receipt & Update Inventory"]
```

---

## Tech Stack

### Backend (`POS---System-main`)
- **Framework**: Spring Boot `3.5.3` (Web, Data JPA, Security, Validation, Mail)
- **Language**: Java `17` (compatible with JDK 17+)
- **Database**: MySQL `8.0`
- **Auth**: JWT (`jjwt 0.12.6`) + BCrypt password encoding
- **Payments**: Razorpay Java SDK (`1.4.8`) & Stripe Java SDK (`28.3.1`)
- **Build Tool**: Maven (`mvnw` / `mvnw.cmd`)

### Frontend (`POS---System-frontend-main`)
- **Framework**: React `19` + Vite `7`
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`) & React Redux
- **Routing**: React Router `v7`
- **Styling & UI**: Tailwind CSS `v4`, Radix UI primitives, Lucide Icons, `tw-animate-css`
- **Charts & PDF**: Recharts, `@react-pdf/renderer`
- **Smooth Scroll**: Lenis (`lenis`)

---

## Project Structure

```text
POS System/
├── POS---System-main/                # Spring Boot backend API (port 5000)
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   └── src/
│       ├── main/java/com/zosh/       # Controllers, services, entities, repositories, security, seeders
│       ├── main/resources/
│       │   ├── application.yml       # Spring Boot configuration
│       │   └── docker-compose.yml    # Optional MySQL + app container setup
│       └── test/                     # JUnit 5 & Mockito unit/context tests
│
├── POS---System-frontend-main/       # React + Vite frontend (port 5173)
│   ├── package.json
│   ├── vite.config.js                # Dev proxy (/api, /auth, /onboarding, /users -> :5000)
│   └── src/
│       ├── hooks/                    # useLenis, useReveal, auth hooks
│       ├── pages/                    # Landing, Auth, SuperAdmin, Store, BranchManager, Cashier
│       ├── Redux Toolkit/            # Slices & async thunks
│       └── routes/                   # Role-guarded route definitions
│
├── scripts/
│   ├── seed-demo-data.ps1            # Windows script to load ~30 sample demo records
│   └── seed-demo-data.sh             # macOS/Linux script to load ~30 sample demo records
│
└── docs/
    └── screenshots/                  # Application screenshots
```

---

## Local Setup & Running

### Prerequisites
- **Java 17+**
- **Node.js 20+** & **npm**
- **MySQL 8.0** running on `localhost:3306`

### 1. Database Setup
Create the `pos` database in MySQL:
```sql
CREATE DATABASE IF NOT EXISTS pos;
```

### 2. Start the Backend (`http://localhost:5000`)
Set your MySQL credentials (defaults in `application.yml` are `root` / `root` on `localhost:3306/pos`) and run Maven:

**PowerShell (Windows):**
```powershell
cd "POS---System-main"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**
```bash
cd POS---System-main
DB_USERNAME=root DB_PASSWORD=your_mysql_password ./mvnw spring-boot:run
```

### 3. Start the Frontend (`http://localhost:5173`)
```bash
cd POS---System-frontend-main
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser. Vite automatically proxies `/api`, `/auth`, `/onboarding`, and `/users` requests to `http://localhost:5000`.

---

## Sample Demo Data (Opt-In Script)

> **Clean by Default:** When you clone this repository and start the application normally, **no sample business data is pre-loaded** (only the default Super Admin account is initialized).
>
> To populate **~30 sample demo records** just for experiencing the dashboards, analytics, inventory, and checkout flows, run the provided demo seed script:

### Run the Demo Data Script

**Windows (PowerShell):**
```powershell
.\scripts\seed-demo-data.ps1 -DbUsername root -DbPassword your_mysql_password
```

**macOS / Linux:**
```bash
chmod +x scripts/seed-demo-data.sh
DB_USERNAME=root DB_PASSWORD=your_mysql_password ./scripts/seed-demo-data.sh
```

*(You can also pass `--app.seed-demo=true` when starting the Spring Boot backend directly. Seeding is idempotent via scenario key `demo:compact-30:v1`, so running it multiple times will not duplicate records.)*

### What the Script Inserts (~30 Records)
- **2 Demo Stores** (`Demo Retail 1`, `Demo Retail 2`)
- **3 Branches** across the demo stores
- **10 Products** with categories and branch-level inventory quantities
- **6 Customers** with loyalty/purchase history
- **8 Orders** (spanning the last 14 days) + sample shift reports & refund
- **10 Role-Based Users** (Super Admin, Store Admins, Branch Managers, Cashiers)

### Login Credentials
- **Super Admin (`ROLE_ADMIN`)** *(always initialized)*: `hawlaaevant@gmail.com` / `12345678`
- **Store Admin (`ROLE_STORE_ADMIN`)** *(after running demo script)*: `demo.store.admin.1@seed.local` / `12345678` (and `demo.store.admin.2@seed.local`)
- **Branch Manager (`ROLE_STORE_MANAGER`)** *(after running demo script)*: `bm1@seed.local` / `12345678` (through `bm3@seed.local`)
- **Demo Cashier (`ROLE_BRANCH_CASHIER`)** *(after running demo script)*: `cashier@gmail.com` / `12345678` (or `cashier.1.1@seed.local` / `12345678`)

---

## Testing & Verification

### Backend Tests
```powershell
cd "POS---System-main"
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd test
```

### Frontend Lint & Production Build
```bash
cd POS---System-frontend-main
npm run lint
npm run build
```
