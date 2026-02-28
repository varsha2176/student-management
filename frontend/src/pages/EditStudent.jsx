import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import API from '../utils/axios';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', rollNumber: '', email: '', phone: '', department: '', dob: '', address: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    API.get(`/students/${id}`)
      .then(res => {
        const s = res.data;
        setForm({ fullName: s.fullName, rollNumber: s.rollNumber, email: s.email, phone: s.phone, department: s.department, dob: s.dob ? s.dob.split('T')[0] : '', address: s.address });
      })
      .catch(() => setError('Failed to load student'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await API.put(`/students/${id}`, form);
      navigate('/students');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text' },
    { name: 'email', label: 'Email Address', type: 'email' },
    { name: 'phone', label: 'Phone Number', type: 'text' },
    { name: 'department', label: 'Department', type: 'text' },
    { name: 'dob', label: 'Date of Birth', type: 'date' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="mb-6">
            <button onClick={() => navigate('/students')} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 mb-3">
              ← Back to Students
            </button>
            <h2 className="text-2xl font-bold text-gray-800">✏️ Edit Student</h2>
            <p className="text-gray-500 text-sm">Update student information</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-5 text-sm">⚠️ {error}</div>
          )}

          <div className="bg-white rounded-2xl shadow-md p-8 max-w-3xl border border-gray-100">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{f.label}</label>
                    <input
                      type={f.type} name={f.name} value={form[f.name]}
                      onChange={handleChange} required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Roll Number</label>
                  <input
                    type="text" value={form.rollNumber} readOnly
                    className="w-full border border-gray-100 bg-gray-100 rounded-xl px-4 py-2.5 text-gray-500 text-sm cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400 mt-1">Roll number cannot be changed</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    name="address" value={form.address} onChange={handleChange} required rows={3}
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 text-sm resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-7 pt-5 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-7 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-indigo-200 transition-all"
                >
                  💾 Update Student
                </motion.button>
                <button
                  type="button" onClick={() => navigate('/students')}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-7 py-2.5 rounded-xl font-semibold text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </main>
    </div>
  );
}