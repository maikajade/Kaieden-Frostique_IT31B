-- I-paste sa phpMyAdmin > kaieden_frostique > SQL tab (isang beses lang)
ALTER TABLE orders
    MODIFY payment_status VARCHAR(30) NOT NULL DEFAULT 'Unpaid',
    ADD COLUMN downpayment_amount DECIMAL(10,2) NOT NULL DEFAULT 0 AFTER total,
    ADD COLUMN balance_amount     DECIMAL(10,2) NOT NULL DEFAULT 0 AFTER downpayment_amount,
    ADD COLUMN receipt_path       VARCHAR(255) NULL,
    ADD COLUMN approval_status    VARCHAR(20) NOT NULL DEFAULT 'Approved',
    ADD COLUMN approved_at        DATETIME NULL;

-- Ang mga lumang order ay 'Approved' na (default), kaya hindi sila maiipit.
-- Ang mga bagong order ay papasok bilang 'Pending Approval' galing sa save_order.php.
