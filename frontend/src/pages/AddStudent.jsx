import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import API from '../utils/axios';

const initialForm = { fullName: '', rollNumber: '', email: '', phone: '', department: '', dob: '', address: '' };

export default function AddStudent() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await API.post('/students', form);
      setSuccess('Student added successfully!');
      setForm(initialForm);
      setTimeout(() => navigate('/students'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add student');
    }
  };

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
    { name: 'rollNumber', label: 'Roll Number', type: 'text', placeholder: 'CS2024001' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@college.com' },
    { name: 'phone', label: 'Phone Number', type: 'text', placeholder: '+91 9876543210' },
    { name: 'department', label: 'Department', type: 'text', placeholder: 'Computer Science' },
    { name: 'dob', label: 'Date of Birth', type: 'date', placeholder: '' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {/* Header */}
          <div className="mb-6">
            <button onClick={() => navigate('/students')} className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 mb-3">
              ← Back to Students
            </button>
            <h2 className="text-2xl font-bold text-gray-800">➕ Add New Student</h2>
            <p className="text-gray-500 text-sm">Fill in the details to enroll a new student</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-5 text-sm">
              ⚠️ {error}
            </motion.div>
          )}
          {success && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-50 border border-green-200 text-green-600 rounded-xl p-4 mb-5 text-sm">
              ✅ {success}
            </motion.div>
          )}

          <div className="bg-white rounded-2xl shadow-md p-8 max-w-3xl border border-gray-100">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">{f.label}</label>
                    <input
                      type={f.type} name={f.name} value={form[f.name]}
                      onChange={handleChange} required placeholder={f.placeholder}
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 text-sm"
                    />
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    name="address" value={form.address} onChange={handleChange} required rows={3}
                    placeholder="123 Main St, City, State"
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
                  💾 Save Student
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