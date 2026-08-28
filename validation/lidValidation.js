const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);
const phone = Joi.string().pattern(/^\+998\d{9}$/);

const registerLidValidationSchema = Joi.object({
  first_name: Joi.string().required().trim().min(2).max(50),
  last_name: Joi.string().required().trim().min(2).max(50),
  phone_number: phone.required(),
  lid_stage_id: id.optional(),
  test_date: Joi.date().optional(),
  trial_lesson_date: Joi.date().optional(),
  trial_lesson_time: Joi.string().optional().trim(),
  trial_lesson_group_id: id.optional(),
  lid_status_id: id.optional(),
  cancel_reason_id: id.optional(),
});
const updateLidValidationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50),
  last_name: Joi.string().trim().min(2).max(50),
  phone_number: phone,
  lid_stage_id: id,
  test_date: Joi.date(),
  trial_lesson_date: Joi.date(),
  trial_lesson_time: Joi.string().trim(),
  trial_lesson_group_id: id,
  lid_status_id: id,
  cancel_reason_id: id,
});

module.exports = { registerLidValidationSchema, updateLidValidationSchema };
