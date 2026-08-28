const { Router } = require("express");
const router = Router();
const {
  postRegister,
  postLogin,
  getStuffs,
  getStuffById,
  updateStuff,
  deleteStuff,
  searchStuff,
} = require("../controllers/stuffController");
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error)
    return res.status(400).json({
      success: false,
      message: error.details.map((detail) => detail.message).join(", "),
    });
  req.body = value;
  next();
};
const {
  registerStuffValidationSchema,
  updateStuffValidationSchema,
  loginStuffValidationSchema,
} = require("../validation/stuffValidation");

/**
 * @swagger
 * tags:
 *   name: Stuff
 *   description: Xodimlarni boshqarish API
 */
/**
 * @swagger
 * /stuff/register:
 *   post:
 *     summary: Yangi xodim ro'yxatdan o'tkazish
 *     tags: [Stuff]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number, login, parol]
 *             properties:
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string }
 *               login: { type: string }
 *               parol: { type: string }
 *               is_active: { type: boolean }
 *     responses:
 *       201: { description: Xodim yaratildi }
 *       400: { description: Login mavjud }
 */
router.post("/register", validate(registerStuffValidationSchema), postRegister);
/**
 * @swagger
 * /stuff/login:
 *   post:
 *     summary: Xodim login
 *     tags: [Stuff]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [login, parol]
 *             properties:
 *               login: { type: string }
 *               parol: { type: string }
 *     responses:
 *       200: { description: Login muvaffaqiyatli }
 *       401: { description: Login yoki parol noto'g'ri }
 */
router.post("/login", validate(loginStuffValidationSchema), postLogin);
/**
 * @swagger
 * /stuff:
 *   get:
 *     summary: Barcha xodimlarni olish
 *     tags: [Stuff]
 *     responses:
 *       200: { description: Xodimlar ro'yxati }
 */
router.get("/", getStuffs);
/**
 * @swagger
 * /stuff/search:
 *   get:
 *     summary: Xodim qidirish
 *     tags: [Stuff]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Qidiruv natijasi }
 */
router.get("/search", searchStuff);
/**
 * @swagger
 * /stuff/{id}:
 *   get:
 *     summary: ID bo'yicha xodim olish
 *     tags: [Stuff]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Xodim topildi }
 *       404: { description: Xodim topilmadi }
 */
router.get("/:id", getStuffById);
/**
 * @swagger
 * /stuff/{id}:
 *   patch:
 *     summary: Xodimni yangilash
 *     tags: [Stuff]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string, example: "+998901234567" }
 *               login: { type: string }
 *               parol: { type: string, format: password }
 *               is_active: { type: boolean }
 *     responses:
 *       200: { description: Xodim yangilandi }
 */
router.patch("/:id", validate(updateStuffValidationSchema), updateStuff);
/**
 * @swagger
 * /stuff/{id}:
 *   delete:
 *     summary: Xodimni o'chirish
 *     tags: [Stuff]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Xodim o'chirildi }
 */
router.delete("/:id", deleteStuff);

module.exports = router;
