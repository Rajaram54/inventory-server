-- Begin transaction
BEGIN;

-- Create uom_master table if it doesn't exist
CREATE TABLE IF NOT EXISTS inventory.uom_master (
    uom_id BIGSERIAL PRIMARY KEY,
    uom_code VARCHAR(20) UNIQUE NOT NULL,  -- e.g. PCS, KG, LTR
    uom_name VARCHAR(100) NOT NULL,        -- e.g. Pieces, Kilograms, Liters
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Commit transaction
COMMIT;
