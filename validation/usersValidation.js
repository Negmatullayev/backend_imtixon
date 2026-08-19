const Joi = require("joi");

const registerValidationSchema = Joi.object({
  username: Joi.string().required().trim().min(3).max(30),
  password: Joi.string()
    .required()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/\-=]).{8,}$/,
    ),
  firstname: Joi.string(),
  lastname: Joi.string(),
  birthday: Joi.string().optional(),
  gender: Joi.string().valid("male", "female").required(),
  address: Joi.string(),
  phone: Joi.string().pattern(/^\+998\d{9}$/),
});

const UpdateValidationSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30),
  password: Joi.string()
    .optional()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/\-=]).{8,}$/,
    ),
  firstname: Joi.string().optional(),
  lastname: Joi.string().optional(),
  birthday: Joi.string().optional(),
  gender: Joi.string().valid("male", "female").required(),
  address: Joi.string().optional(),
  phone: Joi.string()
    .pattern(/^\+998\d{9}$/)
    .optional(),
});

module.exports = {
  registerValidationSchema,
  UpdateValidationSchema,
};
