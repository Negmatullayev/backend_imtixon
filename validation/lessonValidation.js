const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerLessonValidationSchema = Joi.object({
  lesson_theme: Joi.string().required().trim().min(2).max(255),
  lesson_number: Joi.number().required().integer().min(1),
  group_id: id.required(),
  lesson_date: Joi.date().required(),
});
const updateLessonValidationSchema = Joi.object({
  lesson_theme: Joi.string().trim().min(2).max(255),
  lesson_number: Joi.number().integer().min(1),
  group_id: id,
  lesson_date: Joi.date(),
});

module.exports = {
  registerLessonValidationSchema,
  updateLessonValidationSchema,
};
