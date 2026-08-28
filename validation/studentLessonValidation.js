const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerStudentLessonValidationSchema = Joi.object({
  lesson_id: id.required(),
  student_id: id.required(),
  is_there: Joi.boolean().optional(),
  reason: Joi.string().optional().trim().max(500),
  be_paid: Joi.boolean().optional(),
});
const updateStudentLessonValidationSchema = Joi.object({
  lesson_id: id,
  student_id: id,
  is_there: Joi.boolean(),
  reason: Joi.string().trim().max(500),
  be_paid: Joi.boolean(),
});

module.exports = {
  registerStudentLessonValidationSchema,
  updateStudentLessonValidationSchema,
};
