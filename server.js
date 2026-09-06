import express from 'express';
import cors from 'cors';
import path from 'path';
import bcrypt from 'bcryptjs';
import { connectDB, getIsConnected } from './server/db.js';
import { User, Event, Registration, Attendance, Certificate, AuditLog } from './server/models.js';
import { generateToken, authMiddleware, requireRoles } from './server/authMiddleware.js';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB if MONGODB_URI is provided
connectDB();

// ----------------------------------------------------
// Health Check & DB Status
// ----------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: getIsConnected() ? 'connected' : 'disconnected (using memory fallback or waiting for URI)',
    timestamp: new Date().toISOString(),
  });
});

// ----------------------------------------------------
// Authentication Routes
// ----------------------------------------------------
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role = 'STUDENT', rollNo, department, phone, wing } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (getIsConnected()) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(400).json({ error: 'User already exists with this email' });
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        passwordHash,
        role,
        rollNo,
        department,
        phone,
        wing: wing || 'NONE',
      });

      const token = generateToken(user);
      return res.status(201).json({
        message: 'Registration successful',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          rollNo: user.rollNo,
          department: user.department,
          wing: user.wing,
        },
      });
    } else {
      // Memory/Simulation fallback
      const token = generateToken({ id: 'sim_' + Date.now(), email, role, name, wing: wing || 'NONE' });
      return res.status(201).json({
        message: 'Registration successful (Simulation)',
        token,
        user: { id: 'sim_' + Date.now(), name, email, role, rollNo, department, wing: wing || 'NONE' },
      });
    }
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: err.message || 'Server registration error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (getIsConnected()) {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = generateToken(user);
      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          rollNo: user.rollNo,
          department: user.department,
          wing: user.wing,
        },
      });
    } else {
      // Simulation default
      const token = generateToken({ id: 'demo_user_1', email, role: 'STUDENT', name: 'Demo Student', wing: 'NCC' });
      return res.json({
        message: 'Login successful (Simulation)',
        token,
        user: { id: 'demo_user_1', email, role: 'STUDENT', name: 'Demo Student', wing: 'NCC' },
      });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: err.message || 'Server login error' });
  }
});

// ----------------------------------------------------
// Events Endpoints
// ----------------------------------------------------
app.get('/api/events', async (req, res) => {
  try {
    const { organization, status, category } = req.query;
    if (getIsConnected()) {
      const query = {};
      if (organization) query.organization = organization;
      if (status) query.status = status;
      if (category) query.category = category;

      const events = await Event.find(query).sort({ date: 1 });
      return res.json(events);
    }
    // Return empty array or mock if DB not yet connected
    res.json([]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/events', authMiddleware, requireRoles('NCC_OFFICER', 'NSS_OFFICER', 'ADMIN'), async (req, res) => {
  try {
    if (getIsConnected()) {
      const newEvent = await Event.create({
        ...req.body,
        createdBy: req.user.id,
      });

      await AuditLog.create({
        actorName: req.user.name || 'Officer',
        actorRole: req.user.role,
        action: 'CREATE_EVENT',
        entityType: 'EVENT',
        entityId: newEvent._id.toString(),
        details: `Created event: ${newEvent.title}`,
      });

      return res.status(201).json(newEvent);
    }
    res.status(201).json({ id: 'sim_event_' + Date.now(), ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/events/:id/status', authMiddleware, requireRoles('NCC_OFFICER', 'NSS_OFFICER', 'ADMIN'), async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['DRAFT', 'PUBLISHED', 'ONGOING', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid event status' });
    }

    if (getIsConnected()) {
      const updated = await Event.findByIdAndUpdate(req.params.id, { status }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Event not found' });

      await AuditLog.create({
        actorName: req.user.name || 'Officer',
        actorRole: req.user.role,
        action: 'UPDATE_EVENT_STATUS',
        entityType: 'EVENT',
        entityId: updated._id.toString(),
        details: `Updated status to ${status}`,
      });

      return res.json(updated);
    }
    res.json({ id: req.params.id, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// Registrations Endpoints
// ----------------------------------------------------
app.post('/api/registrations', authMiddleware, async (req, res) => {
  try {
    const { eventId, emergencyContact } = req.body;
    if (!eventId) return res.status(400).json({ error: 'eventId is required' });

    if (getIsConnected()) {
      const event = await Event.findById(eventId);
      if (!event) return res.status(404).json({ error: 'Event not found' });

      // Check duplicate
      const existing = await Registration.findOne({ eventId, userId: req.user.id });
      if (existing && existing.status !== 'CANCELLED') {
        return res.status(400).json({ error: 'Already registered for this event' });
      }

      // Check capacity
      const confirmedCount = await Registration.countDocuments({ eventId, status: 'CONFIRMED' });
      const status = confirmedCount >= (event.maxCapacity || 100) ? 'WAITLIST' : 'CONFIRMED';

      const reg = await Registration.create({
        eventId,
        userId: req.user.id,
        userName: req.user.name,
        userEmail: req.user.email,
        organization: event.organization,
        status,
        emergencyContact,
        ticketQrCode: `CAMPUS-${eventId}-${req.user.id}`,
      });

      return res.status(201).json(reg);
    }
    res.status(201).json({ message: 'Registered successfully (simulated)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/registrations/my', authMiddleware, async (req, res) => {
  try {
    if (getIsConnected()) {
      const regs = await Registration.find({ userId: req.user.id }).populate('eventId');
      return res.json(regs);
    }
    res.json([]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// Attendance Endpoints
// ----------------------------------------------------
app.post('/api/attendance/check-in', authMiddleware, requireRoles('COORDINATOR', 'NCC_OFFICER', 'NSS_OFFICER', 'ADMIN'), async (req, res) => {
  try {
    const { eventId, userId, rollNo, checkInMethod = 'QR_SCAN' } = req.body;
    if (!eventId || !userId) {
      return res.status(400).json({ error: 'eventId and userId are required' });
    }

    if (getIsConnected()) {
      const existing = await Attendance.findOne({ eventId, userId });
      if (existing) {
        return res.status(400).json({ error: 'Attendee is already checked in' });
      }

      const att = await Attendance.create({
        eventId,
        userId,
        rollNo,
        userName: req.body.userName || 'Student',
        checkInMethod,
        verifiedBy: req.user.name || 'Coordinator',
        status: 'PRESENT',
      });

      return res.status(201).json(att);
    }
    res.status(201).json({ message: 'Attendance marked (simulated)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// Certificates Verification (Public)
// ----------------------------------------------------
app.get('/api/certificates/verify/:certNo', async (req, res) => {
  try {
    if (getIsConnected()) {
      const cert = await Certificate.findOne({ certificateNo: req.params.certNo });
      if (!cert) {
        return res.status(404).json({ valid: false, message: 'Certificate not found in registry' });
      }
      return res.json({
        valid: cert.status === 'ACTIVE',
        certificate: cert,
      });
    }
    // Fallback simulation response
    res.json({
      valid: true,
      certificate: {
        certificateNo: req.params.certNo,
        recipientName: 'Cadet / Volunteer',
        organization: 'NCC',
        status: 'ACTIVE',
        issueDate: '2026-08-15',
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// Vite Frontend Middleware (Dev vs Production)
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
