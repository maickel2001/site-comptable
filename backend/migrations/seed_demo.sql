-- Demo data for Premium Accounting Website

INSERT INTO users (name, email, password_hash, role, locale, created_at, updated_at) VALUES
('Admin User', 'admin@example.com', PASSWORD('Admin123!'), 'admin', 'en', NOW(), NOW());

-- Replace MySQL PASSWORD() with bcrypt in app; here we insert a bcrypt hash for portability
UPDATE users SET password_hash = '$2y$10$XgJrW0QZcJ6h7kF3A5sJweo0jLQO1BpTtWq0zO0C9PjC0sU5C8o6G' WHERE email = 'admin@example.com';
-- Hash corresponds to 'Admin123!'

INSERT INTO users (name, email, password_hash, role, locale, created_at, updated_at) VALUES
('Client One', 'client@example.com', '$2y$10$0a8Pz0qz3w8YQ4n7pUqjqeSJkqT0pZp9w2oV2gN7V4v6Y8XQp6f3a', 'client', 'en', NOW(), NOW());
-- Hash corresponds to 'Client123!'

INSERT INTO services (slug, title, description, price_min, price_max, icon, created_at, updated_at) VALUES
('bookkeeping', 'Bookkeeping', 'Accurate monthly bookkeeping with reconciliation and reporting.', 200, 800, 'calculator', NOW(), NOW()),
('payroll', 'Payroll', 'End-to-end payroll processing, filings, and compliance.', 150, 600, 'banknotes', NOW(), NOW()),
('tax', 'Tax Declaration', 'Corporate and personal tax preparation and filing.', 300, 2000, 'receipt-tax', NOW(), NOW()),
('consulting', 'Financial Consulting', 'Cash flow, budgeting, forecasting, and strategic guidance.', 120, 200, 'presentation-chart', NOW(), NOW()),
('digital-tools', 'Digital Finance Tools', 'Automation, Excel dashboards, and custom integrations.', 100, 180, 'cpu-chip', NOW(), NOW());

INSERT INTO blog_posts (slug, title, excerpt, content, featured_image, tags, author_id, published, created_at, updated_at) VALUES
('optimize-cash-flow', 'Optimize Your Cash Flow in 2025', 'Practical tips to improve liquidity and resilience.', '<p>Content about cash flow optimization...</p>', NULL, 'cashflow,planning', 1, 1, NOW(), NOW()),
('audit-readiness', 'Audit Readiness Checklist', 'How to prepare and pass audits with confidence.', '<p>Audit readiness essentials...</p>', NULL, 'audit,compliance', 1, 1, NOW(), NOW());

INSERT INTO portfolio_items (slug, title, summary, before_image, after_image, details, created_at, updated_at) VALUES
('excel-dashboard', 'Excel KPI Dashboard', 'Automated dashboard with drill-down.', NULL, NULL, '<p>Before/after and impact...</p>', NOW(), NOW()),
('invoicing-automation', 'Invoicing Automation', 'Reduced billing time by 80% using scripting.', NULL, NULL, '<p>Automation details...</p>', NOW(), NOW());

INSERT INTO testimonials (author, role_title, content, rating, created_at) VALUES
('Marie Dupont', 'Founder, Artisanal Co.', 'Professional, precise, and a pleasure to work with.', 5, NOW()),
('John Smith', 'COO, TechNova', 'Their dashboards transformed our decision-making.', 5, NOW());

INSERT INTO newsletter_subscribers (email, created_at) VALUES
('subscriber@example.com', NOW());

INSERT INTO invoices (client_id, amount, status, due_date, created_at, updated_at) VALUES
(2, 1200.00, 'sent', DATE_ADD(CURDATE(), INTERVAL 14 DAY), NOW(), NOW());

INSERT INTO appointments (client_id, title, start_at, end_at, created_at) VALUES
(2, 'Quarterly Review', DATE_ADD(NOW(), INTERVAL 7 DAY), DATE_ADD(NOW(), INTERVAL 7 DAY) + INTERVAL 1 HOUR, NOW());

