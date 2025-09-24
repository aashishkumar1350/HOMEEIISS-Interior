import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 6969;

// MongoDB connection with retry/backoff and stable socket options
mongoose.set('strictQuery', true);
const mongoUri = process.env.MONGODB_URI ;
let mongoConnectAttempts = 0;
const maxDelayMs = 30000; // cap backoff at 30s
let isConnecting = false;

async function connectWithRetry() {
  if (isConnecting) {
    return; // avoid parallel connects
  }
  isConnecting = true;
  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
      family: 4,
      retryWrites: true,
    });
    mongoConnectAttempts = 0;
    console.log('Connected to MongoDB');
  } catch (err) {
    mongoConnectAttempts += 1;
    const delay = Math.min(1000 * Math.pow(2, mongoConnectAttempts), maxDelayMs);
    console.error('MongoDB connection error:', err?.message || err);
    console.log(`Retrying MongoDB connection in ${Math.round(delay / 1000)}s...`);
    setTimeout(connectWithRetry, delay);
  } finally {
    isConnecting = false;
  }
}

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected. Attempting to reconnect...');
  if (mongoose.connection.readyState === 0) {
    connectWithRetry();
  }
});

connectWithRetry();

// Graceful shutdown
function shutdown(signal) {
  console.log(`Received ${signal}. Closing server and MongoDB connection...`);
  mongoose.connection.close(false).then(() => {
    process.exit(0);
  }).catch(() => process.exit(1));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// Contact schema/model
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: false, trim: true },
    phone: { type: String, default: '' },
    service: { type: String, default: '' },
    budget: { type: String, default: '' },
    pincode: { type: String, default: '' },
    message: { type: String, required: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }, strict: true }
);

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

app.use(cors());
app.use(express.json());

// Allow sensor features for embedded viewers (deviceorientation)
app.use((req, res, next) => {
  res.setHeader(
    'Permissions-Policy',
    'accelerometer=(self "*"), gyroscope=(self "*"), magnetometer=(self "*"), xr-spatial-tracking=(self "*")'
  );
  next();
});

// Root route (helpful when visiting API base URL)
app.get('/', (_req, res) => {
  res.json({
    message: 'API server is running',
    endpoints: ['/api/health', '/api/contact (POST)', '/api/contacts'],
  });
});

app.get('/api/health', (_req, res) => {
  const mongoState = mongoose.connection.readyState; // 0=disconnected,1=connected,2=connecting,3=disconnecting
  res.json({ status: 'ok', mongo: mongoState });
});

app.post('/api/contact', async (req, res) => {
  const raw = req.body || {};
  const name = (raw.name || '').trim();
  const email = (raw.email || '').trim();
  const phone = (raw.phone || '').trim();
  const service = (raw.service || '').trim();
  const budget = (raw.budget || '').trim();
  const message = ((raw.message || '').trim()) || 'Website contact';

  // Accept if name + (email or phone) + message provided
  if (!name || (!email && !phone)) {
    return res.status(400).json({
      error: 'Missing required fields',
      details: {
        need: 'name AND (email or phone)',
        received: { name: Boolean(name), email: Boolean(email), phone: Boolean(phone) },
      },
    });
  }

  try {
    await Contact.create({ name, email, phone, service, budget, message, source: 'website' });
    return res.json({ ok: true });
  } catch (err) {
    console.error('Failed to save contact:', err);
    // Optional fallback to avoid blocking form submissions while DB is offline
    if (process.env.ALLOW_OFFLINE_CONTACTS === 'true') {
      console.warn('ALLOW_OFFLINE_CONTACTS enabled, accepting contact without DB. Payload:', {
        name,
        email,
        phone,
        service,
        budget,
        message,
      });
      return res.json({ ok: true, warning: 'Saved without DB (offline mode)' });
    }
    return res.status(500).json({ error: 'Failed to save contact' });
  }
});

// Admin/test: list recent contacts (no auth for demo)
app.get('/api/contacts', async (_req, res) => {
  try {
    const rows = await Contact.find({}, '-__v')
      .sort({ created_at: -1 })
      .limit(50)
      .lean();
    res.json(rows); 
  } catch (err) {
    console.error('Failed to fetch contacts:', err);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
}); 

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});


