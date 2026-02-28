const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const markAttendance = async (req, res) => {
  try {
    const { records, date } = req.body;

    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    await prisma.attendance.deleteMany({
      where: { date: attendanceDate }
    });

    const created = await prisma.attendance.createMany({
      data: records.map(r => ({
        studentId: r.studentId,
        status: r.status,
        date: attendanceDate
      }))
    });

    res.status(201).json({ message: 'Attendance marked', count: created.count });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAttendanceByStudent = async (req, res) => {
  try {
    const attendance = await prisma.attendance.findMany({
      where: { studentId: parseInt(req.params.studentId) },
      orderBy: { date: 'desc' }
    });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAttendanceByDate = async (req, res) => {
  try {
    const date = new Date(req.params.date);
    date.setHours(0, 0, 0, 0);
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);

    const attendance = await prisma.attendance.findMany({
      where: { date: { gte: date, lt: nextDay } },
      include: { student: true }
    });

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await prisma.student.count();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayPresent = await prisma.attendance.count({
      where: { date: { gte: today, lt: tomorrow }, status: 'Present' }
    });

    const todayAbsent = await prisma.attendance.count({
      where: { date: { gte: today, lt: tomorrow }, status: 'Absent' }
    });

    res.json({ totalStudents, todayPresent, todayAbsent });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getAttendanceHistory = async (req, res) => {
  try {
    // Get all attendance records grouped by date and department
    const records = await prisma.attendance.findMany({
      include: { student: true },
      orderBy: { date: 'desc' }
    });

    // Group by date + department
    const grouped = {};

    records.forEach(record => {
      const dateKey = record.date.toISOString().split('T')[0];
      const dept = record.student.department;
      const key = `${dateKey}__${dept}`;

      if (!grouped[key]) {
        grouped[key] = {
          date: dateKey,
          department: dept,
          present: 0,
          absent: 0,
          total: 0
        };
      }

      if (record.status === 'Present') grouped[key].present += 1;
      else grouped[key].absent += 1;
      grouped[key].total += 1;
    });

    // Sort by date descending
    const result = Object.values(grouped).sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = {
  markAttendance,
  getAttendanceByStudent,
  getAttendanceByDate,
  getDashboardStats,
  getAttendanceHistory
};