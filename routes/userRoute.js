const { Router } = require("express");
const router = Router();

const {
  postRegister,
  postLogin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUser,
} = require("../controllers/user.controller");

const validateSchema = (schema) => (req, res, next) => {
  const ValidationResult = schema.validate(req.body);
  if (ValidationResult.error) {
    return res.status(400).json({
      message: ValidationResult.error.details[0].message,
    });
  }
  next();
};

const {
  registerValidationSchema,
  UpdateValidationSchema,
} = require("../validation/usersValidation");

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Foydalanuvchilarni boshqarish API
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Yangi foydalanuvchini ro'yxatdan o'tkazish
 *     tags: [Users]
 *     description: Yangi foydalanuvchini bazaga qo'shadi.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *               - firstname
 *               - lastname
 *               - birthday
 *               - gender
 *               - address
 *               - phone
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               firstname:
 *                 type: string
 *               lastname:
 *                 type: string
 *               birthday:
 *                 type: string
 *               gender:
 *                 type: string
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       201:
 *         description: Foydalanuvchi muvaffaqiyatli yaratildi.
 *       400:
 *         description: Validation xatosi.
 *       500:
 *         description: Server xatosi.
 */
router.post(
  "/register",
  validateSchema(registerValidationSchema),
  postRegister,
);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: User login
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *       401:
 *         description: Username or password is invalid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: Server Error
 */
router.post("/login", postLogin);

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Barcha foydalanuvchilarni olish
 *     tags: [Users]
 *     description: Bazadagi barcha foydalanuvchilarni qaytaradi.
 *     responses:
 *       200:
 *         description: Foydalanuvchilar ro'yxati.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getUsers", getUsers);

/**
 * @swagger
 * /users/getUserById/{id}:
 *   get:
 *     summary: ID bo'yicha foydalanuvchini olish
 *     tags: [Users]
 *     description: Berilgan ID bo'yicha foydalanuvchini qaytaradi.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Foydalanuvchining ObjectId si.
 *     responses:
 *       200:
 *         description: Foydalanuvchi topildi.
 *       404:
 *         description: Foydalanuvchi topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getUserById/:id", getUserById);

/**
 * @swagger
 * /users/searchUser:
 *   get:
 *     summary: Foydalanuvchini qidirish
 *     tags: [Users]
 *     description: Username, firstname yoki lastname bo'yicha qidirish.
 *     parameters:
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *         description: Username
 *     responses:
 *       200:
 *         description: Qidiruv natijalari.
 *       500:
 *         description: Server xatosi.
 */
router.get("/searchUser", searchUser);

/**
 * @swagger
 * /users/updateUser/{id}:
 *   put:
 *     summary: Foydalanuvchini yangilash
 *     tags: [Users]
 *     description: ID bo'yicha foydalanuvchini yangilaydi.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Foydalanuvchining ObjectId si.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               firstname:
 *                 type: string
 *               lastname:
 *                 type: string
 *               birthday:
 *                 type: string
 *               gender:
 *                 type: string
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *               car_id:
 *                 type: string
 *               house_id:
 *                 type: string
 *               edu_id:
 *                 type: string
 *     responses:
 *       200:
 *         description: Foydalanuvchi muvaffaqiyatli yangilandi.
 *       400:
 *         description: Validation xatosi.
 *       404:
 *         description: Foydalanuvchi topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.put(
  "/updateUser/:id",
  validateSchema(UpdateValidationSchema),
  updateUser,
);

/**
 * @swagger
 * /users/deleteUser/{id}:
 *   delete:
 *     summary: Foydalanuvchini o'chirish
 *     tags: [Users]
 *     description: ID bo'yicha foydalanuvchini o'chiradi.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Foydalanuvchining ObjectId si.
 *     responses:
 *       200:
 *         description: Foydalanuvchi muvaffaqiyatli o'chirildi.
 *       404:
 *         description: Foydalanuvchi topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.delete("/deleteUser/:id", deleteUser);

module.exports = router;
