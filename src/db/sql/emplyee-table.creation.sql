-- Begin transaction
BEGIN;

-- Create employees table if it doesn't exist
DO $$
BEGIN
    CREATE TABLE IF NOT EXISTS employees (
        id SERIAL PRIMARY KEY,           -- Auto-incrementing ID (Primary Key)
        ecode VARCHAR(10) UNIQUE,        -- Employee Code (Unique, but not Primary Key)
        ename VARCHAR(100),              -- Employee Name
        cardno VARCHAR(20),              -- Card Number
        cat VARCHAR(50),                 -- Category
        design VARCHAR(50),              -- Designation
        depart VARCHAR(50),              -- Department
        div VARCHAR(50),                 -- Division
        grade VARCHAR(20),               -- Grade
        shftgp VARCHAR(10),              -- Shift Group
        Aadhar VARCHAR(20),              -- Aadhar Number (if applicable)
        sex VARCHAR(10),                 -- Gender
        fname VARCHAR(100),              -- Father's Name
        dtbir DATE,                      -- Date of Birth
        dtjoin DATE NOT NULL,            -- Date of Joining
        address TEXT,                    -- Address
        phone VARCHAR(20),               -- Phone Number
        resigndt DATE,                   -- Resignation Date
        reason TEXT,                     -- Resignation Reason
        eliot VARCHAR(50),               -- Eliot (Unknown field purpose)
        cname VARCHAR(100),              -- Company Name
        elidot VARCHAR(50)               -- Eliot OT (Unknown field purpose)
    );
END $$;

-- Commit transaction
COMMIT;
END;