-- Paste this in phpMyAdmin > kaieden_frostique > SQL tab (run once only)
ALTER TABLE orders
    ADD COLUMN contact_number VARCHAR(20) NULL AFTER suffix;
