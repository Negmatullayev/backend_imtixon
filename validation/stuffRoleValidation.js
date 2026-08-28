const Joi = require("joi");
const id = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

const registerStuffRoleValidationSchema = Joi.object({
  stuff_id: id.required(),
  role_id: id.required(),
});
const updateStuffRoleValidationSchema = Joi.object({
  stuff_id: id,
  role_id: id,
});

module.exports = {
  registerStuffRoleValidationSchema,
  updateStuffRoleValidationSchema,
};
