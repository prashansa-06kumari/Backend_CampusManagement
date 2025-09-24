import React, { useMemo, useState } from 'react';
import { DollarSign, Plus, Search, Calendar as CalendarIcon, ArrowUpDown } from 'lucide-react';
import { StudentAPI } from '../../../api';
import toast from 'react-hot-toast';

const emptyForm = { id: null, date: '', amount: '', method: 'UPI' };

const StudentFees = () => {
  const [summary, setSummary] = useState({ total: 35000, paid: 28000, due: 7000, dueDate: '2025-10-05' });
  const [payments, setPayments] = useState([
    { id: 1, date: '2025-08-15', amount: 15000, method: 'UPI' },
    { id: 2, date: '2025-09-10', amount: 13000, method: 'Card' },
  ]);
  const [query, setQuery] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const within = (d) => {
      if (!from && !to) return true;
      const t = new Date(d).getTime();
      const f = from ? new Date(from).getTime() : -Infinity;
      const tt = to ? new Date(to).getTime() : Infinity;
      return t >= f && t <= tt;
    };
    return payments
      .filter(p => (String(p.amount).includes(q) || p.method.toLowerCase().includes(q) || p.date.includes(q)) && within(p.date))
      .sort((a,b) => {
        const dir = sortDir === 'asc' ? 1 : -1;
        if (sortBy === 'amount') return (a.amount - b.amount) * dir;
        if (sortBy === 'method') return a.method.localeCompare(b.method) * dir;
        // date default
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
      });
  }, [payments, query, from, to, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) / 1 * pageSize, (page - 1) / 1 * pageSize + pageSize);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('asc'); }
  };

  const openCreate = () => { setForm(emptyForm); setShowModal(true); };
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.amount) return;
    const nextId = (payments.length ? Math.max(...payments.map(p => p.id)) : 0) + 1;
    const amount = Number(form.amount);
    const next = { id: nextId, date: form.date, amount, method: form.method };
    const updated = [...payments, next];
    setPayments(updated);
    const paid = updated.reduce((s, p) => s + p.amount, 0);
    setSummary(prev => ({ ...prev, paid, due: Math.max(0, (prev.total - paid)) }));
    setShowModal(false);
    setForm(emptyForm);
  };

  return (
    <div className="management-page">
      <div className="page-header">
        <div className="title-wrap">
          <div className="icon-badge error"><DollarSign size={18} /></div>
          <h2>Fees</h2>
        </div>
        <p className="page-subtitle">Fees summary and payments</p>
      </div>

      <div className="page-body">
        <div className="stats-grid" style={{ marginTop: 0, marginBottom: 16 }}>
          <div className="stat-card"><div className="stat-label">Total</div><div className="stat-value">₹{summary.total.toLocaleString()}</div></div>
          <div className="stat-card"><div className="stat-label">Paid</div><div className="stat-value" style={{ color: 'var(--success-color)' }}>₹{summary.paid.toLocaleString()}</div></div>
          <div className="stat-card"><div className="stat-label">Due</div><div className="stat-value" style={{ color: 'var(--error-color)' }}>₹{summary.due.toLocaleString()}</div></div>
          <div className="stat-card"><div className="stat-label">Due Date</div><div className="stat-value">{summary.dueDate}</div></div>
        </div>

        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search payments..."
                     style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
            <div className="filters" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <CalendarIcon size={16} />
              <input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} />
              <span>to</span>
              <input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary" onClick={openCreate}><Plus size={16} /> Add Manual</button>
            <button className="btn btn-primary" onClick={async () => {
              try {
                const order = await StudentAPI.createFeesOrder(summary.due);
                const options = {
                  key: process.env.REACT_APP_RAZORPAY_KEY_ID,
                  amount: order.amount,
                  currency: order.currency,
                  name: 'Campus Fees',
                  description: 'Fee Payment',
                  order_id: order.id,
                  handler: async function (response) {
                    const verify = await StudentAPI.verifyFeesPayment(response);
                    if (verify.success) {
                      toast.success('Payment successful');
                      setPayments(prev => [...prev, { id: Date.now(), date: new Date().toISOString().slice(0,10), amount: summary.due, method: 'Razorpay' }]);
                      setSummary(prev => ({ ...prev, paid: prev.paid + summary.due, due: 0 }));
                    } else {
                      toast.error('Verification failed');
                    }
                  },
                  theme: { color: '#2563eb' }
                };
                const rzp = new window.Razorpay(options);
                rzp.open();
              } catch (e) {
                toast.error('Unable to initiate payment');
              }
            }}>Pay with Razorpay</button>
          </div>
        </div>

        <div className="premium-table">
          <div className="table-header"><div className="table-title">Payments</div></div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort('date')} style={{ cursor: 'pointer' }}>Date <ArrowUpDown size={14} /></th>
                  <th onClick={() => toggleSort('amount')} style={{ cursor: 'pointer' }}>Amount <ArrowUpDown size={14} /></th>
                  <th onClick={() => toggleSort('method')} style={{ cursor: 'pointer' }}>Method <ArrowUpDown size={14} /></th>
                </tr>
              </thead>
              <tbody>
                {current.map(p => (
                  <tr key={p.id}>
                    <td>{p.date}</td>
                    <td>₹{p.amount.toLocaleString()}</td>
                    <td>{p.method}</td>
                  </tr>
                ))}
                {current.length === 0 && (
                  <tr><td colSpan="3" style={{ color: 'var(--text-secondary)', padding: 16 }}>No payments yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <div>
            <label>Rows: </label>
            <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
            <span>Page {page} / {totalPages}</span>
            <button className="btn btn-secondary" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 420 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>Add Payment</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Amount</label>
                <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Method</label>
                <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentFees;
