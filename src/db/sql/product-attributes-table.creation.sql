DO $$
BEGIN

CREATE TABLE IF NOT EXISTS inventory.attributes (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    code            VARCHAR(50) NOT NULL UNIQUE,
    data_type       VARCHAR(20) NOT NULL CHECK (data_type IN ('number', 'text', 'boolean')),
    unit_type       VARCHAR(20),
    is_multi_value  BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory.product_attributes (
    attribute_id BIGSERIAL PRIMARY KEY,
    product_id BIGINT REFERENCES inventory.products(product_id) ON DELETE CASCADE,
    attribute_name VARCHAR(50) NOT NULL,   -- 'weight', 'length', 'volume'
    attribute_value NUMERIC(12, 3) NOT NULL,
    attribute_uom VARCHAR(20),             -- 'kg', 'cm', 'litre'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
END $$;
