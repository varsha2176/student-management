import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import API from '../utils/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalStudents: 0, todayPresent: 0, todayAbsent: 0 });
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    API.get('/attendance/stats').then(res => setStats(res.data)).catch(console.error);
  }, []);

  const cards = [
    { label: 'Total Students', value: stats.totalStudents, gradient: 'from-indigo-500 to-indigo-600', icon: '🎓', shadow: 'shadow-indigo-200' },
    { label: 'Present Today', value: stats.todayPresent, gradient: 'from-emerald-500 to-emerald-600', icon: '✅', shadow: 'shadow-emerald-200' },
    { label: 'Absent Today', value: stats.todayAbsent, gradient: 'from-red-500 to-red-600', icon: '❌', shadow: 'shadow-red-200' },
  ];

  const quickActions = [
    { href: '/add-student', label: 'Add Student', icon: '➕', color: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' },
    { href: '/attendance', label: 'Mark Attendance', icon: '📅', color: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' },
    { href: '/students', label: 'View Students', icon: '👁', color: 'bg-slate-600 hover:bg-slate-700 shadow-slate-200' },
    { href: '/attendance-history', label: 'View History', icon: '📋', color: 'bg-purple-600 hover:bg-purple-700 shadow-purple-200' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user.name} 👋
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-xl ${card.shadow} cursor-default`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="bg-white/20 rounded-xl w-12 h-12 flex items-center justify-center text-2xl">
                  {card.icon}
                </div>
                <div className="bg-white/10 rounded-full px-3 py-1 text-xs font-medium">Today</div>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">{card.label}</p>
              <p className="text-4xl font-bold">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-gray-100"
        >
          <h3 className="text-base font-bold text-gray-700 mb-4">⚡ Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <motion.a
                key={action.href}
                href={action.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className={`${action.color} text-white px-4 py-3 rounded-xl shadow-lg text-sm font-semibold flex items-center gap-2 justify-center transition-all duration-200`}
              >
                <span>{action.icon}</span>
                <span>{action.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-5 flex items-center gap-4"
        >
          <div className="text-3xl">💡</div>
          <div>
            <p className="text-indigo-800 font-semibold text-sm">Tip of the day</p>
            <p className="text-indigo-600 text-xs mt-0.5">Mark today's attendance before 5 PM to keep records accurate and up to date.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}