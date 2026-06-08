const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseName: String,
  courseCode: String,
  credit: Number
});

module.exports = mongoose.model("Course", courseSchema);