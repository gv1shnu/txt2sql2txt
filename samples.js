// Sample datasets for the in-browser Postgres (PGlite).
// Each dataset is plain PostgreSQL: schema + seed data.
// Loaded via <script> so it works even from file:// (no fetch/CORS needed).
window.SAMPLE_DATASETS = [
  {
    id: "ecommerce",
    name: "E-commerce (customers, orders, items)",
    sql: `
CREATE TABLE customers (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  country     TEXT,
  created_at  DATE
);
CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  total       NUMERIC(10,2),
  status      TEXT,
  ordered_at  DATE
);
CREATE TABLE order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER REFERENCES orders(id),
  product    TEXT,
  quantity   INTEGER,
  unit_price NUMERIC(10,2)
);

INSERT INTO customers (name, country, created_at) VALUES
  ('Ada Lovelace',   'UK', '2023-01-15'),
  ('Grace Hopper',   'US', '2023-02-02'),
  ('Alan Turing',    'UK', '2023-03-10'),
  ('Katherine Johnson','US','2023-04-21'),
  ('Linus Torvalds', 'FI', '2023-05-30');

INSERT INTO orders (customer_id, total, status, ordered_at) VALUES
  (1, 120.00, 'paid',     '2024-01-05'),
  (1,  45.50, 'paid',     '2024-02-11'),
  (2, 320.75, 'paid',     '2024-01-20'),
  (2,  15.00, 'refunded', '2024-03-02'),
  (3, 210.00, 'paid',     '2024-02-28'),
  (4,  99.99, 'pending',  '2024-03-15'),
  (5, 540.00, 'paid',     '2024-03-19');

INSERT INTO order_items (order_id, product, quantity, unit_price) VALUES
  (1, 'Keyboard', 1, 120.00),
  (2, 'Mouse',    2,  22.75),
  (3, 'Monitor',  1, 320.75),
  (4, 'Cable',    3,   5.00),
  (5, 'Laptop Stand', 1, 210.00),
  (6, 'Webcam',   1,  99.99),
  (7, 'Laptop',   1, 540.00);
`.trim(),
  },
  {
    id: "library",
    name: "Library (books, authors, members, loans)",
    sql: `
CREATE TABLE authors (
  id   SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT
);
CREATE TABLE books (
  id        SERIAL PRIMARY KEY,
  title     TEXT NOT NULL,
  author_id INTEGER REFERENCES authors(id),
  year      INTEGER,
  genre     TEXT
);
CREATE TABLE members (
  id        SERIAL PRIMARY KEY,
  name      TEXT NOT NULL,
  joined_at DATE
);
CREATE TABLE loans (
  id         SERIAL PRIMARY KEY,
  book_id    INTEGER REFERENCES books(id),
  member_id  INTEGER REFERENCES members(id),
  loaned_at  DATE,
  returned_at DATE
);

INSERT INTO authors (name, country) VALUES
  ('George Orwell', 'UK'),
  ('Isaac Asimov',  'US'),
  ('Ursula K. Le Guin', 'US'),
  ('Chinua Achebe', 'NG');

INSERT INTO books (title, author_id, year, genre) VALUES
  ('1984', 1, 1949, 'Dystopian'),
  ('Animal Farm', 1, 1945, 'Satire'),
  ('Foundation', 2, 1951, 'Sci-Fi'),
  ('I, Robot', 2, 1950, 'Sci-Fi'),
  ('The Left Hand of Darkness', 3, 1969, 'Sci-Fi'),
  ('Things Fall Apart', 4, 1958, 'Fiction');

INSERT INTO members (name, joined_at) VALUES
  ('Maya Angelou', '2022-06-01'),
  ('Carl Sagan',   '2022-07-15'),
  ('Rosa Parks',   '2023-01-10');

INSERT INTO loans (book_id, member_id, loaned_at, returned_at) VALUES
  (1, 1, '2024-01-02', '2024-01-16'),
  (3, 1, '2024-02-01', NULL),
  (5, 2, '2024-02-10', '2024-02-25'),
  (6, 3, '2024-03-05', NULL),
  (2, 2, '2024-03-12', '2024-03-20');
`.trim(),
  },
  {
    id: "hr",
    name: "HR (departments, employees)",
    sql: `
CREATE TABLE departments (
  id     SERIAL PRIMARY KEY,
  name   TEXT NOT NULL,
  budget NUMERIC(12,2)
);
CREATE TABLE employees (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  department_id INTEGER REFERENCES departments(id),
  salary        NUMERIC(10,2),
  hired_at      DATE,
  manager_id    INTEGER REFERENCES employees(id)
);

INSERT INTO departments (name, budget) VALUES
  ('Engineering', 1200000),
  ('Sales',        800000),
  ('Marketing',    500000);

INSERT INTO employees (name, department_id, salary, hired_at, manager_id) VALUES
  ('Dana Scott',   1, 185000, '2019-03-01', NULL),
  ('Barbara Liskov',1,165000, '2020-05-12', 1),
  ('Edsger Dijkstra',1,158000,'2021-07-19', 1),
  ('Don Knuth',    1, 152000, '2022-02-08', 2),
  ('Mary Kenneth', 2,  98000, '2020-09-01', NULL),
  ('John McCarthy',2,  91000, '2021-11-23', 5),
  ('Sofia Kovalevskaya',3,105000,'2022-04-17', NULL);
`.trim(),
  },
];
