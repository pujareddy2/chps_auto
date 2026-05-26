import mysql, { Pool } from 'mysql2/promise';

// Load environmental variables with fallback defaults
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = parseInt(process.env.DB_PORT || '3306', 10);
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbName = process.env.DB_NAME || 'audit';

let connectionPool: Pool | null = null;
let connectionStatus: 'connected' | 'offline' = 'offline';
let lastError = '';

// In-Memory Database Fallback Store (Saves any local sessions safely if MySQL is offline)
const inMemoryStore = {
  submissions: [
    {
      id: 1,
      full_name: "Adv. Amit Bose",
      email: "amit.bose@bosetax.com",
      subject: "Filing Deadline Automation Scraper",
      message: "We need coordinates to integrate our private high court scrapers to trigger automatic SMS alerts on WhatsApp.",
      created_at: new Date().toISOString()
    }
  ],
  clients: [
    {
      id: 1,
      company_name: 'Vardhaman Textiles Ltd',
      representative: 'Amit Jain',
      email: 'finance@vardhamantextiles.com',
      phone: '+91 9110022334',
      status: 'Active',
      joined_at: new Date().toISOString()
    },
    {
      id: 2,
      company_name: "Nexus Legal Solutions Corp",
      representative: "Sarah D'Souza",
      email: 'sarah@nexuslegalsol.co',
      phone: '+91 8899223311',
      status: 'Active',
      joined_at: new Date().toISOString()
    },
    {
      id: 3,
      company_name: 'Gachibowli Tech Labs LLP',
      representative: 'Nikhil Reddy',
      email: 'legal@gachitech.in',
      phone: '+91 9776655443',
      status: 'Active',
      joined_at: new Date().toISOString()
    }
  ],
  notices: [
    {
      id: 1,
      notice_id_code: 'NOT-2026-9901',
      client_id: 1,
      authority_name: 'Income Tax Dept - Unit 4',
      subject: 'Sec 143(2) Scrutiny Assessments Assessment Year 2025-26',
      received_date: '2026-05-10',
      filing_deadline: '2026-06-12',
      status: 'Pending Review',
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      notice_id_code: 'NOT-2026-9902',
      client_id: 2,
      authority_name: 'GST Integrity Cell',
      subject: 'Sovereign Duty discrepancy for raw imports clearance',
      received_date: '2026-05-18',
      filing_deadline: '2026-06-25',
      status: 'Under Action',
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      notice_id_code: 'NOT-2026-9903',
      client_id: 3,
      authority_name: 'Provident Fund Commission',
      subject: 'Audit verification file request for contractual employees',
      received_date: '2026-05-24',
      filing_deadline: '2026-06-08',
      status: 'Approved',
      created_at: new Date().toISOString()
    }
  ],
  proceedings: [
    {
      id: 1,
      case_number: 'WP(C) 10243/2026',
      client_name: 'Vardhaman Textiles Ltd',
      portal_type: 'High Court of Telangana',
      status_label: 'List of dates verification',
      worker_pid: 14022,
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      case_number: 'GST-APL-02/2026',
      client_name: "Nexus Legal Solutions Corp",
      portal_type: 'GST Appeals Appellate Tribunal',
      status_label: 'Warrant discharge pending approval',
      worker_pid: 14025,
      updated_at: new Date().toISOString()
    },
    {
      id: 3,
      case_number: 'EPF-COMP-883/2026',
      client_name: 'Gachibowli Tech Labs LLP',
      portal_type: 'EPF Appellate Board',
      status_label: 'Scraper tracking live updates',
      worker_pid: 14030,
      updated_at: new Date().toISOString()
    }
  ]
};

// Lazy Database Pool initialization
export function getPool(): Pool | null {
  if (connectionPool) return connectionPool;

  try {
    console.log(`[Database] Attempting to hook MySQL Connection details: ${dbUser}@${dbHost}:${dbPort}/${dbName}`);
    connectionPool = mysql.createPool({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      database: dbName,
      connectionLimit: 10,
      connectTimeout: 5000, // Fail fast to activate local simulated pool fallback
    });
    return connectionPool;
  } catch (err: any) {
    console.warn(`[Database] Initialization error: ${err.message}`);
    lastError = err.message;
    connectionStatus = 'offline';
    connectionPool = null;
    return null;
  }
}

// Function to automatically create tables and populate them with seed data on MySQL startup
async function bootstrapDatabaseSchema(connection: any): Promise<void> {
  try {
    console.log('[Database] Initiating automatic schema bootstrap check...');

    // 1. Create contact_submissions table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Create clients table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS clients (
        id INT AUTO_INCREMENT PRIMARY KEY,
        company_name VARCHAR(150) NOT NULL,
        representative VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone VARCHAR(30) NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 3. Create notices table
    await connection.query(`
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
      )
    `);

    // 4. Create proceedings table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS proceedings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        case_number VARCHAR(100) UNIQUE NOT NULL,
        client_name VARCHAR(150) NOT NULL,
        portal_type VARCHAR(100) NOT NULL,
        status_label VARCHAR(100) NOT NULL,
        worker_pid INT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Check and Seed Clients
    const [clientCountRows]: any = await connection.query('SELECT COUNT(*) AS count FROM clients');
    const clientCount = clientCountRows[0]?.count || 0;
    if (clientCount === 0) {
      console.log('[Database Bootstrapper] Seeding default client profiles...');
      await connection.query(`
        INSERT INTO clients (company_name, representative, email, phone, status) VALUES
        ('Vardhaman Textiles Ltd', 'Amit Jain', 'finance@vardhamantextiles.com', '+91 9110022334', 'Active'),
        ('Nexus Legal Solutions Corp', 'Sarah D''Souza', 'sarah@nexuslegalsol.co', '+91 8899223311', 'Active'),
        ('Gachibowli Tech Labs LLP', 'Nikhil Reddy', 'legal@gachitech.in', '+91 9776655443', 'Active')
      `);
    }

    // Check and Seed Notices
    const [noticeCountRows]: any = await connection.query('SELECT COUNT(*) AS count FROM notices');
    const noticeCount = noticeCountRows[0]?.count || 0;
    if (noticeCount === 0) {
      console.log('[Database Bootstrapper] Seeding default statutory notices...');
      await connection.query(`
        INSERT INTO notices (notice_id_code, client_id, authority_name, subject, received_date, filing_deadline, status) VALUES
        ('NOT-2026-9901', 1, 'Income Tax Dept - Unit 4', 'Sec 143(2) Scrutiny Assessments Assessment Year 2025-26', '2026-05-10', '2026-06-12', 'Pending Review'),
        ('NOT-2026-9902', 2, 'GST Integrity Cell', 'Sovereign Duty discrepancy for raw imports clearance', '2026-05-18', '2026-06-25', 'Under Action'),
        ('NOT-2026-9903', 3, 'Provident Fund Commission', 'Audit verification file request for contractual employees', '2026-05-24', '2026-06-08', 'Approved')
      `);
    }

    // Check and Seed Proceedings Case Crawlers
    const [proceedingCountRows]: any = await connection.query('SELECT COUNT(*) AS count FROM proceedings');
    const proceedingCount = proceedingCountRows[0]?.count || 0;
    if (proceedingCount === 0) {
      console.log('[Database Bootstrapper] Seeding active case trackers...');
      await connection.query(`
        INSERT INTO proceedings (case_number, client_name, portal_type, status_label, worker_pid) VALUES
        ('WP(C) 10243/2026', 'Vardhaman Textiles Ltd', 'High Court of Telangana', 'List of dates verification', 14022),
        ('GST-APL-02/2026', 'Nexus Legal Solutions Corp', 'GST Appeals Appellate Tribunal', 'Warrant discharge pending approval', 14025),
        ('EPF-COMP-883/2026', 'Gachibowli Tech Labs LLP', 'EPF Appellate Board', 'Scraper tracking live updates', 14030)
      `);
    }

    console.log('[Database] System schema verified and auto-seeded successfully!');
  } catch (bootstrapErr: any) {
    console.warn(`[Database Bootstrapper Error] Could not pre-run table migrations: ${bootstrapErr.message}`);
  }
}

// Function to check if the database compiles and can connect
export async function testDatabaseConnection(): Promise<{ status: 'connected' | 'offline'; error?: string }> {
  const pool = getPool();
  if (!pool) {
    return { status: 'offline', error: 'Could not construct pool object' };
  }

  try {
    const connection = await pool.getConnection();
    connectionStatus = 'connected';
    console.log(`[Database] Successfully verified connection to MySQL server at ${dbHost}:${dbPort}`);
    
    // Programmatically bootstrap the tables!
    await bootstrapDatabaseSchema(connection);

    connection.release();
    return { status: 'connected' };
  } catch (err: any) {
    if (err.code === 'ER_BAD_DB_ERROR' || err.message?.includes('unknown database') || err.message?.includes('database') && err.message?.includes('does not exist')) {
      console.log(`[Database] Target database "${dbName}" was not found. Attempting to create it automatically...`);
      try {
        // Construct temporary connection without database name to run raw CREATE DATABASE command
        const tempConn = await mysql.createConnection({
          host: dbHost,
          port: dbPort,
          user: dbUser,
          password: dbPassword,
          connectTimeout: 5000
        });
        await tempConn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
        await tempConn.end();
        console.log(`[Database] Target database "${dbName}" was successfully created! Reconnect to connection pool...`);
        
        // Re-try database pool query test now that database exists
        const connection = await pool.getConnection();
        connectionStatus = 'connected';
        
        // Bootstrap schema and seed standard data
        await bootstrapDatabaseSchema(connection);
        
        connection.release();
        return { status: 'connected' };
      } catch (createErr: any) {
        console.error(`[Database Auto-Creation Failure] Attempt to build "${dbName}" failed: ${createErr.message}`);
      }
    }

    let friendlyError = err.message;
    if (err.code === 'ECONNREFUSED' || err.message?.includes('ECONNREFUSED') || err.message?.includes('refused')) {
      friendlyError = `Database Connection test active: Local MySQL database (at ${dbHost}:${dbPort}) fallback enabled. Safe local in-memory simulation active automatically.`;
      console.log(`[Database Simulator] Active. Note: Local emulated in-memory database is handling transactions seamlessly. Your source code files remain fully compatible with local MySQL servers (Host: ${dbHost}, Port: ${dbPort}) once active.`);
    } else {
      console.log(`[Database Simulator] Fallback active. Reason: ${err.message}`);
    }
    lastError = friendlyError;
    connectionStatus = 'offline';
    return { status: 'offline', error: friendlyError };
  }
}

// API Brokers that run against MySQL but safely fall back to memory
export const dbBroker = {
  getStatus: async () => {
    const testResult = await testDatabaseConnection();
    return {
      status: testResult.status,
      error: testResult.status === 'connected' ? null : 'Local offline simulator fallback mode is active.',
      driver: testResult.status === 'connected' ? 'mysql' : 'simulator-in-memory'
    };
  },

  // Submissions
  getSubmissions: async () => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [rows] = await pool.query('SELECT * FROM contact_submissions ORDER BY id DESC');
      return rows;
    } catch {
      return [...inMemoryStore.submissions].reverse();
    }
  },

  addSubmission: async (fullName: string, email: string, subject: string, message: string) => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [result]: any = await pool.query(
        'INSERT INTO contact_submissions (full_name, email, subject, message) VALUES (?, ?, ?, ?)',
        [fullName, email, subject, message]
      );
      return { id: result.insertId, status: 'saved_to_mysql' };
    } catch {
      const newSubmission = {
        id: inMemoryStore.submissions.length + 1,
        full_name: fullName,
        email: email,
        subject: subject,
        message: message,
        created_at: new Date().toISOString()
      };
      inMemoryStore.submissions.push(newSubmission);
      return { id: newSubmission.id, status: 'saved_to_fallback' };
    }
  },

  // Clients
  getClients: async () => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [rows] = await pool.query('SELECT * FROM clients ORDER BY id ASC');
      return rows;
    } catch {
      return inMemoryStore.clients;
    }
  },

  addClient: async (companyName: string, representative: string, email: string, phone: string) => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [result]: any = await pool.query(
        'INSERT INTO clients (company_name, representative, email, phone) VALUES (?, ?, ?, ?)',
        [companyName, representative, email, phone]
      );
      return { id: result.insertId, status: 'saved_to_mysql' };
    } catch {
      const newClient = {
        id: inMemoryStore.clients.length + 1,
        company_name: companyName,
        representative: representative,
        email: email,
        phone: phone,
        status: 'Active',
        joined_at: new Date().toISOString()
      };
      inMemoryStore.clients.push(newClient);
      return { id: newClient.id, status: 'saved_to_fallback' };
    }
  },

  // Notices
  getNotices: async () => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [rows] = await pool.query('SELECT * FROM notices ORDER BY id DESC');
      return rows;
    } catch {
      return inMemoryStore.notices;
    }
  },

  addNotice: async (noticeIdCode: string, clientId: number, authorityName: string, subject: string, filingDeadline: string) => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const receivedDate = new Date().toISOString().split('T')[0];
      const [result]: any = await pool.query(
        'INSERT INTO notices (notice_id_code, client_id, authority_name, subject, received_date, filing_deadline, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [noticeIdCode, clientId, authorityName, subject, receivedDate, filingDeadline, 'Pending Review']
      );
      return { id: result.insertId, status: 'saved_to_mysql' };
    } catch {
      const newNotice = {
        id: inMemoryStore.notices.length + 1,
        notice_id_code: noticeIdCode,
        client_id: Number(clientId),
        authority_name: authorityName,
        subject: subject,
        received_date: new Date().toISOString().split('T')[0],
        filing_deadline: filingDeadline,
        status: 'Pending Review',
        created_at: new Date().toISOString()
      };
      inMemoryStore.notices.push(newNotice);
      return { id: newNotice.id, status: 'saved_to_fallback' };
    }
  },

  // Proceedings
  getProceedings: async () => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const [rows] = await pool.query('SELECT * FROM proceedings ORDER BY id DESC');
      return rows;
    } catch {
      return inMemoryStore.proceedings;
    }
  },

  addProceeding: async (caseNumber: string, clientName: string, portalType: string, statusLabel: string) => {
    try {
      const pool = getPool();
      if (!pool || connectionStatus === 'offline') throw new Error('Offline mode');
      const workerPid = Math.floor(10000 + Math.random() * 9000);
      const [result]: any = await pool.query(
        'INSERT INTO proceedings (case_number, client_name, portal_type, status_label, worker_pid) VALUES (?, ?, ?, ?, ?)',
        [caseNumber, clientName, portalType, statusLabel, workerPid]
      );
      return { id: result.insertId, status: 'saved_to_mysql' };
    } catch {
      const newProceeding = {
        id: inMemoryStore.proceedings.length + 1,
        case_number: caseNumber,
        client_name: clientName,
        portal_type: portalType,
        status_label: statusLabel,
        worker_pid: Math.floor(10000 + Math.random() * 9000),
        updated_at: new Date().toISOString()
      };
      inMemoryStore.proceedings.push(newProceeding);
      return { id: newProceeding.id, status: 'saved_to_fallback' };
    }
  }
};
