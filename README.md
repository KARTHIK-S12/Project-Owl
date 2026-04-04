# ⚡ OWL Media Charge — EV Charging Platform

> India's Peer-to-Peer EV Charging Network  
> A Full Stack Web Application | Spring Boot + MySQL + HTML/CSS/JS

---

## 📋 Table of Contents
1. [Project Overview](#overview)
2. [Technologies Used](#technologies)
3. [Project Structure](#structure)
4. [Database Setup](#database)
5. [Backend Setup](#backend)
6. [Frontend Setup](#frontend)
7. [API Endpoints](#api)
8. [Features](#features)
9. [How to Run](#run)

---

## 📖 Overview <a name="overview"></a>

OWL Media Charge is a **peer-to-peer EV charging platform** where:
- **Charger Owners** can list their private EV chargers for rent
- **EV Travelers** can search nearby chargers, book a slot, and pay

---

## 🛠️ Technologies Used <a name="technologies"></a>

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | HTML5, CSS3, JavaScript, Bootstrap |
| Backend    | Java 17, Spring Boot 3.2          |
| Database   | MySQL 8.x                         |
| ORM        | Spring Data JPA / Hibernate       |
| Security   | Spring Security, BCrypt           |
| Build Tool | Maven                             |

---

## 📁 Project Structure <a name="structure"></a>

```
owl-media-charge/
│
├── frontend/
│   ├── index.html          ← Landing page
│   ├── register.html       ← User registration
│   ├── login.html          ← Login page
│   ├── search.html         ← Search chargers
│   ├── booking.html        ← Book a charger slot
│   ├── dashboard.html      ← Charger owner dashboard
│   ├── css/
│   │   └── style.css       ← All styles
│   └── js/
│       └── main.js         ← All JavaScript logic
│
├── backend/
│   ├── pom.xml             ← Maven dependencies
│   └── src/main/java/com/owlmedia/owlcharge/
│       ├── OwlChargeApplication.java       ← Main class
│       ├── model/
│       │   ├── User.java
│       │   ├── Charger.java
│       │   └── Booking.java
│       ├── repository/
│       │   ├── UserRepository.java
│       │   ├── ChargerRepository.java
│       │   └── BookingRepository.java
│       ├── controller/
│       │   ├── UserController.java
│       │   ├── ChargerController.java
│       │   └── BookingController.java
│       └── config/
│           └── SecurityConfig.java
│
└── database/
    └── schema.sql          ← DB creation + seed data
```

---

## 🗄️ Database Setup <a name="database"></a>

### Step 1 — Install MySQL 8.x
Download from: https://dev.mysql.com/downloads/installer/

### Step 2 — Create the database and tables

Open MySQL Workbench or terminal and run:

```sql
mysql -u root -p < database/schema.sql
```

Or paste the contents of `database/schema.sql` into MySQL Workbench and execute.

### Step 3 — Update credentials in backend config

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Database Tables

**users**
| Column     | Type         | Description              |
|------------|--------------|--------------------------|
| id         | INT (PK)     | Auto-increment           |
| name       | VARCHAR(100) | Full name                |
| email      | VARCHAR(150) | Unique, login email      |
| password   | VARCHAR(255) | BCrypt hashed            |
| phone      | VARCHAR(15)  | Mobile number            |
| role       | VARCHAR(20)  | user / owner / both      |

**chargers**
| Column         | Type         | Description              |
|----------------|--------------|--------------------------|
| id             | INT (PK)     | Auto-increment           |
| owner_id       | INT (FK)     | References users.id      |
| location       | VARCHAR(255) | Full address             |
| price_per_hour | INT          | Price in ₹               |
| charger_type   | VARCHAR(80)  | Fast / Level 2 / DC Fast |
| availability   | VARCHAR(120) | Timing info              |
| active         | BOOLEAN      | Soft delete flag         |

**bookings**
| Column       | Type        | Description                |
|--------------|-------------|----------------------------|
| id           | INT (PK)    | Auto-increment             |
| user_id      | INT (FK)    | References users.id        |
| charger_id   | INT (FK)    | References chargers.id     |
| booking_time | VARCHAR(50) | Date & time of slot        |
| amount       | INT         | Total payment in ₹         |
| status       | VARCHAR(20) | CONFIRMED/COMPLETED/CANCELLED |

---

## ⚙️ Backend Setup <a name="backend"></a>

### Requirements
- Java 17+
- Maven 3.8+
- MySQL 8.x running locally

### Steps

```bash
# 1. Navigate to backend folder
cd owl-media-charge/backend

# 2. Build the project
mvn clean install

# 3. Run the Spring Boot application
mvn spring-boot:run
```

Backend will start at: **http://localhost:8080**

---

## 🌐 Frontend Setup <a name="frontend"></a>

The frontend is pure HTML/CSS/JS — no build tools needed.

### Option A — Open directly in browser
Double-click `frontend/index.html`

### Option B — Use VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

> **Note:** The frontend connects to `http://localhost:8080/api` for all API calls.  
> Make sure the Spring Boot backend is running before testing forms.

---

## 📡 API Endpoints <a name="api"></a>

### Users
| Method | Endpoint               | Description       |
|--------|------------------------|-------------------|
| POST   | /api/users/register    | Register new user |
| POST   | /api/users/login       | Login             |
| GET    | /api/users/{id}        | Get user by ID    |

### Chargers
| Method | Endpoint                        | Description            |
|--------|---------------------------------|------------------------|
| GET    | /api/chargers                   | All active chargers    |
| GET    | /api/chargers/{id}              | Get charger by ID      |
| GET    | /api/chargers/search?location=  | Search by location     |
| GET    | /api/chargers/owner/{ownerId}   | Chargers by owner      |
| POST   | /api/chargers                   | Add new charger        |
| PUT    | /api/chargers/{id}              | Update charger         |
| DELETE | /api/chargers/{id}              | Remove charger         |

### Bookings
| Method | Endpoint                        | Description            |
|--------|---------------------------------|------------------------|
| GET    | /api/bookings                   | All bookings           |
| GET    | /api/bookings/user/{userId}     | Bookings by user       |
| GET    | /api/bookings/charger/{id}      | Bookings by charger    |
| POST   | /api/bookings                   | Create booking         |
| PUT    | /api/bookings/{id}/status       | Update booking status  |
| DELETE | /api/bookings/{id}              | Cancel booking         |

---

## ✅ Features <a name="features"></a>

- **User Registration & Login** — Secure BCrypt password hashing
- **Charger Owner Dashboard** — Add, edit, remove charging stations
- **Search Chargers** — Filter by location and charger type
- **Booking System** — Select date, time, duration; auto-calculate total
- **Payment Summary** — Transparent ₹/hr pricing
- **Responsive Design** — Mobile-friendly UI

---

## ▶️ How to Run (Quick Start) <a name="run"></a>

```bash
# Terminal 1 — Start MySQL and run schema
mysql -u root -p < database/schema.sql

# Terminal 2 — Start Spring Boot backend
cd backend && mvn spring-boot:run

# Terminal 3 — Open frontend
# Open frontend/index.html in your browser
# Or use VS Code Live Server
```

### Test Login Credentials (from seed data)
| Email               | Password    | Role  |
|---------------------|-------------|-------|
| rahul@example.com   | password123 | both  |
| priya@example.com   | password123 | owner |
| sneha@example.com   | password123 | user  |

---

## 🚀 Future Improvements

- Google Maps API integration for real-time nearby charger search
- Razorpay / UPI online payment gateway
- JWT-based authentication for secure sessions
- Mobile app (Android/iOS using React Native)
- Real-time charger availability tracking
- Rating and review system for chargers

---

## 👨‍💻 Built By
**OWL Media** — EV Charging Platform  
Made for India's Green Mobility Revolution 🌿⚡
