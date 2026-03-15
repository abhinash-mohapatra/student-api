require("dotenv").config();



const express = require("express");
const mongoose = require("mongoose");

const studentRoutes = require("./routes/studentRoutes");


const app = express();

app.use(express.json());
 
 


//mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));




app.use("/", studentRoutes);


/*
///////////////////////////////////// Student Schema and Model ////////////////////////////////////
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});



const Student=mongoose.model("Student", studentSchema);






app.get("/", (req, res) => {
    res.send("Student API is running");
});

///////////////////////////////////////
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();
        res.json(savedStudent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
  });

////////////////////////////////////////
  app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


//////////////////////////////////
app.put("/students/:id", async (req, res) => {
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
});

////////////////////////////////////////////////////
app.delete("/students/:id", async (req, res) => {
    try {

        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student deleted successfully",
            deletedStudent
        });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }
});


*/
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});