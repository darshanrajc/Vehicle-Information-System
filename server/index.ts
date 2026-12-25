import express from 'express';
import cors from 'cors';
import { generateRandomData } from '../src/utils/dataGenerator';
import pool from './db';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Create database tables
const initializeDatabase = async () => {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS owners (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        address VARCHAR(200) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS vehicles (
        id VARCHAR(36) PRIMARY KEY,
        registration_number VARCHAR(20) UNIQUE NOT NULL,
        brand VARCHAR(50) NOT NULL,
        model VARCHAR(50) NOT NULL,
        year INT NOT NULL,
        color VARCHAR(20) NOT NULL,
        owner_id VARCHAR(36) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (owner_id) REFERENCES owners(id) ON DELETE CASCADE
      )
    `);

    // Check if data exists
    const [ownerRows] = await connection.query('SELECT COUNT(*) as count FROM owners');
    if (ownerRows[0].count === 0) {
      // Generate and insert random data
      const { owners, vehicles } = generateRandomData(100);
      
      for (const owner of owners) {
        await connection.query(
          'INSERT INTO owners (id, name, address, phone) VALUES (?, ?, ?, ?)',
          [owner.id, owner.name, owner.address, owner.phone]
        );
      }

      for (const vehicle of vehicles) {
        await connection.query(
          'INSERT INTO vehicles (id, registration_number, brand, model, year, color, owner_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [vehicle.id, vehicle.registrationNumber, vehicle.brand, vehicle.model, vehicle.year, vehicle.color, vehicle.ownerId]
        );
      }
    }

  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    connection.release();
  }
};

// Initialize database and create tables
initializeDatabase();

// API Routes
app.get('/api/owners', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM owners');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching owners:', error);
    res.status(500).json({ error: 'Error fetching owners' });
  }
});

app.get('/api/vehicles', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM vehicles');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({ error: 'Error fetching vehicles' });
  }
});

app.get('/api/owners/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM owners WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      res.status(404).json({ error: 'Owner not found' });
    } else {
      res.json(rows[0]);
    }
  } catch (error) {
    console.error('Error fetching owner:', error);
    res.status(500).json({ error: 'Error fetching owner' });
  }
});

app.get('/api/vehicles/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM vehicles WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      res.status(404).json({ error: 'Vehicle not found' });
    } else {
      res.json(rows[0]);
    }
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({ error: 'Error fetching vehicle' });
  }
});

app.get('/api/owners/:id/vehicles', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM vehicles WHERE owner_id = ?', [req.params.id]);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching owner vehicles:', error);
    res.status(500).json({ error: 'Error fetching owner vehicles' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});