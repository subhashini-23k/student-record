
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

// POST API
app.post("/api/students", async (req, res) => {
    try {
        const { name, age, marks, class: studentClass } = req.body;

        const student = new Student({
            name,
            age,
            marks,
            class: studentClass
        });

        await student.save();

        res.status(201).json({
            success: true,
            message: "Student saved successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET API
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json({
            success: true,
            students
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
