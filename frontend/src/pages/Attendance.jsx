import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import API from '../utils/axios';

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/students').then(res => {
      setStudents(res.data);
      const init = {};
      res.data.forEach(s => { init[s.id] = 'Present'; });
      setAttendance(init);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (!date || students.length === 0) return;
    API.get(`/attendance/date/${date}`).then(res => {
      if (res.data.length > 0) {
        const existing = {};
        res.data.forEach(a => { existing[a.studentId] = a.status; });
        setAttendance(prev => ({ ...prev, ...existing }));
      }
    }).catch(console.error);
  }, [date, students]);

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const markAll = (status) => {
    const all = {};
    students.forEach(s => { all[s.id] = status; });
    setAttendance(all);
  };

  const handleSubmit = async () => {
    setError(''); setSuccess('');
    try {
      const records = students.map(s => ({ studentId: s.id, status: attendance[s.id] || 'Present' }));
      await API.post('/attendance', { records, date });
      setSuccess('Attendance marked successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch { setError('Failed to mark attendance'); }
  };

  const presentCount = Object.values(attendance).filter(v => v === 'Present').length;
  const absentCount = Object.values(attendance).filter(v => v === 'Absent').length;
  const total = students.length;
  const percent = total > 0 ? Math.round((presentCount / total) * 100) : 0;

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">📅 Mark Attendance</h2>
            <p className="text-gray-500 text-sm">Select date and mark each student's attendance</p>
          </div>

          {success && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-5 text-sm font-medium">
              ✅ {success}
            </motion.div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-5 text-sm">⚠️ {error}</div>
          )}

          {/* Control Bar */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-6 border border-gray-100">
            <div className="flex flex-wrap gap-5 items-center">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Date</label>
                <input
                  type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="border border-gray-200 bg-gray-50 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Quick Mark</label>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => markAll('Present')}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-emerald-200 transition"
                  >
                    ✅ All Present
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => markAll('Absent')}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-red-200 transition"
                  >
                    ❌ All Absent
                  </motion.button>
                </div>
              </div>

              {/* Live stats */}
              <div className="ml-auto flex items-center gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-emerald-600">{presentCount}</div>
                  <div className="text-xs text-gray-400">Present</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-red-500">{absentCount}</div>
                  <div className="text-xs text-gray-400">Absent</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-indigo-600">{percent}%</div>
                  <div className="text-xs text-gray-400">Rate</div>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            {total > 0 && (
              <div className="mt-4">
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">{percent}% attendance rate for selected date</p>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  {['#', 'Student Name', 'Roll No', 'Department', 'Status'].map(h => (
                    <th key={h} className="px-5 py-3.5 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-16 text-gray-400">
                      <div className="text-4xl mb-2">📭</div>
                      <p>No students found. Add students first.</p>
                    </td>
                  </tr>
                ) : (
                  students.map((s, i) => (
                    <tr key={s.id} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-indigo-50/30 transition-all`}>
                      <td className="px-5 py-3.5 text-gray-400 text-xs font-mono">{String(i + 1).padStart(2, '0')}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className={`rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold ${
                            attendance[s.id] === 'Present' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'
                          }`}>
                            {s.fullName.charAt(0)}
                          </div>
                          <span className="font-semibold text-gray-800">{s.fullName}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-lg text-xs font-mono font-bold">{s.rollNumber}</span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-500">{s.department}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-3">
                          <label className={`flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer border-2 transition-all duration-150 text-xs font-semibold ${
                            attendance[s.id] === 'Present'
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                              : 'border-gray-200 text-gray-400 hover:border-emerald-300'
                          }`}>
                            <input type="radio" name={`status-${s.id}`} value="Present"
                              checked={attendance[s.id] === 'Present'} onChange={() => handleStatusChange(s.id, 'Present')} className="hidden" />
                            ✅ Present
                          </label>
                          <label className={`flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer border-2 transition-all duration-150 text-xs font-semibold ${
                            attendance[s.id] === 'Absent'
                              ? 'border-red-500 bg-red-50 text-red-600'
                              : 'border-gray-200 text-gray-400 hover:border-red-300'
                          }`}>
                            <input type="radio" name={`status-${s.id}`} value="Absent"
                              checked={attendance[s.id] === 'Absent'} onChange={() => handleStatusChange(s.id, 'Absent')} className="hidden" />
                            ❌ Absent
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-3 rounded-xl font-bold text-sm shadow-xl shadow-indigo-200 transition-all"
          >
            📤 Submit Attendance
          </motion.button>
        </motion.div>
      </main>
    </div>
  );
}