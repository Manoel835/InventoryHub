-- Default admin user for initial access. Change this password after first login.
-- email: admin@stockhub.com / password: admin123
INSERT INTO users (name, email, password, role, active, created_at, updated_at)
VALUES (
    'Administrador',
    'admin@stockhub.com',
    '$2y$10$A0MUnJOS4ICamEV6KAP5BuKuzfgR31UipeHzA8GIf5lGTq.F4QRXW',
    'ADMIN',
    TRUE,
    now(),
    now()
);
