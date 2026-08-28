const { Student } = require("../models/StudentSchema");
const { createCrudController } = require("./crudController");

const {
  create: createStudent,
  getAll: getStudents,
  getById: getStudentById,
  update: updateStudent,
  remove: deleteStudent,
} = createCrudController({
  Model: Student,
  name: "Student",
  plural: "students",
  populate: ["lid_id"],
});

const searchStudent = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query)
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    const students = await Student.find({
      $or: ["first_name", "last_name", "phone_number"].map((field) => ({
        [field]: { $regex: query, $options: "i" },
      })),
    }).populate("lid_id");
    res.json({ success: true, innerData: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudent,
};
