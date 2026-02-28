const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const {
  markAttendance,
  getAttendanceByStudent,
  getAttendanceByDate,
  getDashboardStats,
  getAttendanceHistory
} = require('../controllers/attendanceController');

router.post('/', verifyToken, markAttendance);
router.get('/stats', verifyToken, getDashboardStats);
router.get('/history', verifyToken, getAttendanceHistory);
router.get('/student/:studentId', verifyToken, getAttendanceByStudent);
router.get('/date/:date', verifyToken, getAttendanceByDate);

module.exports = router;