const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerGroupStuffValidationSchema = Joi.object({
  group_id: id.required(),
  stuff_id: id.required(),
});
const updateGroupStuffValidationSchema = Joi.object({
  group_id: id,
  stuff_id: id,
});

module.exports = {
  registerGroupStuffValidationSchema,
  updateGroupStuffValidationSchema,
};
