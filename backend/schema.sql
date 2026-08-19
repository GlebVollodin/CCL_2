use cc251092;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    nick_name VARCHAR(100),
    email varchar(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    avatar VARCHAR(255) DEFAULT NULL,
    deleted BOOLEAN DEFAULT FALSE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coffee (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_by_user_id INT NULL,
    beans_name VARCHAR(100) NOT NULL,
    origin VARCHAR(100) DEFAULT NULL,
    altitude VARCHAR(100) DEFAULT NULL,
    roast ENUM('Light', 'Medium', 'Dark') NOT NULL,
    characteristics JSON DEFAULT NULL,
    description TEXT,
    is_default BOOLEAN DEFAULT FALSE,
    image VARCHAR(255) DEFAULT NULL,
    FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS methods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_by_user_id INT NULL,
    method_name VARCHAR(100) NOT NULL,
    method_description TEXT null,
    method_characteristics JSON DEFAULT NULL,
    brewing_type ENUM('filter', 'pressure', 'cold brew', 'steeping') NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS methods_description (
    id INT AUTO_INCREMENT primary key,
    created_by_user_id int null,
    method_id int null,
    temperature DECIMAL(4,1) NULL,
    grind_size ENUM('Extra fine', 'Fine', 'Medium', 'Coarse') NOT NULL,
    dose DECIMAL(5,1) NOT NULL,
    water_grams DECIMAL(4,1) NOT NULL,
    brew_ratio VARCHAR(20) DEFAULT NULL,
    params_description json,
    ritual_steps json,
    image varchar(255),
    foreign key (created_by_user_id) references  users(id) on delete set null,
    foreign key (method_id) references methods(id) on delete set null
);

CREATE TABLE IF NOT EXISTS brew_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_by_user_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    method_name VARCHAR(100) NOT NULL,
    temperature DECIMAL(4,1) NULL,
    grind_size VARCHAR(50) NOT NULL,
    dose DECIMAL(5,1) NOT NULL,
    water_grams DECIMAL(4,1) NOT NULL,
    taste_rating DECIMAL(2,1) DEFAULT 0.0,
    CONSTRAINT chk_taste_rating CHECK (taste_rating >= 0.0 AND taste_rating <= 5.0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE CASCADE
);

select * from users;

select @@global.wait_timeout, @@global.interactive_timeout;
SHOW GLOBAL VARIABLES LIKE '%_timeout';
