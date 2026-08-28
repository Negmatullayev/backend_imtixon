const Joi = require("joi");
const phone = Joi.string().pattern(/^\+998\d{9}$/);
const password = Joi.string()
  .min(8)
  .max(30)
  .pattern(
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/\-=]).{8,}$/,
  );

const registerStuffValidationSchema = Joi.object({
  first_name: Joi.string().required().trim().min(2).max(50),
  last_name: Joi.string().required().trim().min(2).max(50),
  phone_number: phone.required(),
  login: Joi.string().required().trim().min(3).max(50),
  parol: password.required(),
  is_active: Joi.boolean().optional(),
});
const updateStuffValidationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50),
  last_name: Joi.string().trim().min(2).max(50),
  phone_number: phone,
  login: Joi.string().trim().min(3).max(50),
  parol: password,
  is_active: Joi.boolean(),
});

const loginStuffValidationSchema = Joi.object({
  login: Joi.string().required().trim().min(3).max(50),
  parol: password.required(),
});

module.exports = {
  registerStuffValidationSchema,
  updateStuffValidationSchema,
  loginStuffValidationSchema,
};
