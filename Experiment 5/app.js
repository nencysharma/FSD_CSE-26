// Experiment 5: Create routes that handle GET, POST, PUT and DELETE in Node.js.

import express from 'express';

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Sample data
let students = [
    { id: 1, name: "Piyush", age: 20 },
    { id: 2, name: "Rahul", age: 21 },
    { id: 3, name: "Aman", age: 22 }
];

// 1. GET - Retrieve all students
app.get('/students', (req, res) => {
    res.status(200).json(students);
});

// 2. POST - Add a new student
app.post('/students', (req, res) => {
    const { name, age } = req.body;

    if (!name || !Number.isInteger(age) || age <= 0) {
        return res.status(400).send("Valid name and age are required!");
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// 3. PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found!");
    }

    const { name, age } = req.body;

    if (!name || !Number.isInteger(age) || age <= 0) {
        return res.status(400).send("Valid name and age are required!");
    }

    student.name = name;
    student.age = age;

    res.status(200).json({
        message: "Student updated successfully!",
        student
    });
});

// 4. DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found!");
    }

    students = students.filter(s => s.id !== id);

    res.status(200).send("Student deleted successfully!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});