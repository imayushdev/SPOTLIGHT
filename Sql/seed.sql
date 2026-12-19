-- ==========================================
-- BookMyShow Sample Seed Data (Strictly Schema-Compliant)
-- ==========================================

USE BookMyShow;

-- 1. Seed Movies (Includes `is_active` as bit(1))
INSERT INTO `movies` (`id`, `certificate`, `duration_time`, `genre`, `language`, `title`, `trailer_url`, `description`, `is_active`, `poster_url`) VALUES
(1, 'UA', 169, 'Sci-Fi/Adventure', 'English', 'Interstellar', 'https://youtube.com', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity''s survival.', b'1', 'https://tmdb.org'),
(2, 'UA', 148, 'Action/Sci-Fi', 'English', 'Inception', 'https://youtube.com', 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.', b'1', 'https://tmdb.org'),
(3, 'UA', 180, 'Action/Drama', 'Hindi', 'Jawan', 'https://youtube.com', 'A high-octane action thriller outlining the emotional journey of a man set to rectify the wrongs in society.', b'1', 'https://tmdb.org');

-- 2. Seed Theaters
INSERT INTO `theaters` (`id`, `address`, `city`, `name`) VALUES
(1, 'Ambience Mall, Vasant Kunj', 'New Delhi', 'PVR Director''s Cut'),
(2, 'Sector 18, Gautam Buddha Nagar', 'Noida', 'INOX Megaplex');

-- 3. Seed Shows (Includes `version = 0` for Optimistic Locking & `active = b'1'`)
INSERT INTO `shows` (`id`, `total_seats`, `active`, `available_seats`, `ends_at`, `starts_at`, `ticket_price`, `version`, `movie_id`, `theater_id`) VALUES
(1, 10, b'1', 10, DATE_ADD(NOW(), INTERVAL 1 DAY) + INTERVAL 3 HOUR, DATE_ADD(NOW(), INTERVAL 1 DAY), 350.00, 0, 1, 1),
(2, 10, b'1', 10, DATE_ADD(NOW(), INTERVAL 1 DAY) + INTERVAL 6 HOUR, DATE_ADD(NOW(), INTERVAL 1 DAY) + INTERVAL 3 HOUR, 420.00, 0, 2, 1),
(3, 10, b'1', 10, DATE_ADD(NOW(), INTERVAL 2 DAY) + INTERVAL 3 HOUR, DATE_ADD(NOW(), INTERVAL 2 DAY), 280.00, 0, 3, 2);

-- 4. Seed Show Seats for Show 1 (Includes `reserve = b'0'` and unique `(show_id, seat_label)`)
INSERT INTO `show_seats` (`reserve`, `seat_label`, `show_id`) VALUES
(b'0', 'A1', 1),
(b'0', 'A2', 1),
(b'0', 'A3', 1),
(b'0', 'A4', 1),
(b'0', 'A5', 1),
(b'0', 'B1', 1),
(b'0', 'B2', 1),
(b'0', 'B3', 1),
(b'0', 'B4', 1),
(b'0', 'B5', 1);
