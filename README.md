<div align="center">

# 🏨 Hotel Reservation System

### Full-Stack Cloud-Native Microservices Platform for Modern Hospitality Management

[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Spring Cloud Gateway](https://img.shields.io/badge/Spring_Cloud_Gateway-6DB33F?style=for-the-badge&logo=spring&logoColor=white)](https://spring.io/projects/spring-cloud-gateway)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Maven](https://img.shields.io/badge/Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)](https://maven.apache.org/)

<p align="center">
  A scalable, domain-driven hotel booking and administration ecosystem powered by <b>Spring Boot Microservices</b>, unified behind a <b>Spring Cloud API Gateway</b>, backed by isolated <b>MySQL</b> databases, and paired with a responsive <b>React</b> single-page application.
</p>

[Architecture](#-system-architecture) •
[Key Features](#-key-features) •
[Tech Stack](#-technology-stack) •
[Microservices & APIs](#-microservices--api-endpoints) •
[Getting Started](#-getting-started)

</div>

---

## 🌟 Overview

**Hotel Reservation System** delivers a seamless end-to-end digital hospitality experience—from browsing curated rooms and checking real-time date availability to completing checkout and managing hotel operations through a dedicated executive dashboard.

Designed around **microservices best practices**, each core business capability (**Users**, **Rooms**, **Reservations**, and **Payments**) runs as an independently deployable Spring Boot service with its own dedicated database schema, communicating seamlessly through RESTful contracts and a unified API Gateway entry point.

---

## ✨ Key Features

### 🛎️ Guest Experience
- **Interactive Showcase Landing Page** — Welcoming hero banner, value propositions, hospitality statistics, and interactive tabbed resort amenities (*Spa & Wellness, Modern Gym, Infinity Pool, Fine Dining*).
- **Dynamic Room Catalog** — Browse available room categories with imagery, descriptions, and nightly rates fetched live through the API Gateway.
- **Smart Booking Engine** — Automatic date-overlap validation prevents double bookings, verifies user and room records across services, and dynamically calculates stay duration (`nights`) and total pricing.
- **Multi-Option Checkout Flow** — Streamlined payment experience supporting **Mastercard**, **Visa**, and **PayPal**, complete with trip summaries, duplicate-payment protection, and automatic booking confirmation.
- **Personal Reservation Hub** — Dedicated `My Reservations` portal allowing guests to track booking statuses (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`) and complete pending payments in one click.

### 🛡️ Role-Based Admin Control Center
- **Live Executive Dashboard** — Real-time KPI cards displaying total registered users, room inventory, total reservations, and live status breakdowns (*Completed, Pending, Cancelled*).
- **Room Inventory Management** — Full CRUD interface with modal forms, instant keyword filtering, pricing updates, image management, and room availability states (`available`, `unavailable`, `maintenance`).
- **Reservation Operations** — Searchable booking ledger with inline editing for check-in/check-out dates, pricing adjustments, and lifecycle status transitions.
- **User & Role Administration** — Comprehensive directory with instant search by username or email, profile updates, and role assignment (`USER`, `ADMIN`, `MANAGER`).

---

## 🏗️ System Architecture

The platform implements the **API Gateway** and **Database-per-Service** patterns. All client traffic enters through **Spring Cloud Gateway** (`:8080`), which handles centralized CORS policies and path rewriting before routing requests to downstream services.

```mermaid
flowchart TB
    subgraph Client["💻 Frontend Layer"]
        UI["React SPA (React Router • Axios • Bootstrap 5) — :5173"]
    end

    subgraph Edge["🌐 Edge & Routing Layer"]
        GW["API Gateway (Spring Cloud Gateway MVC) — :8080"]
    end

    subgraph Services["⚙️ Core Domain Microservices"]
        US["User Service — :8081"]
        RS["Room Service — :8082"]
        RES["Reservation Service — :8083"]
        PS["Payment Service — :8084"]
    end

    subgraph Data["🗄️ Isolated Persistence Layer (MySQL)"]
        DB_U[("user DB")]
        DB_R[("room DB")]
        DB_RES[("reservation DB")]
        DB_P[("payment DB")]
    end

    UI -->|"REST /api/*"| GW
    GW -->|"/api/users/**"| US
    GW -->|"/api/rooms/**"| RS
    GW -->|"/api/reservations/**"| RES
    GW -->|"/api/payments/**"| PS

    RES -.->|"Validate User"| US
    RES -.->|"Fetch Room & Rate"| RS
    PS -.->|"Verify & Async Confirm"| RES

    US --> DB_U
    RS --> DB_R
    RES --> DB_RES
    PS --> DB_P
```

### 🔄 End-to-End Booking & Async Payment Workflow

```mermaid
sequenceDiagram
    actor Guest
    participant SPA as React Frontend
    participant GW as API Gateway (:8080)
    participant RES as Reservation Service (:8083)
    participant US as User Service (:8081)
    participant RS as Room Service (:8082)
    participant PS as Payment Service (:8084)

    Guest->>SPA: Select room & check-in/check-out dates
    SPA->>GW: POST /api/reservations/create
    GW->>RES: POST /reservation/create
    RES->>US: GET /user/{userId} (Validate guest)
    RES->>RS: GET /room/{roomId} (Fetch nightly rate)
    RES->>RES: Verify date availability & compute total price
    RES-->>SPA: Reservation created (Status: PENDING)

    Guest->>SPA: Choose payment method & confirm checkout
    SPA->>GW: POST /api/payments/create
    GW->>PS: POST /payment/create
    PS->>RES: GET /reservation/{id} (Verify unpaid status)
    PS-->>SPA: Payment accepted & queued
    PS-)RES: Async PUT /reservation/confirm/{id}
    RES->>RES: Update status to CONFIRMED
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, React Router DOM, Axios, Bootstrap 5, Custom Modern CSS3 |
| **API Gateway** | Java 17, Spring Boot, Spring Cloud Gateway MVC, Spring Boot Actuator, Centralized CORS Filter |
| **Microservices** | Java 17, Spring Boot, Spring Web MVC, Spring Data JPA, Hibernate ORM, `RestTemplate`, `@Async` Processing |
| **Database** | MySQL 8.x (4 isolated service schemas with automated Hibernate DDL schema sync) |
| **Build & Tooling** | Apache Maven (`mvnw` wrapper included in every service), Spring Boot DevTools |

---

## 🔌 Microservices & API Endpoints

### Service Port & Routing Matrix

| Service | Port | Gateway Route Prefix | Internal Path | MySQL Schema | Core Responsibility |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **API Gateway** | `8080` | `/api/**` | — | — | Unified entry point, path rewriting & CORS management |
| **User Service** | `8081` | `/api/users/**` | `/user/**` | `user` | Registration, authentication, user profiles & roles |
| **Room Service** | `8082` | `/api/rooms/**` | `/room/**` | `room` | Room catalog, pricing, imagery & availability state |
| **Reservation Service** | `8083` | `/api/reservations/**` | `/reservation/**` | `reservation` | Date conflict detection, price calculation & booking lifecycle |
| **Payment Service** | `8084` | `/api/payments/**` | `/payment/**` | `payment` | Checkout validation, duplicate guard & async confirmation |

<details>
<summary><b>📖 View Complete REST API Reference (via API Gateway <code>http://localhost:8080</code>)</b></summary>

<br>

#### 👤 User Service (`/api/users`)
| Method | Gateway Endpoint | Description |
| :---: | :--- | :--- |
| `POST` | `/api/users/register` | Register a new customer account |
| `POST` | `/api/users/login` | Authenticate user and return profile with role |
| `POST` | `/api/users/add` | Create a new user record |
| `GET` | `/api/users/all` | Retrieve all users |
| `GET` | `/api/users/{id}` | Retrieve user details by ID |
| `PUT` | `/api/users/update/{id}` | Update user profile and role |
| `DELETE` | `/api/users/delete/{id}` | Remove a user account |

#### 🛏️ Room Service (`/api/rooms`)
| Method | Gateway Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/rooms/all` | List all hotel rooms |
| `GET` | `/api/rooms/{id}` | Fetch single room details by ID |
| `POST` | `/api/rooms/add` | Add a new room to inventory |
| `PUT` | `/api/rooms/update/{id}` | Update room type, pricing, description, status, or images |
| `DELETE` | `/api/rooms/delete/{id}` | Delete a room from inventory |

#### 📅 Reservation Service (`/api/reservations`)
| Method | Gateway Endpoint | Description |
| :---: | :--- | :--- |
| `POST` | `/api/reservations/create` | Validate availability, calculate total cost, and create booking |
| `GET` | `/api/reservations/all` | Retrieve all reservations |
| `GET` | `/api/reservations/{id}` | Get reservation details by ID |
| `GET` | `/api/reservations/user/{userId}` | Get all reservations for a specific guest |
| `GET` | `/api/reservations/room/{roomId}` | Get all reservations for a specific room |
| `PUT` | `/api/reservations/update/{id}` | Modify dates, room assignment, or reservation status |
| `PUT` | `/api/reservations/confirm/{id}` | Mark a reservation as `CONFIRMED` |
| `DELETE` | `/api/reservations/delete/{id}` | Cancel/delete a reservation |

#### 💳 Payment Service (`/api/payments`)
| Method | Gateway Endpoint | Description |
| :---: | :--- | :--- |
| `POST` | `/api/payments/create` | Process reservation payment and trigger confirmation |
| `GET` | `/api/payments/status/{id}` | Check payment transaction status by ID |
| `GET` | `/api/payments/all` | Retrieve complete payment history |

</details>

---

## 📂 Project Structure

```text
Hotel_Reserv/
├── api-gateway/                     # Spring Cloud Gateway MVC (:8080) & global CORS config
├── user_service/user/               # Guest authentication, profiles & role management (:8081)
├── room_service/rooms/              # Room catalog, rates & multi-image storage (:8082)
├── reservation_service/reservation/ # Availability engine, stay calculation & bookings (:8083)
├── payment_service/                 # Async payment processing & booking confirmation (:8084)
└── Hotel-Reservation_Frontend/      # React SPA (Guest portal + Admin dashboard suite)
    ├── components/                  # Responsive Navbar & Footer
    └── pages/                       # Home, Rooms, Reservation, Payment, MyReservations & Admin views
```

---

## 🚀 Getting Started

### Prerequisites
- **Java JDK 17+**
- **MySQL Server 8.0+**
- **Node.js 18+** & **npm**

### 1. Initialize MySQL Databases
Open your MySQL client and create the four dedicated microservice schemas (tables are generated automatically by Hibernate on startup):

```sql
CREATE DATABASE user;
CREATE DATABASE room;
CREATE DATABASE reservation;
CREATE DATABASE payment;
```

> **Tip:** Update `spring.datasource.username` and `spring.datasource.password` in each service's `src/main/resources/application.properties` to match your local MySQL credentials.

### 2. Launch the Backend Microservices
Each backend service includes the Maven Wrapper (`mvnw` / `mvnw.cmd`), so no separate Maven installation is required. Start each service in its own terminal:

```bash
# 1. API Gateway (Port 8080)
cd api-gateway
./mvnw spring-boot:run

# 2. User Service (Port 8081)
cd user_service/user
./mvnw spring-boot:run

# 3. Room Service (Port 8082)
cd room_service/rooms
./mvnw spring-boot:run

# 4. Reservation Service (Port 8083)
cd reservation_service/reservation
./mvnw spring-boot:run

# 5. Payment Service (Port 8084)
cd payment_service
./mvnw spring-boot:run
```

### 3. Launch the React Frontend
```bash
cd Hotel-Reservation_Frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser to explore the platform!

---

<div align="center">
  <b>Built with ☕ Java, 🌱 Spring Boot Microservices & ⚛️ React</b>
</div>
