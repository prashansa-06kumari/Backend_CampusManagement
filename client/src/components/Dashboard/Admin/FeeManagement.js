import React, { useMemo, useState } from 'react';
import { DollarSign, Plus, CheckCircle2, Trash2, Search, Download } from 'lucide-react';

const emptyForm = { id: null, student: '', amount: '', dueDate: '', status: 'due', paidDate: '', method: '' };

const FeeManagement = () => {
  const [payments, setPayments] = useState([
    { id: 1, student: 'Aarav Sharma', amount: 25000, dueDate: '2025-10-05', status: 'paid', paidDate: '2025-09-20', method: 'UPI' },
    { id: 2, student: 'Isha Patel', amount: 25000, dueDate: '2025-10-05', status: 'due', paidDate: '', method: '' },
    { id: 3, student: 'Rohan Kumar', amount: 18000, dueDate: '2025-10-10', status: 'partial', paidDate: '2025-09-25', method: 'Card' }
  ]);
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return payments.filter(p =>
      p.student.toLowerCase().includes(q) ||
      String(p.amount).includes(q) ||
      p.status.toLowerCase().includes(q)
    );
  }, [payments, query]);

  const summary = useMemo(() => {
    const total = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const paid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const due = total - paid;
    return { total, paid, due };
  }, [payments]);

  const openCreate = () => { setIsEditing(false); setForm(emptyForm); setShowModal(true); };
  const openEdit = (p) => { setIsEditing(true); setForm(p); setShowModal(true); };
  const remove = (id) => setPayments(prev => prev.filter(p => p.id !== id));
  const markPaid = (id) => setPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'paid', paidDate: new Date().toISOString().slice(0,10) } : p));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.student || !form.amount) return;
    const payload = { ...form, amount: Number(form.amount) };
    if (isEditing) {
      setPayments(prev => prev.map(p => (p.id === form.id ? { ...payload, id: p.id } : p)));
    } else {
      const nextId = (payments.length ? Math.max(...payments.map(p => p.id)) : 0) + 1;
      setPayments(prev => [...prev, { ...payload, id: nextId }]);
    }
    setShowModal(false);
    setForm(emptyForm);
  };

  const exportCSV = () => {
    const headers = ['ID','Student','Amount','Due Date','Status','Paid Date','Method'];
    const rows = payments.map(p => [p.id, p.student, p.amount, p.dueDate, p.status, p.paidDate, p.method]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'fees_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge error"><DollarSign size={18} /></div>
          <h2>Fee Management</h2>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search payments..." style={{ padding: '10px 12px 10px 32px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
          </div>
          <button className="btn btn-secondary" onClick={exportCSV}><Download size={16} /> Export CSV</button>
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Payment</button>
        </div>
      </div>

      <div className="page-body">
        {/* Summary */}
        <div className="stats-grid" style={{ marginTop: 0, marginBottom: 16 }}>
          <div className="stat-card">
            <div className="stat-label">Total Amount</div>
            <div className="stat-value">₹{summary.total.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Paid</div>
            <div className="stat-value" style={{ color: 'var(--success-color)' }}>₹{summary.paid.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Due</div>
            <div className="stat-value" style={{ color: 'var(--error-color)' }}>₹{summary.due.toLocaleString()}</div>
          </div>
        </div>

        <div className="premium-table">
          <div className="table-header"><div className="table-title">Payments</div></div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Paid Date</th>
                  <th>Method</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td>{p.student}</td>
                    <td>₹{Number(p.amount).toLocaleString()}</td>
                    <td>{p.dueDate || '-'}</td>
                    <td style={{ textTransform: 'capitalize' }}>{p.status}</td>
                    <td>{p.paidDate || '-'}</td>
                    <td>{p.method || '-'}</td>
                    <td>
                      <div className="action-buttons">
                        {p.status !== 'paid' && (
                          <button className="btn-icon" onClick={() => markPaid(p.id)} title="Mark as Paid">
                            <CheckCircle2 size={16} />
                          </button>
                        )}
                        <button className="btn-icon" onClick={() => openEdit(p)} title="Edit">
                          <DollarSign size={16} />
                        </button>
                        <button className="btn-icon" onClick={() => remove(p.id)} title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="7" style={{ color: 'var(--text-secondary)', padding: 16 }}>No payments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="modal-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 16, padding: 20, width: 520 }}>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>{isEditing ? 'Edit Payment' : 'Add Payment'}</h3>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label>Student</label>
                <input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Amount</label>
                <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Due Date</label>
                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  <option value="due">Due</option>
                  <option value="partial">Partial</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
              <div>
                <label>Paid Date</label>
                <input type="date" value={form.paidDate} onChange={(e) => setForm({ ...form, paidDate: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div>
                <label>Method</label>
                <input value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} placeholder="UPI / Card / Cash" style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{isEditing ? 'Save' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeeManagement;
