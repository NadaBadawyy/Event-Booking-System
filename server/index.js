import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const DATA_PATH = path.join(__dirname, 'data', 'events.json');
const ORDERS_PATH = path.join(__dirname, 'data', 'orders.json');

// Helper to read data
async function readEvents() {
  const data = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(data);
}

// Routes

// Get all events with filtering
app.get('/api/events', async (req, res) => {
  try {
    let events = await readEvents();
    const { search, category, date, location } = req.query;

    if (search) {
      events = events.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
    }
    if (category && category !== 'All') {
      events = events.filter(e => e.category === category);
    }
    if (location) {
      events = events.filter(e => e.location.toLowerCase().includes(location.toLowerCase()));
    }
    if (date) {
      // Simple date comparison (YYYY-MM-DD)
      events = events.filter(e => e.date.startsWith(date));
    }

    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get single event
app.get('/api/events/:id', async (req, res) => {
  try {
    const events = await readEvents();
    const event = events.find(e => e.id === req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create order (Booking)
app.post('/api/orders', async (req, res) => {
  try {
    const order = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString()
    };

    let orders = [];
    try {
      const data = await fs.readFile(ORDERS_PATH, 'utf-8');
      orders = JSON.parse(data);
    } catch (e) {
      // File might not exist yet
    }

    orders.push(order);
    await fs.writeFile(ORDERS_PATH, JSON.stringify(orders, null, 2));

    res.status(201).json({ message: 'Order confirmed', orderId: order.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save order' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
