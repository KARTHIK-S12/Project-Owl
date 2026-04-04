-- =============================================
-- OWL MEDIA CHARGE — FIXED Database Schema
-- =============================================

CREATE DATABASE IF NOT EXISTS owlcharge_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE owlcharge_db;

-- Drop old tables cleanly
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS chargers;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

-- Users table (BIGINT to match Spring Boot JPA)
CREATE TABLE users (
    id            BIGINT PRIMARY KEY AUTO_INCREMENT,
    name          VARCHAR(100)  NOT NULL,
    email         VARCHAR(150)  NOT NULL UNIQUE,
    password      VARCHAR(255)  NOT NULL,
    phone         VARCHAR(15),
    role          VARCHAR(20)   DEFAULT 'user',
    created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- Chargers table
CREATE TABLE chargers (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    owner_id        BIGINT        NOT NULL,
    location        VARCHAR(255)  NOT NULL,
    price_per_hour  INT           NOT NULL,
    charger_type    VARCHAR(80),
    availability    VARCHAR(120),
    notes           VARCHAR(500),
    active          BOOLEAN       DEFAULT TRUE,
    created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Bookings table
CREATE TABLE bookings (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id         BIGINT        NOT NULL,
    charger_id      BIGINT        NOT NULL,
    booking_time    VARCHAR(50),
    amount          INT           NOT NULL,
    status          VARCHAR(20)   DEFAULT 'CONFIRMED',
    created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (charger_id) REFERENCES chargers(id) ON DELETE CASCADE
);

-- Sample Users (password for all = "password123")
INSERT INTO users (name, email, password, phone, role) VALUES
('Rahul Sharma',  'rahul@example.com',  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', '9876543210', 'both'),
('Priya Mehta',   'priya@example.com',  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', '9123456780', 'owner'),
('Arjun Nair',    'arjun@example.com',  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', '8012345678', 'owner'),
('Sneha Iyer',    'sneha@example.com',  '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', '7098765432', 'user'),
('Vikram Singh',  'vikram@example.com', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', '9988776655', 'both');

-- Sample Chargers
INSERT INTO chargers (owner_id, location, price_per_hour, charger_type, availability, notes) VALUES
(1, 'Bandra West, Mumbai - 400050',      50, 'Fast Charger', '8AM - 10PM', 'Ring bell at Gate 2.'),
(2, 'Koramangala, Bengaluru - 560034',   45, 'Level 2',      'All Day',    'Open compound.'),
(3, 'Jubilee Hills, Hyderabad - 500033', 60, 'DC Fast',      '9AM - 9PM',  'Call before arriving.'),
(1, 'Andheri East, Mumbai - 400069',     30, 'Level 2',      '24/7',       'Society basement parking.'),
(5, 'Sector 18, Noida - 201301',         55, 'Fast Charger', '7AM - 11PM', 'Near metro exit 4.');

-- Sample Bookings
INSERT INTO bookings (user_id, charger_id, booking_time, amount, status) VALUES
(4, 1, '2025-03-20 10:00', 100, 'COMPLETED'),
(4, 3, '2025-03-21 14:00',  60, 'COMPLETED'),
(5, 2, '2025-03-22 09:00',  90, 'CONFIRMED');

-- Verify
SELECT 'Tables created successfully!' AS Result;
SELECT COUNT(*) AS TotalUsers    FROM users;
SELECT COUNT(*) AS TotalChargers FROM chargers;
SELECT COUNT(*) AS TotalBookings FROM bookings;
