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
                                      image VARCHAR(255) DEFAULT NULL,
                                      FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS methods (
                                       id INT AUTO_INCREMENT PRIMARY KEY,
                                       created_by_user_id INT NULL,
                                       method_name VARCHAR(100) NOT NULL,
                                       brewing_type ENUM('filter', 'pressure', 'cold brew', 'steeping') NOT NULL,
                                       temperature DECIMAL(4,1) NULL,
                                       grind_size ENUM('Extra fine', 'Fine', 'Medium', 'Coarse') NOT NULL,
                                       dose DECIMAL(5,1) NOT NULL,
                                       water_grams INT NOT NULL,
                                       is_default BOOLEAN DEFAULT FALSE,
                                       description TEXT,
                                       ritual_steps JSON,
                                       image VARCHAR(255),
                                       FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS brew_log (
                                        id INT AUTO_INCREMENT PRIMARY KEY,
                                        created_by_user_id INT NOT NULL,
                                        method_id INT NOT NULL,
                                        coffee_id INT NOT NULL,
                                        title VARCHAR(100) NOT NULL,
                                        temperature DECIMAL(4,1) NULL,
                                        grind_size VARCHAR(50) NOT NULL,
                                        dose DECIMAL(5,1) NOT NULL,
                                        water_grams INT NOT NULL,
                                        taste_rating INT DEFAULT 0,
                                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                        FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE CASCADE,
                                        FOREIGN KEY (method_id) REFERENCES methods(id),
                                        FOREIGN KEY (coffee_id) REFERENCES coffee(id)
);