const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  roll: {
    type: Number,
    required: true
  },
  department: {
    type: String
  },
  email: {
    type: String,
    unique: true
  }
});

module.exports = mongoose.model("Student", studentSchema);