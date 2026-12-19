-- ==========================================
-- BookMyShow Database Schema (MySQL / TiDB)
-- ==========================================

CREATE DATABASE IF NOT EXISTS BookMyShow;
USE BookMyShow;

-- 1. Customers Table
CREATE TABLE IF NOT EXISTS `customers` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(200) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `phone_no` varchar(20) NOT NULL,
  `role` enum('ROLE_ADMIN','ROLE_USER') DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_phoneNo` (`phone_no`),
  UNIQUE KEY `uk_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 2. Movies Table
CREATE TABLE IF NOT EXISTS `movies` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `certificate` varchar(255) DEFAULT NULL,
  `duration_time` int DEFAULT NULL,
  `genre` varchar(255) DEFAULT NULL,
  `language` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `trailer_url` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `is_active` bit(1) NOT NULL,
  `poster_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_movies` (`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 3. Theaters Table
CREATE TABLE IF NOT EXISTS `theaters` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 4. Shows Table (Includes Optimistic Locking `version` column)
CREATE TABLE IF NOT EXISTS `shows` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `total_seats` int NOT NULL,
  `active` bit(1) NOT NULL,
  `available_seats` int NOT NULL,
  `ends_at` datetime(6) DEFAULT NULL,
  `starts_at` datetime(6) DEFAULT NULL,
  `ticket_price` decimal(38,2) DEFAULT NULL,
  `version` bigint NOT NULL,
  `movie_id` bigint NOT NULL,
  `theater_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_shows_movie_starts` (`movie_id`, `starts_at`, `active`),
  KEY `idx_shows_theater_starts` (`theater_id`, `starts_at`),
  CONSTRAINT `fk_shows_movie` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`),
  CONSTRAINT `fk_shows_theater` FOREIGN KEY (`theater_id`) REFERENCES `theaters` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 5. Show Seats Table
CREATE TABLE IF NOT EXISTS `show_seats` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `reserve` bit(1) NOT NULL,
  `seat_label` varchar(255) DEFAULT NULL,
  `show_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_show_seat` (`show_id`, `seat_label`),
  KEY `idx_show_seats_show_id` (`show_id`),
  CONSTRAINT `fk_show_seats_show` FOREIGN KEY (`show_id`) REFERENCES `shows` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 6. Bookings Table
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booked_at` datetime(6) DEFAULT NULL,
  `customer_email` varchar(255) DEFAULT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `customer_phone` varchar(255) DEFAULT NULL,
  `status` enum('CANCELLED','CONFIRMED') DEFAULT NULL,
  `total_amount` decimal(38,2) DEFAULT NULL,
  `customer_id` bigint DEFAULT NULL,
  `show_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_bookings_customer` (`customer_id`),
  KEY `fk_bookings_show` (`show_id`),
  CONSTRAINT `fk_bookings_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`),
  CONSTRAINT `fk_bookings_show` FOREIGN KEY (`show_id`) REFERENCES `shows` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- 7. Booking Seats Table
CREATE TABLE IF NOT EXISTS `booking_seats` (
  `booking_id` bigint NOT NULL,
  `seat_label` varchar(255) NOT NULL,
  KEY `fk_booking_seats_booking` (`booking_id`),
  CONSTRAINT `fk_booking_seats_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
