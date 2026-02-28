import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import API from '../utils/axios';

export default function AttendanceHistory() {
  const [history, setHistory] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    API.get('/attendance/history')
      .then(res => {
        setHistory(res.data);
        setFiltered(res.data);
        const depts = ['All', ...new Set(res.data.map(r => r.department))];
        setDepartments(depts);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = history;
    if (filterDept !== 'All') data = data.filter(r => r.department === filterDept);
    if (search.trim()) {
      data = data.filter(r =>
        r.date.includes(search) || r.department.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(data);
  }, [search, filterDept, history]);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getPercent = (present, total) => total === 0 ? 0 : Math.round((present / total) * 100);

  const totalPresent = filtered.reduce((s, r) => s + r.present, 0);
  const totalAbsent = filtered.reduce((s, r) => s + r.absent, 0);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">📋 Attendance History</h2>
            <p className="text-gray-500 text-sm">Complete attendance records across all dates</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {[
              { label: 'Total Records', value: filtered.length, gradient: 'from-indigo-500 to-indigo-600', icon: '📅', shadow: 'shadow-indigo-200' },
              { label: 'Total Present', value: totalPresent, gradient: 'from-emerald-500 to-emerald-600', icon: '✅', shadow: 'shadow-emerald-200' },
              { label: 'Total Absent', value: totalAbsent, gradient: 'from-red-500 to-red-600', icon: '❌', shadow: 'shadow-red-200' },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-5 text-white shadow-xl ${card.shadow}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-white/20 rounded-xl w-10 h-10 flex items-center justify-center text-xl">{card.icon}</div>
                </div>
                <p className="text-white/80 text-xs font-medium mb-1">{card.label}</p>
                <p className="text-3xl font-bold">{card.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6 border border-gray-100 flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Search</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                <input
                  type="text" placeholder="Search date or department..."
                  value={search} onChange={(e) => setSearch(e.target.value)}
                  className="border border-gray-200 bg-gray-50 rounded-xl pl-8 pr-4 py-2.5 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Department</label>
              <select
                value={filterDept} onChange={(e) => setFilterDept(e.target.value)}
                className="border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            {(search || filterDept !== 'All') && (
              <button
                onClick={() => { setSearch(''); setFilterDept('All'); }}
                className="text-sm text-red-500 hover:text-red-700 font-medium underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
            {loading ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-3 animate-pulse">⏳</div>
                <p className="text-sm">Loading records...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-3">📭</div>
                <p className="text-sm">No attendance records found</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    {['#', 'Date', 'Department', 'Present', 'Absent', 'Total', 'Attendance %'].map(h => (
                      <th key={h} className="px-5 py-3.5 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row, i) => {
                    const percent = getPercent(row.present, row.total);
                    return (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                        className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-indigo-50/40 transition-all`}
                      >
                        <td className="px-5 py-3.5 text-gray-400 text-xs font-mono">{String(i + 1).padStart(2, '0')}</td>
                        <td className="px-5 py-3.5">
                          <span className="font-bold text-gray-800">{formatDate(row.date)}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-semibold">{row.department}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold">{row.present}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="bg-red-50 text-red-600 px-3 py-1 rounded-lg text-xs font-bold">{row.absent}</span>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-gray-700">{row.total}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-20 bg-gray-100 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 0.6, delay: i * 0.05 }}
                                className={`h-2 rounded-full ${percent >= 75 ? 'bg-emerald-500' : percent >= 50 ? 'bg-amber-400' : 'bg-red-500'}`}
                              />
                            </div>
                            <span className={`text-xs font-bold min-w-[35px] ${percent >= 75 ? 'text-emerald-600' : percent >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                              {percent}%
                            </span>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}