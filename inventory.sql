-- I-paste sa phpMyAdmin > kaieden_frostique > SQL tab
CREATE TABLE IF NOT EXISTS stock_movements (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    product_id    INT NULL,
    product_name  VARCHAR(255) NOT NULL,
    movement_type ENUM('IN','OUT') NOT NULL,
    quantity      INT NOT NULL,
    stock_after   INT NOT NULL,
    reason        VARCHAR(60) NOT NULL,
    note          VARCHAR(255) NULL,
    order_number  VARCHAR(50) NULL,
    created_by    VARCHAR(255) NULL,
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_product (product_id),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
