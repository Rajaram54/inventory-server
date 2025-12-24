-- =========================================================
-- Create schema (replace `inventory` with your own name)
-- =========================================================
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.schemata 
        WHERE schema_name = 'inventory'
    ) THEN
        EXECUTE 'CREATE SCHEMA inventory';
    END IF;
END $$;

-- ================================
-- Begin transaction for table creation
-- ================================
BEGIN;

-- categories
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.categories (
        category_id BIGSERIAL PRIMARY KEY,              -- Primary Key
        category_name VARCHAR(100) NOT NULL UNIQUE,            -- Category name with unique constraint
        description TEXT,                               -- Category description
        created_at TIMESTAMPTZ DEFAULT NOW(),           -- Creation timestamp
        updated_at TIMESTAMPTZ DEFAULT NOW()            -- Last updated timestamp
    );
END $$;

-- brands
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.brands (
        brand_id BIGSERIAL PRIMARY KEY,
        brand_name VARCHAR(100) NOT NULL,
        description TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- suppliers
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.suppliers (
        supplier_id BIGSERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        phone VARCHAR(20),
        email VARCHAR(150),
        address TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- warehouses
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.warehouses (
        warehouse_id BIGSERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        location TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- products
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.products (
        product_id BIGSERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        category_id BIGINT REFERENCES inventory.categories(category_id) ON DELETE SET NULL,
        sub_category_id BIGINT REFERENCES inventory.sub_categories(sub_category_id) ON DELETE SET NULL,
        brand_id BIGINT REFERENCES inventory.brands(brand_id) ON DELETE SET NULL,
        supplier_id BIGINT REFERENCES inventory.suppliers(supplier_id) ON DELETE SET NULL,
        description TEXT,
        price NUMERIC(10,2) NOT NULL,
        sku VARCHAR(50) UNIQUE,
        barcode VARCHAR(50) UNIQUE,
        reorder_point NUMERIC,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- inventory
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.inventory (
        inventory_id BIGSERIAL PRIMARY KEY,
        product_id BIGINT NOT NULL REFERENCES inventory.products(product_id) ON DELETE CASCADE,
        warehouse_id BIGINT REFERENCES inventory.warehouses(warehouse_id) ON DELETE SET NULL,
        quantity_available INT NOT NULL DEFAULT 0,
        minimum_stock_level INT DEFAULT 0,
        maximum_stock_level INT DEFAULT 0,
        reorder_point INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- purchase_orders
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.purchase_orders (
        purchase_order_id BIGSERIAL PRIMARY KEY,
        supplier_id BIGINT REFERENCES inventory.suppliers(supplier_id) ON DELETE SET NULL,
        order_date DATE NOT NULL,
        delivery_date DATE,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- purchase_order_items
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.purchase_order_items (
        purchase_order_item_id BIGSERIAL PRIMARY KEY,
        purchase_order_id BIGINT NOT NULL REFERENCES inventory.purchase_orders(purchase_order_id) ON DELETE CASCADE,
        product_id BIGINT NOT NULL REFERENCES inventory.products(product_id) ON DELETE CASCADE,
        quantity_ordered INT NOT NULL,
        price NUMERIC(10,2) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- customers
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.customers (
        customer_id BIGSERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        phone VARCHAR(20),
        email VARCHAR(150),
        address TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- sales
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.sales (
        sale_id BIGSERIAL PRIMARY KEY,
        customer_id BIGINT REFERENCES inventory.customers(customer_id) ON DELETE SET NULL,
        sale_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        total_amount NUMERIC(10,2) NOT NULL,
        payment_method VARCHAR(50),
        status VARCHAR(50) DEFAULT 'completed',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- sale_items
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.sale_items (
        sale_item_id BIGSERIAL PRIMARY KEY,
        sale_id BIGINT NOT NULL REFERENCES inventory.sales(sale_id) ON DELETE CASCADE,
        product_id BIGINT NOT NULL REFERENCES inventory.products(product_id) ON DELETE CASCADE,
        quantity INT NOT NULL,
        price_at_sale NUMERIC(10,2) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- users
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.users (
        user_id BIGSERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        role VARCHAR(50) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

-- maintenance
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS inventory.maintenance (
        maintenance_id BIGSERIAL PRIMARY KEY,
        product_id BIGINT NOT NULL REFERENCES inventory.products(product_id) ON DELETE CASCADE,
        date_scheduled DATE,
        date_completed DATE,
        notes TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
END $$;

DO $$
BEGIN
CREATE TABLE IF NOT EXISTS inventory.product_batches (
    batch_id BIGSERIAL PRIMARY KEY,                      -- Batch unique ID
    product_id BIGINT NOT NULL REFERENCES inventory.products(product_id) ON DELETE CASCADE,
    batch_code VARCHAR(50),                              -- Batch or lot code/number
    warehouse_id BIGINT REFERENCES inventory.warehouses(warehouse_id) ON DELETE SET NULL,
    quantity INT NOT NULL,                               -- Quantity in this batch
    expiry_date DATE,                                    -- Expiration date of this batch
    manufacture_date DATE,                               -- Optional manufacture date
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
END $$;

DO $$
BEGIN
CREATE TABLE IF NOT EXISTS inventory.sub_categories (
    sub_category_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_id BIGINT REFERENCES inventory.categories(category_id) ON DELETE SET NULL,
    description VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
END $$;

-- ================================
-- Add unique constraint to categories table
-- ================================
DO $$
BEGIN
    -- Check if the unique constraint already exists
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints
        WHERE constraint_name = 'categories_category_name_key'
        AND table_schema = 'inventory'
        AND table_name = 'categories'
    ) THEN
        -- Add unique constraint to category_name column
        ALTER TABLE inventory.categories ADD CONSTRAINT categories_category_name_key UNIQUE (category_name);
    END IF;
END $$;

-- ================================
-- Add gst_number column to suppliers if not exists
-- ================================
DO $$
BEGIN
    ALTER TABLE inventory.suppliers ADD COLUMN IF NOT EXISTS gst_number TEXT;
END $$;

-- ================================
-- Commit transaction
-- ================================
COMMIT;
