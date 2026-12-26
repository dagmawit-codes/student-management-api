const express = require("express");

const router = express.Router();

// Temporary student database
let students = [
  {
    id: 1,
    name: "Abebe Kebede",
    email: "abebe@gmail.com",
    course: "Computer Science",
    age: 21,
  },
  {
    id: 2,
    name: "Sara Ahmed",
    email: "sara@gmail.com",
    course: "Software Engineering",
    age: 22,
  },
];

// CREATE - Add a new student
router.post("/", (req, res) => {
  const { name, email, course, age } = req.body;

  if (!name || !email || !course || age === undefined) {
    return res.status(400).json({
      message: "Please provide name, email, course, and age",
    });
  }

  const newStudent = {
    id:
      students.length > 0
        ? Math.max(...students.map((student) => student.id)) + 1
        : 1,
    name,
    email,
    course,
    age,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully",
    student: newStudent,
  });
});

// READ - Get all students
router.get("/", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    students: students,
  });
});

// READ - Get one student by ID
router.get("/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json({
    message: "Student retrieved successfully",
    student: student,
  });
});

// UPDATE - Modify a student
router.put("/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((s) => s.id === studentId);

  // Check if student exists
  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const { name, email, course, age } = req.body;

  // Update student information
  if (name !== undefined) student.name = name;
  if (email !== undefined) student.email = email;
  if (course !== undefined) student.course = course;
  if (age !== undefined) student.age = age;

  res.status(200).json({
    message: "Student updated successfully",
    student: student,
  });
});

// DELETE - Remove a student
router.delete("/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const studentIndex = students.findIndex(
    (student) => student.id === studentId,
  );

  // Check if student exists
  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  // Remove student from array
  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent[0],
  });
});

module.exports = router;
