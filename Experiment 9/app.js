const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.log("MongoDB Connection Error:", err));

// Student Schema
const studentSchema = new mongoose.Schema({
    rollNo: {
        type: Number,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    }
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// POST - Add a new student
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student added successfully!",
            student
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET - Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT - Update student by ID
app.put('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student updated successfully!",
            student
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE - Delete student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student deleted successfully!"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server after MongoDB connection
mongoose.connection.once('open', () => {
    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
});