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
                                       brewing_type ENUM('filter', 'pressure', 'cold brew', 'steeping') NOT NULL,
                                       temperature DECIMAL(4,1) NULL,
                                       grind_size ENUM('Extra fine', 'Fine', 'Medium', 'Coarse') NOT NULL,
                                       dose DECIMAL(5,1) NOT NULL,
                                       water_grams DECIMAL(4,1) NOT NULL,
                                       brew_ratio VARCHAR(20) DEFAULT NULL,
                                       is_default BOOLEAN DEFAULT FALSE,
                                       description TEXT,
                                       ritual_steps JSON,
                                       image VARCHAR(255),
                                       FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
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
#                                         FOREIGN KEY (method_id) REFERENCES methods(id),
#                                         FOREIGN KEY (coffee_id) REFERENCES coffee(id)
);

select * from brew_log;
TRUNCATE TABLE brew_log;

ALTER TABLE brew_log
    MODIFY COLUMN testing_notes VARCHAR(500);

ALTER TABLE brew_log
    ADD COLUMN testing_notes VARCHAR(250);

ALTER TABLE brew_log
    DROP CHECK chk_taste_rating;


ALTER TABLE methods ADD COLUMN brew_ratio VARCHAR(20) DEFAULT NULL;

select * from users WHERE id = 4 AND deleted = false;

select * from users;

UPDATE users SET deleted=0 where id = 4;