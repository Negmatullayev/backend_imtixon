const { Lesson } = require("../models/LessonSchema");
const { createCrudController } = require("./crudController");

const {
  create: createLesson,
  getAll: getLessons,
  getById: getLessonById,
  update: updateLesson,
  remove: deleteLesson,
} = createCrudController({
  Model: Lesson,
  name: "Lesson",
  plural: "lessons",
  populate: ["group_id"],
});

module.exports = {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
};
