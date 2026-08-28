const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerStudentGroupValidationSchema = Joi.object({
  student_id: id.required(),
  group_id: id.required(),
});
const updateStudentGroupValidationSchema = Joi.object({
  student_id: id,
  group_id: id,
});

module.exports = {
  registerStudentGroupValidationSchema,
  updateStudentGroupValidationSchema,
};
