import React, { useMemo, useState } from 'react';
import { TrendingUp, Users, UserCheck, BookOpen, DollarSign, Calendar, Download } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, BarChart, Bar, Legend, AreaChart, Area } from 'recharts';

const Analytics = () => {
  const [range, setRange] = useState('6m'); // 3m | 6m | 12m
  const kpis = {
    students: 1250,
    faculty: 85,
    courses: 45,
    revenue: 2_500_000,
  };

  const enrollmentTrend = useMemo(() => {
    const base = [
      { month: 'Jan', students: 1100 },
      { month: 'Feb', students: 1150 },
      { month: 'Mar', students: 1200 },
      { month: 'Apr', students: 1220 },
      { month: 'May', students: 1250 },
      { month: 'Jun', students: 1275 },
      { month: 'Jul', students: 1300 },
      { month: 'Aug', students: 1315 },
      { month: 'Sep', students: 1330 },
      { month: 'Oct', students: 1350 },
      { month: 'Nov', students: 1365 },
      { month: 'Dec', students: 1380 }
    ];
    if (range === '3m') return base.slice(0, 3);
    if (range === '6m') return base.slice(0, 6);
    return base;
  }, [range]);

  const feeStatus = [
    { name: 'Paid', value: 72, color: '#10b981' },
    { name: 'Partial', value: 12, color: '#f59e0b' },
    { name: 'Due', value: 16, color: '#ef4444' },
  ];

  const deptDistribution = [
    { department: 'CSE', students: 320 },
    { department: 'ENG', students: 280 },
    { department: 'BUS', students: 250 },
    { department: 'ART', students: 180 },
    { department: 'SCI', students: 220 },
  ];

  const revenueVsExpenses = useMemo(() => {
    const data = [
      { month: 'Jan', revenue: 420, expenses: 310 },
      { month: 'Feb', revenue: 450, expenses: 320 },
      { month: 'Mar', revenue: 480, expenses: 340 },
      { month: 'Apr', revenue: 470, expenses: 335 },
      { month: 'May', revenue: 510, expenses: 360 },
      { month: 'Jun', revenue: 530, expenses: 370 },
      { month: 'Jul', revenue: 540, expenses: 380 },
      { month: 'Aug', revenue: 550, expenses: 390 },
      { month: 'Sep', revenue: 560, expenses: 395 },
      { month: 'Oct', revenue: 575, expenses: 400 },
      { month: 'Nov', revenue: 590, expenses: 410 },
      { month: 'Dec', revenue: 600, expenses: 420 }
    ];
    if (range === '3m') return data.slice(0, 3);
    if (range === '6m') return data.slice(0, 6);
    return data;
  }, [range]);

  const exportCSV = () => {
    const rows = [['Month','Students','Revenue(L)','Expenses(L)']];
    const map = new Map(enrollmentTrend.map(d => [d.month, d.students]));
    revenueVsExpenses.forEach(d => {
      rows.push([d.month, map.get(d.month) ?? '', d.revenue, d.expenses]);
    });
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'analytics.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="management-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="title-wrap">
          <div className="icon-badge success"><TrendingUp size={18} /></div>
          <h2>Analytics</h2>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Calendar size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <select value={range} onChange={(e) => setRange(e.target.value)} style={{ padding: '8px 10px 8px 30px', borderRadius: 10, border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
              <option value="3m">Last 3 months</option>
              <option value="6m">Last 6 months</option>
              <option value="12m">Last 12 months</option>
            </select>
          </div>
          <button className="btn btn-secondary" onClick={exportCSV}><Download size={14}/> Export CSV</button>
        </div>
      </div>

      <div className="page-body">
        {/* KPIs */}
        <div className="stats-grid" style={{ marginTop: 0 }}>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon primary"><Users size={20} /></div>
            </div>
            <div className="stat-value">{kpis.students.toLocaleString()}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon success"><UserCheck size={20} /></div>
            </div>
            <div className="stat-value">{kpis.faculty}</div>
            <div className="stat-label">Faculty Members</div>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon warning"><BookOpen size={20} /></div>
            </div>
            <div className="stat-value">{kpis.courses}</div>
            <div className="stat-label">Active Courses</div>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <div className="stat-icon error"><DollarSign size={20} /></div>
            </div>
            <div className="stat-value">₹{(kpis.revenue).toLocaleString()}</div>
            <div className="stat-label">Revenue (YTD)</div>
          </div>
        </div>

        {/* Charts Row 1: Enrollment and Fee Status */}
        <div className="dashboard-grid grid-cols-2">
          <div className="chart-container">
            <div className="chart-header"><h3 className="chart-title">Enrollment Trend</h3></div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                <Line type="monotone" dataKey="students" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <div className="chart-header"><h3 className="chart-title">Fee Status</h3></div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={feeStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {feeStatus.map((s, i) => (
                    <Cell key={i} fill={s.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2: Revenue vs Expenses and Department Distribution */}
        <div className="dashboard-grid grid-cols-2">
          <div className="chart-container">
            <div className="chart-header"><h3 className="chart-title">Revenue vs Expenses (Lakh)</h3></div>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={revenueVsExpenses}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success-color)" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="var(--success-color)" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--error-color)" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="var(--error-color)" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="var(--success-color)" fill="url(#rev)" strokeWidth={2} />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--error-color)" fill="url(#exp)" strokeWidth={2} />
                <Legend />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <div className="chart-header"><h3 className="chart-title">Students by Department</h3></div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={deptDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="department" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="students" name="Students" fill="var(--primary-color)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
