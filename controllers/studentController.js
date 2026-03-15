const Student = require("../models/Student");



exports.createStudent = async (req, res) => {
    try {

        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.json(savedStudent);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
};





exports.getStudents = async (req, res) => {
    try {

        const students = await Student.find();

        res.json(students);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
};




exports.updateStudent = async (req, res) => {
    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" }
        );

        res.json(updatedStudent);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
};




exports.deleteStudent = async (req, res) => {
    try {

        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student deleted successfully",
            deletedStudent
        });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
};