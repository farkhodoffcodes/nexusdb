import { Table } from './types';

export const INITIAL_TABLES: Table[] = [
  {
    name: 'users',
    columns: [
      { name: 'id', type: 'number', primaryKey: true },
      { name: 'name', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'role', type: 'string' },
      { name: 'created_at', type: 'date' },
    ],
    rows: [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', created_at: '2023-01-15' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'editor', created_at: '2023-02-20' },
      { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'viewer', created_at: '2023-03-10' },
      { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'admin', created_at: '2023-04-05' },
      { id: 5, name: 'Evan Wright', email: 'evan@example.com', role: 'viewer', created_at: '2023-05-12' },
    ]
  },
  {
    name: 'orders',
    columns: [
      { name: 'id', type: 'number', primaryKey: true },
      { name: 'user_id', type: 'number' },
      { name: 'amount', type: 'number' },
      { name: 'status', type: 'string' },
      { name: 'date', type: 'date' },
    ],
    rows: [
      { id: 101, user_id: 1, amount: 150.00, status: 'completed', date: '2023-06-01' },
      { id: 102, user_id: 2, amount: 89.99, status: 'pending', date: '2023-06-02' },
      { id: 103, user_id: 1, amount: 450.50, status: 'completed', date: '2023-06-03' },
      { id: 104, user_id: 3, amount: 12.00, status: 'cancelled', date: '2023-06-04' },
      { id: 105, user_id: 4, amount: 1200.00, status: 'processing', date: '2023-06-05' },
      { id: 106, user_id: 2, amount: 55.00, status: 'completed', date: '2023-06-06' },
    ]
  },
  {
    name: 'products',
    columns: [
      { name: 'id', type: 'number', primaryKey: true },
      { name: 'name', type: 'string' },
      { name: 'stock', type: 'number' },
      { name: 'price', type: 'number' },
    ],
    rows: [
      { id: 1, name: 'Laptop Pro', stock: 50, price: 1299 },
      { id: 2, name: 'Wireless Mouse', stock: 200, price: 49 },
      { id: 3, name: 'Mechanical Keyboard', stock: 75, price: 149 },
      { id: 4, name: 'Monitor 4K', stock: 30, price: 399 },
    ]
  }
];
