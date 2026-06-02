CREATE DATABASE IF NOT EXISTS BMS;
USE BMS;

-- Clean up any previous templates
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS users;

-- 1. User Table Definition (For Task 10: Authentication)
CREATE TABLE users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(100) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL
);

-- 2. Customer Table Definition
CREATE TABLE customers (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(100) NOT NULL,
    LastName VARCHAR(100) NOT NULL,
    Gender VARCHAR(10) NOT NULL,
    Telephone VARCHAR(20) NOT NULL,
    Address VARCHAR(255) NOT NULL,
    RegistrationDate DATE NOT NULL
);

-- 3. Product Table Definition
CREATE TABLE products (
    ProductCode VARCHAR(50) PRIMARY KEY,
    ProductName VARCHAR(150) NOT NULL,
    Category VARCHAR(100) NOT NULL,
    Price DECIMAL(12,2) NOT NULL,
    Quantity INT NOT NULL,
    Supplier VARCHAR(150),
    AddedDate DATE NOT NULL
);

-- 4. Sale Table Definition (Full CRUD target)
CREATE TABLE sales (
    SaleID INT AUTO_INCREMENT PRIMARY KEY,
    CustomerID INT,
    ProductCode VARCHAR(50),
    QuantitySold INT NOT NULL,
    UnitPrice DECIMAL(12,2) NOT NULL,
    TotalAmount DECIMAL(12,2) NOT NULL,
    SaleDate DATE NOT NULL,
    PaymentStatus VARCHAR(50) DEFAULT 'Pending',
    FOREIGN KEY (CustomerID) REFERENCES customers(CustomerID) ON DELETE CASCADE,
    FOREIGN KEY (ProductCode) REFERENCES products(ProductCode) ON DELETE CASCADE
);

-- Mandatory Exam Sample Product Dataset Seeding
INSERT INTO products (ProductCode, ProductName, Category, Quantity, Price, Supplier, AddedDate) VALUES
('PR001', 'HP Laptop', 'Computers', 10, 650000.00, 'DAB Vendor Ltd', CURDATE()),
('PR002', 'Samsung Galaxy A15', 'Phones', 15, 280000.00, 'DAB Vendor Ltd', CURDATE()),
('PR003', 'Canon Printer', 'Printers', 5, 350000.00, 'DAB Vendor Ltd', CURDATE());

-- Default User Credentials Seeding (For easy testing during evaluation)
INSERT INTO users (Username, Password) VALUES 
('admin', 'admin123');