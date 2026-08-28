const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);
const phone = Joi.string().pattern(/^\+998\d{9}$/);

const registerStudentValidationSchema = Joi.object({
  lid_id: id.optional(),
  first_name: Joi.string().required().trim().min(2).max(50),
  last_name: Joi.string().required().trim().min(2).max(50),
  phone_number: phone.required(),
  bithday: Joi.date().optional(),
  gender: Joi.string().valid("male", "female").optional(),
});
const updateStudentValidationSchema = Joi.object({
  lid_id: id,
  first_name: Joi.string().trim().min(2).max(50),
  last_name: Joi.string().trim().min(2).max(50),
  phone_number: phone,
  bithday: Joi.date(),
  gender: Joi.string().valid("male", "female"),
});

module.exports = {
  registerStudentValidationSchema,
  updateStudentValidationSchema,
};
