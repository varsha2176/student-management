const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await prisma.student.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const createStudent = async (req, res) => {
  try {
    const { fullName, rollNumber, email, phone, department, dob, address } = req.body;

    const existing = await prisma.student.findUnique({ where: { rollNumber } });
    if (existing) return res.status(400).json({ message: 'Roll number already exists' });

    const student = await prisma.student.create({
      data: { fullName, rollNumber, email, phone, department, dob: new Date(dob), address }
    });

    res.status(201).json({ message: 'Student created', student });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { fullName, email, phone, department, dob, address } = req.body;

    const student = await prisma.student.update({
      where: { id: parseInt(req.params.id) },
      data: { fullName, email, phone, department, dob: new Date(dob), address }
    });

    res.json({ message: 'Student updated', student });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    await prisma.student.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };