-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 25, 2026 at 07:19 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kaieden_frostique`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `admin_id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`admin_id`, `email`, `password`, `created_at`) VALUES
(1, 'kaiedenfrost@gmail.com', '$2y$10$/bmsoCzCwVfaL35VG9vl1OzZGYzuhDWibr4M5M1Q2EJOkAA.Oeqoa', '2026-11-20 15:11:54');

-- --------------------------------------------------------

--
-- Table structure for table `customer`
--

CREATE TABLE `customer` (
  `id` int(11) NOT NULL,
  `customer_name` varchar(100) NOT NULL,
  `contact_number` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_number` varchar(50) NOT NULL,
  `customer_id` int(11) DEFAULT NULL,
  `customer_name` varchar(100) NOT NULL,
  `order_notes` text DEFAULT NULL,
  `items` longtext NOT NULL,
  `total` decimal(10,2) NOT NULL DEFAULT 0.00,
  `downpayment_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `balance_amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `order_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` varchar(30) NOT NULL DEFAULT 'Pending',
  `street` varchar(255) DEFAULT NULL,
  `unit` varchar(100) DEFAULT NULL,
  `delivery_instruction` text DEFAULT NULL,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `payment_method` varchar(20) NOT NULL DEFAULT 'Cash',
  `gcash_reference` varchar(50) DEFAULT NULL,
  `payment_status` varchar(30) NOT NULL DEFAULT 'Unpaid',
  `ip_address` varchar(45) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `middle_name` varchar(100) DEFAULT NULL,
  `suffix` varchar(20) DEFAULT NULL,
  `contact_number` varchar(20) DEFAULT NULL,
  `archived` tinyint(1) NOT NULL DEFAULT 0,
  `archived_at` datetime DEFAULT NULL,
  `receipt_path` varchar(255) DEFAULT NULL,
  `approval_status` varchar(20) NOT NULL DEFAULT 'Approved',
  `approved_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `order_number`, `customer_id`, `customer_name`, `order_notes`, `items`, `total`, `downpayment_amount`, `balance_amount`, `order_date`, `status`, `street`, `unit`, `delivery_instruction`, `latitude`, `longitude`, `payment_method`, `gcash_reference`, `payment_status`, `ip_address`, `last_name`, `first_name`, `middle_name`, `suffix`, `contact_number`, `archived`, `archived_at`, `receipt_path`, `approval_status`, `approved_at`) VALUES
(53, 'KF-1795485239906', NULL, 'hus', '', '[{\"id\":\"CAKE-1795485223538\",\"type\":\"Ready-Made Cake\",\"name\":\"Mango Graham\",\"image\":\"mango graham.jpg\",\"flavor\":\"Mango\",\"size\":\"8-inch\",\"topping\":\"Mango\",\"price\":850,\"quantity\":1}]', 850.00, 0.00, 0.00, '2026-11-24 01:53:59', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', NULL, 'Paid', NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-11-24 11:29:20', NULL, 'Approved', NULL),
(54, 'KF-1795485256726', NULL, 'hhus', '', '[{\"id\":\"CAKE-1795485248648\",\"type\":\"Ready-Made Cake\",\"name\":\"Birthday Special Caramel Cake\",\"image\":\"caramel.jpg\",\"flavor\":\"Caramel\",\"size\":\"8-inch\",\"topping\":\"Sprinkles\",\"price\":1000,\"quantity\":1}]', 1000.00, 0.00, 0.00, '2026-11-24 01:54:16', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', NULL, 'Paid', NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-11-24 11:29:20', NULL, 'Approved', NULL),
(55, 'KF-1795485589280', NULL, 'maika', 'nothing', '[{\"id\":\"CAKE-1795485551070\",\"type\":\"Ready-Made Cake\",\"name\":\"Mango Graham\",\"image\":\"mango graham.jpg\",\"flavor\":\"Mango\",\"size\":\"8-inch\",\"topping\":\"Mango\",\"price\":850,\"quantity\":2},{\"id\":\"CAKE-1795485556121\",\"type\":\"Ready-Made Cake\",\"name\":\"Tiramisu Cake\",\"image\":\"tiramisu.jpg\",\"flavor\":\"Tiramisu\",\"size\":\"8-inch\",\"topping\":\"Frost\",\"price\":900,\"quantity\":1},{\"id\":\"CAKE-1795485557876\",\"type\":\"Ready-Made Cake\",\"name\":\"Vanilla Bliss\",\"image\":\"vanilla.jpg\",\"flavor\":\"Vanilla\",\"size\":\"6-inch\",\"topping\":\"Pearls\",\"price\":750,\"quantity\":1}]', 3350.00, 0.00, 0.00, '2026-11-24 01:59:49', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', NULL, 'Paid', NULL, NULL, NULL, NULL, NULL, NULL, 1, '2026-11-24 12:25:47', NULL, 'Approved', NULL),
(56, 'KF-1795492020241', NULL, 'policarpio, denmart M.', '', '[{\"id\":\"CAKE-1795491755434\",\"type\":\"Ready-Made Cake\",\"name\":\"Vanilla Bliss\",\"image\":\"vanilla.jpg\",\"flavor\":\"Vanilla\",\"size\":\"6-inch\",\"topping\":\"Pearls\",\"price\":750,\"quantity\":1},{\"id\":\"CAKE-1795491761713\",\"type\":\"Ready-Made Cake\",\"name\":\"Mango Graham\",\"image\":\"mango graham.jpg\",\"flavor\":\"Mango\",\"size\":\"8-inch\",\"topping\":\"Mango\",\"price\":850,\"quantity\":1}]', 1600.00, 0.00, 0.00, '2026-11-24 03:47:00', 'Cancelled', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'GCash', '5343464564574574576', 'For Verification', NULL, 'policarpio', 'denmart', 'M.', '', NULL, 1, '2026-11-24 11:47:21', NULL, 'Approved', NULL),
(57, 'KF-1795493876499', NULL, 'policarpio, denmart M. Jr.', '', '[{\"id\":\"CAKE-1795493847103\",\"type\":\"Ready-Made Cake\",\"name\":\"Vanilla Bliss\",\"image\":\"vanilla.jpg\",\"flavor\":\"Vanilla\",\"size\":\"6-inch\",\"topping\":\"Pearls\",\"price\":750,\"stock\":30,\"quantity\":10}]', 7500.00, 0.00, 0.00, '2026-11-24 04:17:56', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', NULL, 'Paid', NULL, 'policarpio', 'denmart', 'M.', 'Jr.', NULL, 1, '2026-11-24 12:25:45', NULL, 'Approved', NULL),
(58, 'KF-1795495183947', NULL, 'Villaluz, Maika', '', '[{\"id\":\"CAKE-1795495150355\",\"type\":\"Ready-Made Cake\",\"name\":\"Brazo De Mercedes\",\"image\":\"brazo de mercedes.jpg\",\"flavor\":\"Yema\",\"size\":\"8-inch\",\"topping\":\"White Frost\",\"price\":950,\"stock\":1,\"quantity\":1}]', 950.00, 0.00, 0.00, '2026-11-24 04:39:43', 'Pending', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'GCash', '363463463', 'For Verification', NULL, 'Villaluz', 'Maika', '', '', NULL, 0, NULL, NULL, 'Approved', NULL),
(59, 'KF-1795495224806', NULL, 'dfdfhd, dfydfyf I.', '', '[{\"id\":\"CAKE-1795495199423\",\"type\":\"Ready-Made Cake\",\"name\":\"Tiramisu Cake\",\"image\":\"tiramisu.jpg\",\"flavor\":\"Tiramisu\",\"size\":\"8-inch\",\"topping\":\"Frost\",\"price\":900,\"stock\":3,\"quantity\":1}]', 900.00, 0.00, 0.00, '2026-11-24 04:40:24', 'Pending', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', NULL, 'Unpaid', NULL, 'dfdfhd', 'dfydfyf', 'I.', '', NULL, 0, NULL, NULL, 'Approved', NULL),
(60, 'KF-1795496801758', NULL, 'Villaluz, Maika M.', '', '[{\"id\":\"CAKE-1795496089034\",\"type\":\"Ready-Made Cake\",\"name\":\"Mango Graham\",\"image\":\"mango graham.jpg\",\"flavor\":\"Mango\",\"size\":\"8-inch\",\"topping\":\"Mango\",\"price\":850,\"stock\":2,\"quantity\":2}]', 1700.00, 850.00, 850.00, '2026-11-24 05:06:41', 'Pending', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'GCash', '563634636', 'Downpayment Paid', NULL, 'Villaluz', 'Maika', 'M.', '', NULL, 0, NULL, 'receipts/receipt_1795496801_4eb63018.png', 'Approved', '2026-11-24 13:07:20'),
(61, 'KF-1795497877498', NULL, 'policarpio, denmart M.', '', '[{\"id\":\"CAKE-1795496893837\",\"type\":\"Ready-Made Cake\",\"name\":\"Birthday Special Caramel Cake\",\"image\":\"caramel.jpg\",\"flavor\":\"Caramel\",\"size\":\"8-inch\",\"topping\":\"Sprinkles\",\"price\":1000,\"stock\":5,\"quantity\":1}]', 1000.00, 500.00, 500.00, '2026-11-24 05:24:37', 'Pending', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', '5343464564574574576', 'Downpayment Paid', NULL, 'policarpio', 'denmart', 'M.', '', NULL, 0, NULL, 'receipts/receipt_1795497877_501c0e2e.png', 'Approved', '2026-11-25 14:17:30'),
(62, 'KF-1795497956141', NULL, 'dfdfhd, dfydfyf I.', '', '[{\"id\":\"CAKE-1795497933287\",\"type\":\"Ready-Made Cake\",\"name\":\"Tiramisu Cake\",\"image\":\"tiramisu.jpg\",\"flavor\":\"Tiramisu\",\"size\":\"8-inch\",\"topping\":\"Frost\",\"price\":900,\"stock\":2,\"quantity\":1}]', 900.00, 450.00, 450.00, '2026-11-24 05:25:56', 'Pending', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', '24235235', 'Downpayment Paid', NULL, 'dfdfhd', 'dfydfyf', 'I.', '', NULL, 0, NULL, 'receipts/receipt_1795497956_9a8a3d3c.png', 'Approved', '2026-11-25 14:17:32'),
(63, 'KF-1795498606807', NULL, 'policarps, denz M.', '', '[{\"id\":\"CAKE-1795498328515\",\"type\":\"Ready-Made Cake\",\"name\":\"Blueberry Cheesecake\",\"image\":\"blueberry cheesecake.jpg\",\"flavor\":\"Blueberry\",\"size\":\"8-inch\",\"topping\":\"Cheesecake\",\"price\":900,\"stock\":5,\"quantity\":3}]', 2700.00, 1350.00, 1350.00, '2026-11-24 05:36:46', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', '', 'Paid', NULL, 'policarps', 'denz', 'M.', '', '09552879658', 1, '2026-11-25 14:16:34', 'receipts/receipt_1795498606_fcf92abf.png', 'Approved', '2026-11-25 14:16:27'),
(64, 'KF-1795500025212', NULL, 'magpantay, athea B.', '', '[{\"id\":\"CAKE-1795499924998\",\"type\":\"Ready-Made Cake\",\"name\":\"Mango Graham\",\"image\":\"mango graham.jpg\",\"flavor\":\"Mango\",\"size\":\"8-inch\",\"topping\":\"Mango\",\"price\":850,\"stock\":5,\"quantity\":1}]', 850.00, 425.00, 425.00, '2026-11-24 06:00:25', 'Completed', 'MacArthur Highway, Meycauayan, Bulacan', '', '', 14.7350112, 120.9612321, 'Cash', '', 'Paid', NULL, 'magpantay', 'athea', 'B.', '', '09995619978', 1, '2026-11-25 14:16:23', 'receipts/receipt_1795500025_78b3393a.png', 'Approved', '2026-11-24 14:01:00');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(100) NOT NULL DEFAULT '',
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `product_name`, `quantity`, `price`) VALUES
(40, 53, 1, 'Mango Graham', 1, 850.00),
(41, 54, 6, 'Birthday Special Caramel Cake', 1, 1000.00),
(42, 55, 1, 'Mango Graham', 2, 850.00),
(43, 55, 2, 'Tiramisu Cake', 1, 900.00),
(44, 55, 3, 'Vanilla Bliss', 1, 750.00),
(45, 56, 3, 'Vanilla Bliss', 1, 750.00),
(46, 56, 1, 'Mango Graham', 1, 850.00),
(47, 57, 3, 'Vanilla Bliss', 10, 750.00),
(48, 58, 4, 'Brazo De Mercedes', 1, 950.00),
(49, 59, 2, 'Tiramisu Cake', 1, 900.00),
(50, 60, 1, 'Mango Graham', 2, 850.00),
(51, 61, 6, 'Birthday Special Caramel Cake', 1, 1000.00),
(52, 62, 2, 'Tiramisu Cake', 1, 900.00),
(53, 63, 5, 'Blueberry Cheesecake', 3, 900.00),
(54, 64, 1, 'Mango Graham', 1, 850.00);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `type` varchar(50) NOT NULL,
  `flavor` varchar(100) DEFAULT NULL,
  `size` varchar(50) DEFAULT NULL,
  `topping` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `image` text DEFAULT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'Available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `stock` int(11) NOT NULL DEFAULT 10
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `type`, `flavor`, `size`, `topping`, `description`, `price`, `image`, `status`, `created_at`, `stock`) VALUES
(1, 'Mango Graham', 'Ready-Made', 'Mango', '8-inch', 'Mango', NULL, 850.00, 'mango graham.jpg', 'Available', '2026-11-19 19:08:47', 4),
(2, 'Tiramisu Cake', 'Ready-Made', 'Tiramisu', '8-inch', 'Frost', NULL, 900.00, 'tiramisu.jpg', 'Available', '2026-11-19 19:08:47', 1),
(3, 'Vanilla Bliss', 'Ready-Made', 'Vanilla', '6-inch', 'Pearls', NULL, 750.00, 'vanilla.jpg', 'Available', '2026-11-19 19:08:47', 5),
(4, 'Brazo De Mercedes', 'Ready-Made', 'Yema', '8-inch', 'White Frost', NULL, 950.00, 'brazo de mercedes.jpg', 'Available', '2026-11-19 19:08:47', 4),
(5, 'Blueberry Cheesecake', 'Ready-Made', 'Blueberry', '8-inch', 'Cheesecake', NULL, 900.00, 'blueberry cheesecake.jpg', 'Available', '2026-11-19 19:08:47', 2),
(6, 'Birthday Special Caramel Cake', 'Ready-Made', 'Caramel', '8-inch', 'Sprinkles', NULL, 1000.00, 'caramel.jpg', 'Available', '2026-11-19 19:08:47', 4),
(7, 'UBE Lecheplan Cake', 'Ready-Made', 'Ube', '8-inch', 'Leche Flan', NULL, 850.00, 'ube lecheplan.jpg', 'Available', '2026-11-19 19:08:47', 5),
(8, 'Chocolate Overload', 'Ready-Made', 'Chocolate', '8-inch', 'Chocolate Sprinkles', NULL, 950.00, 'chocolate overload.jpg', 'Available', '2026-11-19 19:08:47', 0),
(9, 'The Classic Sansrival', 'Ready-Made', 'Caramel', '8-inch', 'Sprinkles', NULL, 900.00, 'classic sansrival.jpg', 'Available', '2026-11-19 19:08:47', 10),
(10, 'Special Matcha Cake', 'Ready-Made', 'Matcha', '8-inch', 'Sprinkles', NULL, 1000.00, 'matcha.jpg', 'Available', '2026-11-19 19:08:47', 10),
(11, 'Mocha Cake', 'Ready-Made', 'Mocha', '8-inch', 'Sprinkles', NULL, 700.00, 'mocha.jpg', 'Available', '2026-11-19 19:08:47', 10),
(12, 'Pistachio Cake', 'Ready-Made', 'Pistachio', '8-inch', 'Sprinkles', NULL, 850.00, 'pistacio.jpg', 'Available', '2026-11-19 19:08:47', 10);

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `staff_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `last_name` varchar(100) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `middle_name` varchar(100) DEFAULT NULL,
  `suffix` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`staff_id`, `full_name`, `email`, `password`, `created_at`, `last_name`, `first_name`, `middle_name`, `suffix`) VALUES
(3, 'denmartpolicarpio', 'denmart@gmail.com', '$2y$10$EwvzaFUlMu/4gfG7fv1lMOioZD6hkhpG.vtsEhkTEkwMLcC9iIGbO', '2026-11-19 18:27:51', NULL, NULL, NULL, NULL),
(6, 'maika', 'maika@gmail.com', '$2y$10$PxMRKmBBcOe/05Nx7KR2we/b8bQpad.ao0W0T33xOUYsbeLt0RlXC', '2026-11-19 18:50:26', NULL, NULL, NULL, NULL),
(7, 'aeia', 'aeia@gmail.com', '$2y$10$rD.Tud2T1GU1mktJDzsh2eGFCOBr2XW.waZkg6cenkr/CVxNQV5C6', '2026-11-20 12:24:26', NULL, NULL, NULL, NULL),
(8, 'athea', 'athea@gmail.com', '$2y$10$Fp6e92Qjvx62mFyY2nmX/ez2aQzDD6Iu7aveganzefUCt1k1vOVA.', '2026-11-24 01:46:48', NULL, NULL, NULL, NULL),
(9, 'policarpio, denmart mipa', 'den@gmail.com', '$2y$10$QpRgj6jf9TB9AZi9kmkBBecocmS5q7S1gIylDWbkMTL3CbF7Q8h.e', '2026-11-24 04:19:02', 'policarpio', 'denmart', 'mipa', '');

-- --------------------------------------------------------

--
-- Table structure for table `stock_movements`
--

CREATE TABLE `stock_movements` (
  `id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(255) NOT NULL,
  `movement_type` enum('IN','OUT') NOT NULL,
  `quantity` int(11) NOT NULL,
  `stock_after` int(11) NOT NULL,
  `reason` varchar(60) NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  `order_number` varchar(50) DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stock_movements`
--

INSERT INTO `stock_movements` (`id`, `product_id`, `product_name`, `movement_type`, `quantity`, `stock_after`, `reason`, `note`, `order_number`, `created_by`, `created_at`) VALUES
(1, 1, 'Mango Graham', 'IN', 12212, 12222, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:10:49'),
(2, 3, 'Vanilla Bliss', 'IN', 20, 30, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:17:00'),
(3, 3, 'Vanilla Bliss', 'OUT', 10, 20, 'Online order', NULL, 'KF-1795493876499', 'customer', '2026-11-24 04:17:56'),
(4, 4, 'Brazo De Mercedes', 'OUT', 9, 1, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:24:06'),
(5, 1, 'Mango Graham', 'OUT', 1222, 11000, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:08'),
(6, 1, 'Mango Graham', 'IN', 11000, 22000, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:14'),
(7, 1, 'Mango Graham', 'OUT', 22000, 0, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:23'),
(8, 1, 'Mango Graham', 'IN', 5, 5, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:30'),
(9, 2, 'Tiramisu Cake', 'IN', 3, 13, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:33'),
(10, 2, 'Tiramisu Cake', 'OUT', 10, 3, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:39'),
(11, 3, 'Vanilla Bliss', 'OUT', 15, 5, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:44'),
(12, 5, 'Blueberry Cheesecake', 'OUT', 5, 5, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:50'),
(13, 6, 'Birthday Special Caramel Cake', 'OUT', 5, 5, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:54'),
(14, 7, 'UBE Lecheplan Cake', 'OUT', 5, 5, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:26:58'),
(15, 8, 'Chocolate Overload', 'OUT', 5, 5, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:27:00'),
(16, 8, 'Chocolate Overload', 'OUT', 5, 0, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:27:04'),
(17, 1, 'Mango Graham', 'OUT', 5, 0, 'Walk-in sale', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 04:27:39'),
(18, 4, 'Brazo De Mercedes', 'OUT', 1, 0, 'Online order', NULL, 'KF-1795495183947', 'customer', '2026-11-24 04:39:43'),
(19, 2, 'Tiramisu Cake', 'OUT', 1, 2, 'Online order', NULL, 'KF-1795495224806', 'customer', '2026-11-24 04:40:24'),
(20, 1, 'Mango Graham', 'IN', 2, 2, 'Restock', '', NULL, 'staff: maika@gmail.com', '2026-11-24 04:41:10'),
(21, 1, 'Mango Graham', 'OUT', 2, 0, 'Online order', NULL, 'KF-1795496801758', 'customer', '2026-11-24 05:06:41'),
(22, 6, 'Birthday Special Caramel Cake', 'OUT', 1, 4, 'Online order', NULL, 'KF-1795497877498', 'customer', '2026-11-24 05:24:37'),
(23, 2, 'Tiramisu Cake', 'OUT', 1, 1, 'Online order', NULL, 'KF-1795497956141', 'customer', '2026-11-24 05:25:56'),
(24, 5, 'Blueberry Cheesecake', 'OUT', 3, 2, 'Online order', NULL, 'KF-1795498606807', 'customer', '2026-11-24 05:36:46'),
(25, 1, 'Mango Graham', 'IN', 5, 5, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 05:37:28'),
(26, 4, 'Brazo De Mercedes', 'IN', 4, 4, 'Restock', '', NULL, 'kaiedenfrost@gmail.com', '2026-11-24 05:37:32'),
(27, 1, 'Mango Graham', 'OUT', 1, 4, 'Online order', NULL, 'KF-1795500025212', 'customer', '2026-11-24 06:00:25');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`admin_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `customer`
--
ALTER TABLE `customer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_number` (`order_number`),
  ADD KEY `fk_orders_customer` (`customer_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_orderitems_order` (`order_id`),
  ADD KEY `fk_orderitems_product` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`staff_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `stock_movements`
--
ALTER TABLE `stock_movements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_product` (`product_id`),
  ADD KEY `idx_created` (`created_at`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `customer`
--
ALTER TABLE `customer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `staff_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `stock_movements`
--
ALTER TABLE `stock_movements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_customer` FOREIGN KEY (`customer_id`) REFERENCES `customer` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `fk_orderitems_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_orderitems_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
