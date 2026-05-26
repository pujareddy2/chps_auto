-- Audit System Database Initialization
-- Execute this SQL code inside your MySQL Workbench to set up the scheme

CREATE DATABASE IF NOT EXISTS audit;
USE audit;

-- 1. Contact and Demo Inquiries Table
CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Client Enterprises Portfolio
CREATE TABLE IF NOT EXISTS clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    representative VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    status VARCHAR(50) DEFAULT 'Active',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Scraped Statutory Notices Table
CREATE TABLE IF NOT EXISTS notices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    notice_id_code VARCHAR(100) UNIQUE NOT NULL,
    client_id INT NOT NULL,
    authority_name VARCHAR(150) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    received_date DATE NOT NULL,
    filing_deadline DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending Review',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    -- FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
);

-- 4. Background Active Proceeding Scrapers Table
CREATE TABLE IF NOT EXISTS proceedings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    case_number VARCHAR(100) UNIQUE NOT NULL,
    client_name VARCHAR(150) NOT NULL,
    portal_type VARCHAR(100) NOT NULL,
    status_label VARCHAR(100) NOT NULL,
    worker_pid INT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bootstrapping Mock Data for Simulation/Initial Setup
INSERT INTO clients (company_name, representative, email, phone, status)
VALUES 
('Vardhaman Textiles Ltd', 'Amit Jain', 'finance@vardhamantextiles.com', '+91 9110022334', 'Active'),
('Nexus Legal Solutions Corp', 'Sarah D\'Souza', 'sarah@nexuslegalsol.co', '+91 8899223311', 'Active'),
('Gachibowli Tech Labs LLP', 'Nikhil Reddy', 'legal@gachitech.in', '+91 9776655443', 'Active')
ON DUPLICATE KEY UPDATE id=id;

INSERT INTO notices (notice_id_code, client_id, authority_name, subject, received_date, filing_deadline, status)
VALUES
('NOT-2026-9901', 1, 'Income Tax Dept - Unit 4', 'Sec 143(2) Scrutiny Assessments Assessment Year 2025-26', '2026-05-10', '2026-06-12', 'Pending Review'),
('NOT-2026-9902', 2, 'GST Integrity Cell', 'Sovereign Duty discrepancy for raw imports clearance', '2026-05-18', '2026-06-25', 'Under Action'),
('NOT-2026-9903', 3, 'Provident Fund Commission', 'Audit verification file request for contractual employees', '2026-05-24', '2026-06-08', 'Approved')
ON DUPLICATE KEY UPDATE id=notice_id_code;

INSERT INTO proceedings (case_number, client_name, portal_type, status_label, worker_pid)
VALUES
('WP(C) 10243/2026', 'Vardhaman Textiles Ltd', 'High Court of Telangana', 'List of dates verification', 14022),
('GST-APL-02/2026', 'Nexus Legal Solutions Corp', 'GST Appeals Appellate Tribunal', 'Warrant discharge pending approval', 14025),
('EPF-COMP-883/2026', 'Gachibowli Tech Labs LLP', 'EPF Appellate Board', 'Scraper tracking live updates', 14030)
ON DUPLICATE KEY UPDATE case_number=case_number;
