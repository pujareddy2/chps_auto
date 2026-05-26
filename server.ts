import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { dbBroker, testDatabaseConnection } from './db/connection';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Parse JSON payloads
  app.use(express.json());

  // Test the database connection once during system startup
  testDatabaseConnection().then(({ status }) => {
    console.log(`[Startup] Integrated Database status check: ${status.toUpperCase()}`);
  });

  // ==========================================
  // DB BACKEND API ENDPOINTS
  // ==========================================

  // 1. Health & Database connection configurations status
  app.get('/api/db/status', async (req, res) => {
    try {
      const dbStatus = await dbBroker.getStatus();
      res.json(dbStatus);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to request database metrics state', message: err.message });
    }
  });

  // 2. Client Enterprises
  app.get('/api/clients', async (req, res) => {
    try {
      const clientsList = await dbBroker.getClients();
      res.json(clientsList);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch client list', message: err.message });
    }
  });

  app.post('/api/clients', async (req, res) => {
    try {
      const { company_name, representative, email, phone } = req.body;
      if (!company_name || !representative || !email || !phone) {
        return res.status(400).json({ error: 'Missing client parameter entries' });
      }
      const outcome = await dbBroker.addClient(company_name, representative, email, phone);
      res.status(201).json({ success: true, ...outcome });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to insert client enterprise', message: err.message });
    }
  });

  // 3. Notices Trackers
  app.get('/api/notices', async (req, res) => {
    try {
      const noticesList = await dbBroker.getNotices();
      res.json(noticesList);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch notice files', message: err.message });
    }
  });

  app.post('/api/notices', async (req, res) => {
    try {
      const { notice_id_code, client_id, authority_name, subject, filing_deadline } = req.body;
      if (!notice_id_code || !client_id || !authority_name || !subject || !filing_deadline) {
        return res.status(400).json({ error: 'Missing notice details' });
      }
      const outcome = await dbBroker.addNotice(
        notice_id_code,
        Number(client_id),
        authority_name,
        subject,
        filing_deadline
      );
      res.status(201).json({ success: true, ...outcome });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to persist notice task', message: err.message });
    }
  });

  // 4. Case Proceedings
  app.get('/api/proceedings', async (req, res) => {
    try {
      const proceedingsList = await dbBroker.getProceedings();
      res.json(proceedingsList);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch proceedings records', message: err.message });
    }
  });

  app.post('/api/proceedings', async (req, res) => {
    try {
      const { case_number, client_name, portal_type, status_label } = req.body;
      if (!case_number || !client_name || !portal_type || !status_label) {
        return res.status(400).json({ error: 'Missing case variables' });
      }
      const outcome = await dbBroker.addProceeding(case_number, client_name, portal_type, status_label);
      res.status(201).json({ success: true, ...outcome });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to initiate proceeding worker', message: err.message });
    }
  });

  // 5. Inquiries (Contact messages from landing page)
  app.get('/api/submissions', async (req, res) => {
    try {
      const messageList = await dbBroker.getSubmissions();
      res.json(messageList);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch contact submissions', message: err.message });
    }
  });

  app.post('/api/submissions', async (req, res) => {
    try {
      const { fullName, email, subject, message } = req.body;
      if (!fullName || !email || !subject || !message) {
        return res.status(400).json({ error: 'Required fields are missing' });
      }
      const outcome = await dbBroker.addSubmission(fullName, email, subject, message);
      res.status(201).json({ success: true, ...outcome });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to save submission', message: err.message });
    }
  });

  // ==========================================
  // FRONTEND INTEGRATION & ASSETS SERVING
  // ==========================================

  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Audit Server] Active and routing requests on port ${PORT}`);
  });
}

startServer();
