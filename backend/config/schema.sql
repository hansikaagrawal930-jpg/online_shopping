CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    stock INTEGER DEFAULT 0,
    image_url TEXT,
    rating DECIMAL(2, 1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items Table
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- Cart Table
CREATE TABLE cart (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1,
    UNIQUE(user_id, product_id)
);

-- Sample Products
INSERT INTO products (name, description, price, category, stock, image_url, rating) VALUES
('Wireless Headphones', 'Premium noise-cancelling headphones', 129.99, 'Electronics', 50, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 4.5),
('Smart Watch', 'Fitness tracker with heart rate monitor', 199.99, 'Electronics', 30, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', 4.7),
('Running Shoes', 'Comfortable athletic shoes', 89.99, 'Fashion', 100, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', 4.3),
('Coffee Maker', 'Automatic drip coffee maker', 79.99, 'Home', 45, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500', 4.6),
('Backpack', 'Durable travel backpack', 49.99, 'Fashion', 75, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 4.4),
('Yoga Mat', 'Non-slip exercise mat', 29.99, 'Sports', 120, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500', 4.2),
('Bluetooth Speaker', 'Portable wireless speaker', 59.99, 'Electronics', 60, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', 4.5),
('Sunglasses', 'UV protection sunglasses', 39.99, 'Fashion', 90, 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', 4.1);