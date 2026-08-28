const { StudentGroup } = require("../models/StudentGroupSchema");
const { createCrudController } = require("./crudController");

const {
  create: createStudentGroup,
  getAll: getStudentGroups,
  getById: getStudentGroupById,
  update: updateStudentGroup,
  remove: deleteStudentGroup,
} = createCrudController({
  Model: StudentGroup,
  name: "Student group",
  plural: "student groups",
  populate: ["student_id", "group_id"],
});

module.exports = {
  createStudentGroup,
  getStudentGroups,
  getStudentGroupById,
  updateStudentGroup,
  deleteStudentGroup,
};
