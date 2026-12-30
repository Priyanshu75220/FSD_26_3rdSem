const mongoose = require("mongoose");
const Student = require("../models/Student");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const handleError = (res, error) => {
  if (error.code === 11000) {
    return res.status(400).json({ message: "A student with this email already exists." });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
};

// POST /students - Create a student
exports.createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;
    const student = await Student.create({ name, email, age, course, enrollmentDate });
    return res.status(201).json(student);
  } catch (error) {
    return handleError(res, error);
  }
};

// GET /students - Get all students; optional ?minAge=20
exports.getStudents = async (req, res) => {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (!Number.isFinite(minAge) || minAge < 0) {
        return res.status(400).json({ message: "minAge must be a valid non-negative number." });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return handleError(res, error);
  }
};

// GET /students/:id - Get one student
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    return res.status(200).json(student);
  } catch (error) {
    return handleError(res, error);
  }
};

// PUT /students/:id - Update student details
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }

    const allowedFields = ["name", "email", "age", "course", "enrollmentDate"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one valid field to update." });
    }

    const student = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    return res.status(200).json(student);
  } catch (error) {
    return handleError(res, error);
  }
};

// DELETE /students/:id - Delete a student
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }

    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    return res.status(200).json({ message: "Student deleted successfully.", student });
  } catch (error) {
    return handleError(res, error);
  }
};
