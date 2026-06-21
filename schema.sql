-- ==========================================
-- 1. CUSTOM TYPE & ENUM INITIALIZATION
-- ==========================================
CREATE TYPE user_role AS ENUM ('admin', 'customer', 'student');
CREATE TYPE order_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
CREATE TYPE inquiry_status AS ENUM ('new', 'in_progress', 'resolved');

-- ==========================================
-- 2. USER PROFILE CORE TABLE
-- ==========================================
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. MARKETPLACE PRODUCTS TABLE
-- ==========================================
CREATE TABLE products (
    product_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    tech_stack VARCHAR(50)[] NOT NULL, -- Structural array matching frontend filtering engines
    category VARCHAR(100) NOT NULL,
    supabase_storage_key VARCHAR(500) NOT NULL, -- Location inside private secure storage vault
    preview_url VARCHAR(500) NOT NULL, -- Target interactive demonstration deployment frame
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 4. COMMERCE ORDERS LEDGER
-- ==========================================
CREATE TABLE orders (
    order_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE SET NULL,
    stripe_intent_id VARCHAR(255) UNIQUE NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status order_status NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 5. ORDER ITEMS BREAKDOWN TABLE
-- ==========================================
CREATE TABLE order_items (
    order_item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(order_id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(product_id) ON DELETE RESTRICT,
    price_at_sale DECIMAL(10, 2) NOT NULL
);

-- ==========================================
-- 6. MULTI-STEP LEAD INTAKE VAULT
-- ==========================================
CREATE TABLE inquiries (
    inquiry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    company VARCHAR(150),
    service_category VARCHAR(50) NOT NULL, -- Validated values: 'web_dev', 'ai_ml', 'content'
    budget_range VARCHAR(50),
    timeline VARCHAR(50),
    project_description TEXT NOT NULL,
    status inquiry_status NOT NULL DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 7. COURSE MASTER CATALOG
-- ==========================================
CREATE TABLE courses (
    course_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    detailed_syllabus JSONB NOT NULL, -- Flexible structure used for accordion metadata nodes
    price DECIMAL(10, 2) NOT NULL,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 8. COURSE LESSONS LEDGER
-- ==========================================
CREATE TABLE lessons (
    lesson_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(course_id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    sort_order INT NOT NULL,
    video_storage_key VARCHAR(500) NOT NULL, -- Pointer inside secure bucket
    markdown_content TEXT,
    UNIQUE(course_id, sort_order)
);

-- ==========================================
-- 9. ADVANCED DATABASE OPTIMIZATION INDEXES
-- ==========================================
CREATE INDEX idx_products_tech_stack ON products USING GIN (tech_stack);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_lessons_course_id ON lessons(course_id);
CREATE INDEX idx_inquiries_status ON inquiries(status);