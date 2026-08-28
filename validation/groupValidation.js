const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerGroupValidationSchema = Joi.object({
  group_name: Joi.string().required().trim().min(2).max(100),
  lesson_start_time: Joi.string().required().trim(),
  lesson_continuous: Joi.string().required().trim(),
  lesson_week_day: Joi.string().required().trim(),
  room_number: Joi.string().optional().trim(),
  room_floor: Joi.number().integer().min(0).optional(),
  branch_id: id.required(),
  group_stage_id: id.required(),
  lessons_quant: Joi.number().integer().min(0).optional(),
  is_active: Joi.boolean().optional(),
});
const updateGroupValidationSchema = Joi.object({
  group_name: Joi.string().trim().min(2).max(100),
  lesson_start_time: Joi.string().trim(),
  lesson_continuous: Joi.string().trim(),
  lesson_week_day: Joi.string().trim(),
  room_number: Joi.string().trim(),
  room_floor: Joi.number().integer().min(0),
  branch_id: id,
  group_stage_id: id,
  lessons_quant: Joi.number().integer().min(0),
  is_active: Joi.boolean(),
});

module.exports = { registerGroupValidationSchema, updateGroupValidationSchema };
