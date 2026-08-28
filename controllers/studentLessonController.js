const { StudentLesson } = require("../models/StudentLessonSchema");
const { createCrudController } = require("./crudController");

const {
  create: createStudentLesson,
  getAll: getStudentLessons,
  getById: getStudentLessonById,
  update: updateStudentLesson,
  remove: deleteStudentLesson,
} = createCrudController({
  Model: StudentLesson,
  name: "Student lesson",
  plural: "student lessons",
  populate: ["lesson_id", "student_id"],
});

module.exports = {
  createStudentLesson,
  getStudentLessons,
  getStudentLessonById,
  updateStudentLesson,
  deleteStudentLesson,
};
