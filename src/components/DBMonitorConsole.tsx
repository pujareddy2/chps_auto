import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Server, 
  RefreshCw, 
  PlusCircle, 
  Users, 
  FileCheck, 
  Workflow, 
  Mail, 
  Info, 
  CheckCircle, 
  AlertTriangle 
} from 'lucide-react';

interface DBStatusType {
  status: 'connected' | 'offline';
  error: string | null;
  driver: string;
}

export default function DBMonitorConsole() {
  const [dbStatus, setDbStatus] = useState<DBStatusType | null>(null);
  const [activeTab, setActiveTab] = useState<'status' | 'clients' | 'notices' | 'proceedings' | 'submissions'>('status');
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ text: string; type: 'success' | 'err' } | null>(null);

  // Table lists
  const [clients, setClients] = useState<any[]>([]);
  const [notices, setNotices] = useState<any[]>([]);
  const [proceedings, setProceedings] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);

  // Form fields
  const [clientForm, setClientForm] = useState({ company_name: '', representative: '', email: '', phone: '' });
  const [noticeForm, setNoticeForm] = useState({ notice_id_code: '', client_id: '', authority_name: '', subject: '', filing_deadline: '' });
  const [proceedingForm, setProceedingForm] = useState({ case_number: '', client_name: '', portal_type: '', status_label: '' });

  const fetchStatusAndData = async () => {
    setLoading(true);
    try {
      // 1. Fetch DB Status
      const statusRes = await fetch('/api/db/status');
      const statusJson = await statusRes.json();
      setDbStatus(statusJson);

      // 2. Fetch Clients
      const clientsRes = await fetch('/api/clients');
      const clientsJson = await clientsRes.json();
      setClients(clientsJson);

      // 3. Fetch Notices
      const noticesRes = await fetch('/api/notices');
      const noticesJson = await noticesRes.json();
      setNotices(noticesJson);

      // 4. Fetch Proceedings
      const proceedingsRes = await fetch('/api/proceedings');
      const proceedingsJson = await proceedingsRes.json();
      setProceedings(proceedingsJson);

      // 5. Fetch Submissions
      const submissionsRes = await fetch('/api/submissions');
      const submissionsJson = await submissionsRes.json();
      setSubmissions(submissionsJson);
    } catch (err) {
      console.error('Failure fetching DB Console values:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatusAndData();
  }, []);

  const triggerAlertMessage = (text: string, type: 'success' | 'err') => {
    setActionMessage({ text, type });
    setTimeout(() => {
      setActionMessage(null);
    }, 4000);
  };

  // Add Client Handler
  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.company_name || !clientForm.representative || !clientForm.email || !clientForm.phone) {
      triggerAlertMessage('Please fill out all client columns', 'err');
      return;
    }

    try {
      const res = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientForm),
      });
      const data = await res.json();
      if (data.success) {
        triggerAlertMessage(`Client Added! Mode: ${data.status.replace(/_/g, ' ').toUpperCase()}`, 'success');
        setClientForm({ company_name: '', representative: '', email: '', phone: '' });
        fetchStatusAndData();
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      triggerAlertMessage(err.message || 'Call failed', 'err');
    }
  };

  // Add Notice Handler
  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.notice_id_code || !noticeForm.client_id || !noticeForm.authority_name || !noticeForm.subject || !noticeForm.filing_deadline) {
      triggerAlertMessage('Please fill out all notice fields', 'err');
      return;
    }

    try {
      const res = await fetch('/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noticeForm),
      });
      const data = await res.json();
      if (data.success) {
        triggerAlertMessage(`Notice Filed! Saved dynamically in ${data.status.replace(/_/g, ' ')}`, 'success');
        setNoticeForm({ notice_id_code: '', client_id: '', authority_name: '', subject: '', filing_deadline: '' });
        fetchStatusAndData();
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      triggerAlertMessage(err.message || 'Filing failed', 'err');
    }
  };

  // Add Proceeding Case Handler
  const handleAddProceeding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proceedingForm.case_number || !proceedingForm.client_name || !proceedingForm.portal_type || !proceedingForm.status_label) {
      triggerAlertMessage('Please fill out all proceeding parameters', 'err');
      return;
    }

    try {
      const res = await fetch('/api/proceedings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(proceedingForm),
      });
      const data = await res.json();
      if (data.success) {
        triggerAlertMessage(`Scraper Spawned! Execution state registered in ${data.status.replace(/_/g, ' ')}`, 'success');
        setProceedingForm({ case_number: '', client_name: '', portal_type: '', status_label: '' });
        fetchStatusAndData();
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      triggerAlertMessage(err.message || 'Task failed', 'err');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-150 shadow-xl overflow-hidden text-left font-sans">
      {/* 1. Header & Live Indicator */}
      <div className="bg-[#0b1222] text-white p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-emerald-500 to-amber-500" />
        
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded bg-primary-600/30 text-primary-400">
              <Database className="h-5 w-5" />
            </span>
            <h3 className="font-display font-bold text-lg text-white">
              Audit Database Console
            </h3>
          </div>
          <p className="text-xs text-gray-400 mt-1 max-w-xl leading-relaxed">
            Monitor real-time schema variables of standard tables inside the MySQL registry, test connection parameters, or trigger simulation entries dynamically.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {/* Status Badge */}
          {dbStatus && (
            <div className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-medium ${
              dbStatus.status === 'connected'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}>
              <span className={`h-2 w-2 rounded-full ${dbStatus.status === 'connected' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
              <span>{dbStatus.status === 'connected' ? 'MySQL CONNECTED' : 'SIMULATOR FALLBACK'}</span>
            </div>
          )}

          <button
            onClick={fetchStatusAndData}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors disabled:opacity-50"
            title="Force refresh logs and MySQL state"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Action Messages */}
      <AnimatePresence>
        {actionMessage && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`px-6 py-3 border-b text-xs font-semibold flex items-center space-x-2 ${
              actionMessage.type === 'success' 
                ? 'bg-green-50 text-green-700 border-green-100' 
                : 'bg-red-50 text-red-600 border-red-100'
            }`}
          >
            <CheckCircle className="h-4.5 w-4.5" />
            <span>{actionMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation selectors */}
      <div className="flex overflow-x-auto border-b border-gray-150 bg-gray-50/50 scrollbar-none px-4">
        <button
          onClick={() => setActiveTab('status')}
          className={`py-3.5 px-4 font-sans text-xs font-bold tracking-wider uppercase border-b-2 shrink-0 flex items-center space-x-2 cursor-pointer ${
            activeTab === 'status'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Server className="h-4 w-4" />
          <span>Server Status</span>
        </button>

        <button
          onClick={() => setActiveTab('clients')}
          className={`py-3.5 px-4 font-sans text-xs font-bold tracking-wider uppercase border-b-2 shrink-0 flex items-center space-x-2 cursor-pointer ${
            activeTab === 'clients'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Clients List ({clients.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notices')}
          className={`py-3.5 px-4 font-sans text-xs font-bold tracking-wider uppercase border-b-2 shrink-0 flex items-center space-x-2 cursor-pointer ${
            activeTab === 'notices'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <FileCheck className="h-4 w-4" />
          <span>Notices ({notices.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('proceedings')}
          className={`py-3.5 px-4 font-sans text-xs font-bold tracking-wider uppercase border-b-2 shrink-0 flex items-center space-x-2 cursor-pointer ${
            activeTab === 'proceedings'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Workflow className="h-4 w-4" />
          <span>Proceedings Scrapers ({proceedings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('submissions')}
          className={`py-3.5 px-4 font-sans text-xs font-bold tracking-wider uppercase border-b-2 shrink-0 flex items-center space-x-2 cursor-pointer ${
            activeTab === 'submissions'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Mail className="h-4 w-4" />
          <span>Submitted Inquiries ({submissions.length})</span>
        </button>
      </div>

      {/* Grid Content Panels */}
      <div className="p-6 sm:p-8">
        
        {/* Tab 1: Server Status Dashboard */}
        {activeTab === 'status' && dbStatus && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left card: DB status metrics */}
              <div className="border border-gray-150 rounded-xl p-5 bg-gray-50/50 space-y-4">
                <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-gray-500 font-mono">
                  Active Database Connection Review
                </h4>

                <div className="space-y-3 text-sm font-sans text-gray-600">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400 text-xs">Connectivity State</span>
                    <span className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      dbStatus.status === 'connected' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                        : 'bg-amber-50 text-amber-700 border border-amber-100'
                    }`}>
                      {dbStatus.status === 'connected' ? 'ONLINE / HEALTHY' : 'ISOLATED RUNTIME'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400 text-xs">Active Registry Driver</span>
                    <span className="font-mono text-xs text-gray-900 font-semibold uppercase">
                      {dbStatus.driver === 'mysql' ? 'MySQL Relational Driver' : 'Offline Simulator'}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-400 text-xs">Automatic Schema Bootstrap</span>
                    <span className="font-mono text-xs text-emerald-600 font-bold uppercase">
                      ACTIVE (AUTO-CREATE TABLES)
                    </span>
                  </div>

                  <div className="flex justify-between pt-1">
                    <span className="text-gray-400 text-xs">Session Mode</span>
                    <span className="font-mono text-xs font-semibold text-gray-800">
                      {dbStatus.status === 'connected' 
                        ? 'Direct Read/Write Transactional' 
                        : 'Fail-Safe Local Transaction Pool'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right card: How it maps to MySQL Workbench */}
              <div className="border border-gray-150 rounded-xl p-5 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-primary-705 text-primary-700 mb-1.5">
                    <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                    <span className="font-display font-bold text-xs uppercase tracking-wider text-gray-900">Enterprise Database Security</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    Your database parameters inside <strong>.env</strong> are mapped server-side directly to the secure Node.js connection pool. This ensures credentials are hidden from public web browsers at all times.
                  </p>
                </div>
                
                <div className="p-3 bg-primary-50 border border-primary-100 rounded-lg text-left">
                  <span className="text-[10px] font-mono font-bold text-primary-700 block uppercase">Dynamic Migration Script Provided</span>
                  <p className="text-[11px] text-gray-600 mt-0.5 font-sans leading-relaxed">
                    A comprehensive schema initialization file is provided in <strong>/db/schema.sql</strong>. It sets up <strong>contact_submissions</strong>, <strong>clients</strong>, <strong>notices</strong>, and <strong>proceedings</strong> tables automatically!
                  </p>
                </div>
              </div>
            </div>

            {/* If Offline fallback warning */}
            {dbStatus.status === 'offline' && (
              <div className="p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-200/50 flex flex-col space-y-3 text-xs md:p-5">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-display font-semibold text-gray-900">Local Database Simulator Mode</h5>
                    <p className="leading-relaxed font-sans text-gray-700">
                      No live database connection could be found on localhost:3306. To keep the workspace testing 100% functional, a secure in-memory transaction pool has been activated automatically so you can add, edit, and browse datasets live!
                    </p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-lg p-3 text-[11px] text-gray-600 border border-amber-200/40 space-y-1.5 leading-relaxed">
                  <strong className="text-gray-800 block uppercase font-mono text-[9px] tracking-wider">Zero Setup Dynamic Flow:</strong>
                  <p className="font-sans">
                    You can input clients, logs and forms freely! When you run this stack locally on your computer with your MySQL server running, the same code instantly connects and reads directly from your SQL database with no modifications required.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Clients Board */}
        {activeTab === 'clients' && (
          <div className="space-y-8">
            {/* Split view: Add Form vs. List */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Form on left */}
              <div className="lg:col-span-4 border border-gray-150 rounded-xl p-5 space-y-4">
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <PlusCircle className="h-3 w-3 text-primary-600" />
                  <span>Insert Client Record</span>
                </span>

                <form onSubmit={handleAddClient} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Company Name</label>
                    <input
                      type="text"
                      value={clientForm.company_name}
                      onChange={(e) => setClientForm({ ...clientForm, company_name: e.target.value })}
                      placeholder="e.g. Acme Industries Ltd"
                      className="w-full border border-gray-200 rounded px-3 py-2 focus:ring-1 focus:ring-primary-600 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Authorized Representative</label>
                    <input
                      type="text"
                      value={clientForm.representative}
                      onChange={(e) => setClientForm({ ...clientForm, representative: e.target.value })}
                      placeholder="e.g. Adv. Rohit Mehra"
                      className="w-full border border-gray-200 rounded px-3 py-2 focus:ring-1 focus:ring-primary-600 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Business Email</label>
                    <input
                      type="email"
                      value={clientForm.email}
                      onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                      placeholder="e.g. support@acme.com"
                      className="w-full border border-gray-200 rounded px-3 py-2 focus:ring-1 focus:ring-primary-600 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Phone Contact</label>
                    <input
                      type="text"
                      value={clientForm.phone}
                      onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                      placeholder="e.g. +91 9556633221"
                      className="w-full border border-gray-200 rounded px-3 py-2 focus:ring-1 focus:ring-primary-600 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 px-4 rounded font-medium text-xs shadow-sm transition-colors cursor-pointer mt-2"
                  >
                    Save Client Data
                  </button>
                </form>
              </div>

              {/* Data list on right */}
              <div className="lg:col-span-8 overflow-x-auto border border-gray-150 rounded-xl">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#0b1222] text-white">
                    <tr>
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Company Name</th>
                      <th className="p-3">Representative</th>
                      <th className="p-3">Email Address</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {clients.map((cli) => (
                      <tr key={cli.id} className="hover:bg-gray-50/50">
                        <td className="p-3 font-mono font-semibold text-primary-600">ID-0{cli.id}</td>
                        <td className="p-3 font-semibold text-gray-900">{cli.company_name}</td>
                        <td className="p-3 text-gray-600">{cli.representative}</td>
                        <td className="p-3 font-mono text-gray-500">{cli.email}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-semibold rounded border border-green-150">
                            {cli.status || 'Active'}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {clients.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-gray-400 font-sans">
                          No client records fetched.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: Notices Registry */}
        {activeTab === 'notices' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Form on left */}
              <div className="lg:col-span-4 border border-gray-150 rounded-xl p-5 space-y-4">
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <PlusCircle className="h-3 w-3 text-primary-600" />
                  <span>Log Notice Event</span>
                </span>

                <form onSubmit={handleAddNotice} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Notice Unique ID Code</label>
                    <input
                      type="text"
                      value={noticeForm.notice_id_code}
                      onChange={(e) => setNoticeForm({ ...noticeForm, notice_id_code: e.target.value })}
                      placeholder="e.g. NOT-2026-1044"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Map Client Company</label>
                    <select
                      value={noticeForm.client_id}
                      onChange={(e) => setNoticeForm({ ...noticeForm, client_id: e.target.value })}
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs text-gray-700"
                      required
                    >
                      <option value="">-- Choose Assigned Client --</option>
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.company_name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">authority / agency Name</label>
                    <input
                      type="text"
                      value={noticeForm.authority_name}
                      onChange={(e) => setNoticeForm({ ...noticeForm, authority_name: e.target.value })}
                      placeholder="e.g. Central Board of Direct Taxes"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Subject Description</label>
                    <input
                      type="text"
                      value={noticeForm.subject}
                      onChange={(e) => setNoticeForm({ ...noticeForm, subject: e.target.value })}
                      placeholder="e.g. Corporate GST audit inquiries"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Filing/Response Deadline</label>
                    <input
                      type="date"
                      value={noticeForm.filing_deadline}
                      onChange={(e) => setNoticeForm({ ...noticeForm, filing_deadline: e.target.value })}
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs text-gray-700 hover:bg-gray-50"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 px-4 rounded font-medium text-xs shadow-sm transition-colors cursor-pointer mt-2"
                  >
                    File Notice Event
                  </button>
                </form>
              </div>

              {/* Data list on right */}
              <div className="lg:col-span-8 overflow-x-auto border border-gray-150 rounded-xl">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#0b1222] text-white">
                    <tr>
                      <th className="p-3">Reference Code</th>
                      <th className="p-3">Legal Authority</th>
                      <th className="p-3">Filing deadline</th>
                      <th className="p-3">Notice Subject</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {notices.map((not) => (
                      <tr key={not.id} className="hover:bg-gray-50/50">
                        <td className="p-3 font-mono font-semibold text-gray-900">{not.notice_id_code}</td>
                        <td className="p-3 font-semibold text-gray-700">{not.authority_name}</td>
                        <td className="p-3 font-mono text-red-600 font-semibold">{not.filing_deadline.split('T')[0]}</td>
                        <td className="p-3 text-gray-500 ellipsis max-w-[150px]">{not.subject}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${
                            not.status === 'Approved'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-150'
                              : 'bg-primary-50 text-primary-700 border-primary-100'
                          }`}>
                            {not.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {notices.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-gray-400 font-sans">
                          No notice files parsed.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        )}

        {/* Tab 4: Proceedings Scrapers */}
        {activeTab === 'proceedings' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Form on left */}
              <div className="lg:col-span-4 border border-gray-150 rounded-xl p-5 space-y-4">
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1.5">
                  <PlusCircle className="h-3 w-3 text-primary-600" />
                  <span>Trigger case crawler</span>
                </span>

                <form onSubmit={handleAddProceeding} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Litigation / Case Number</label>
                    <input
                      type="text"
                      value={proceedingForm.case_number}
                      onChange={(e) => setProceedingForm({ ...proceedingForm, case_number: e.target.value })}
                      placeholder="e.g. PIL 8831/2026"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Company / Client Name</label>
                    <input
                      type="text"
                      value={proceedingForm.client_name}
                      onChange={(e) => setProceedingForm({ ...proceedingForm, client_name: e.target.value })}
                      placeholder="e.g. Vardhaman Textiles Ltd"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Court Directory / Portal Index</label>
                    <input
                      type="text"
                      value={proceedingForm.portal_type}
                      onChange={(e) => setProceedingForm({ ...proceedingForm, portal_type: e.target.value })}
                      placeholder="e.g. High Court of Mumbai"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-600 uppercase mb-1">Scraped case status state</label>
                    <input
                      type="text"
                      value={proceedingForm.status_label}
                      onChange={(e) => setProceedingForm({ ...proceedingForm, status_label: e.target.value })}
                      placeholder="e.g. Pending final review hearings"
                      className="w-full border border-gray-200 rounded px-3 py-2 bg-gray-50/50 text-xs"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 px-4 rounded font-medium text-xs shadow-sm transition-colors cursor-pointer mt-2"
                  >
                    Spawn Background Scraper Worker
                  </button>
                </form>
              </div>

              {/* Data list on right */}
              <div className="lg:col-span-8 overflow-x-auto border border-gray-150 rounded-xl">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-[#0b1222] text-white">
                    <tr>
                      <th className="p-3">Case reference</th>
                      <th className="p-3">Client Assigned</th>
                      <th className="p-3">Portal Directory</th>
                      <th className="p-3">Scraping PID</th>
                      <th className="p-3">Last Scraped Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {proceedings.map((proc) => (
                      <tr key={proc.id} className="hover:bg-gray-50/50">
                        <td className="p-3 font-mono font-semibold text-primary-600">{proc.case_number}</td>
                        <td className="p-3 font-semibold text-gray-800">{proc.client_name}</td>
                        <td className="p-3 text-gray-600">{proc.portal_type}</td>
                        <td className="p-3 font-mono text-xs text-primary-700 font-semibold bg-primary-50 px-2 rounded text-center shrink-0">PID-{proc.worker_pid}</td>
                        <td className="p-3 text-gray-500 font-medium">{proc.status_label}</td>
                      </tr>
                    ))}
                    {proceedings.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-gray-400 font-sans">
                          No casing threads established.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        )}

        {/* Tab 5: Submitted Inquiries */}
        {activeTab === 'submissions' && (
          <div className="space-y-4">
            <p className="text-xs text-gray-500 pb-2 border-b border-gray-150">
              When visitors submit details on our Landing Page consultation form, those inputs update instantly into the <strong>contact_submissions</strong> database storage.
            </p>

            <div className="space-y-4">
              {submissions.map((sub) => (
                <div key={sub.id} className="border border-gray-150 rounded-xl p-5 hover:bg-gray-50/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-3 gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-primary-600 uppercase bg-primary-50 px-2 py-0.5 rounded border border-primary-100 mr-2">
                        submission id {sub.id}
                      </span>
                      <strong className="text-sm font-display text-gray-900">{sub.subject}</strong>
                    </div>
                    <span className="text-[11px] text-gray-400 font-mono">
                      Timestamp: {sub.created_at ? new Date(sub.created_at).toLocaleString() : new Date().toLocaleString()}
                    </span>
                  </div>

                  <div className="pt-3 text-xs text-gray-600 space-y-1 font-sans">
                    <p>
                      <strong className="text-gray-900">Submitted By:</strong> {sub.full_name} ({sub.email})
                    </p>
                    <p className="text-gray-500 leading-relaxed italic bg-gray-50/50 p-3.5 border border-gray-100 rounded-lg mt-2">
                      &ldquo;{sub.message}&rdquo;
                    </p>
                  </div>
                </div>
              ))}

              {submissions.length === 0 && (
                <div className="p-12 text-center text-gray-400">
                  No submissions have been dispatched yet. Try writing inside the Demo Inquiry box above!
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
