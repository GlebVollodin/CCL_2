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
TRUNCATE TABLE brew_log;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE methods_description;
SET FOREIGN_KEY_CHECKS = 1;

drop table methods;

ALTER TABLE users MODIFY COLUMN role ENUM('user', 'admin') NOT NULL DEFAULT 'user';

ALTER TABLE brew_log
    ADD COLUMN testing_notes VARCHAR(250);

ALTER TABLE brew_log
    DROP CHECK chk_taste_rating;


ALTER TABLE methods ADD COLUMN mehod_characteristics JSON DEFAULT '[]';


select * from users WHERE id = 4 AND deleted = false;

select * from methods;

UPDATE methods SET mehod_characteristics = '["Clarity", "Medium-fine", "Sour"]' where id = 3;

INSERT INTO methods (
    created_by_user_id,
    method_name,
    brewing_type,
    method_description,
    method_characteristics,
    is_default
) VALUES (
             7,
             'Summer Cold Brew',
             'cold brew',
             'Flash-chilled pour over that locks in aromatics and acidity. Best for fruity African coffees',
             '["Clarity", "Medium-fine", "Sour"]', -- JSON-рядок
             TRUE
         );

INSERT INTO methods_description (
    created_by_user_id,
    method_id,
    temperature,
    grind_size,
    dose,
    water_grams,
    brew_ratio,
    params_description,
    ritual_steps
) VALUES (
             4, -- ID користувача
             2, -- ID методу (Hario V60), який ми створили кроком раніше
             93.0,
             'Medium', -- Зверни увагу: значення має точно співпадати з ENUM ('Extra fine', 'Fine', 'Medium', 'Coarse')
             15.0,
             225.0,
             '1:15',
             -- Масив з 3-ма описами (Grind, Temp, Ratio):
             '["Medium grind size, similar to sea salt, for optimal flow rate.", "93°C is ideal for light roasts to avoid bitterness.", "1:15 ratio balances strength and extraction."]',
             -- Масив об'єктів для таймлайну (Title, Subtitle, Description):
             '[
               {
                 "title": "0:00",
                 "subtitle": "The Bloom (40g)",
                 "step_description": "Gently pour 40g of water to saturate all grounds. Stir lightly to ensure no dry pockets. Wait 45 seconds."
               },
               {
                 "title": "0:45",
                 "subtitle": "First Pour (110g)",
                 "step_description": "In a slow, spiral motion starting from the center and moving outward, add water up to 110g."
               },
               {
                 "title": "1:30",
                 "subtitle": "Final Pour (225g)",
                 "step_description": "Pour the remaining water in a steady spiral up to 225g. Give the dripper a gentle swirl to flatten the bed."
               }
             ]'
         );

SELECT m.id  AS method_id,
       m.brewing_type,
       m.method_name,
       m.method_description,
       md.image,
       md.id AS recipe_id,
       md.grind_size,
       md.temperature,
       md.dose,
       md.water_grams,
       md.params_description,
       md.ritual_steps
FROM methods m
         LEFT JOIN methods_description md ON m.id = md.method_id;
