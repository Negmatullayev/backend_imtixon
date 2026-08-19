const { Router } = require("express");
const router = Router();

const {
  postHouse,
  getHouse,
  getHouseById,
  updateHouse,
  deleteHouse,
  searchHouse,
} = require("../controllers/house.controller.js");

const {
  houseValidationSchema,
  UpdateHouseValidationSchema,
} = require("../validation/houseValidation.js");

const validateSchema = (schema) => (req, res, next) => {
  const ValidationResult = schema.validate(req.body);

  if (ValidationResult.error) {
    return res.status(400).json({
      message: ValidationResult.error.details[0].message,
    });
  }

  next();
};

/**
 * @swagger
 * tags:
 *   name: House
 *   description: Uylarni boshqarish API
 */

/**
 * @swagger
 * /api/house/createHouse:
 *   post:
 *     summary: Yangi uy qo'shish
 *     tags: [House]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - region
 *               - city
 *               - houseMembers
 *               - street
 *               - location
 *             properties:
 *               region:
 *                 type: string
 *               city:
 *                 type: string
 *               houseMembers:
 *                 type: number
 *               street:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Uy muvaffaqiyatli qo'shildi
 *       400:
 *         description: Noto'g'ri so'rov ma'lumotlari
 *       500:
 *         description: Server ichki xatosi
 */
router.post("/createHouse", validateSchema(houseValidationSchema), postHouse);

/**
 * @swagger
 * /api/house/getHouse:
 *   get:
 *     summary: Barcha uylarni olish
 *     tags: [House]
 *     responses:
 *       200:
 *         description: Uylar ro'yxati muvaffaqiyatli olindi
 *       500:
 *         description: Server ichki xatosi
 */
router.get("/getHouse", getHouse);

/**
 * @swagger
 * /api/house/getHouseById/{id}:
 *   get:
 *     summary: ID bo'yicha uyni olish
 *     tags: [House]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Uy topildi
 *       404:
 *         description: Uy topilmadi
 *       500:
 *         description: Server ichki xatosi
 */
router.get("/getHouseById/:id", getHouseById);

/**
 * @swagger
 * /api/house/searchHouse:
 *   get:
 *     summary: Shahar yoki viloyat bo'yicha uy qidirish
 *     tags: [House]
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       500:
 *         description: Server ichki xatosi
 */
router.get("/searchHouse", searchHouse);

/**
 * @swagger
 * /api/house/updateHouse/{id}:
 *   put:
 *     summary: ID bo'yicha uyni yangilash
 *     tags: [House]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               region:
 *                 type: string
 *               city:
 *                 type: string
 *               houseMembers:
 *                 type: number
 *               street:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Uy muvaffaqiyatli yangilandi
 *       400:
 *         description: Noto'g'ri so'rov ma'lumotlari
 *       404:
 *         description: Uy topilmadi
 *       500:
 *         description: Server ichki xatosi
 */
router.put(
  "/updateHouse/:id",
  validateSchema(UpdateHouseValidationSchema),
  updateHouse,
);

/**
 * @swagger
 * /api/house/deleteHouse/{id}:
 *   delete:
 *     summary: ID bo'yicha uyni o'chirish
 *     tags: [House]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Uy muvaffaqiyatli o'chirildi
 *       404:
 *         description: Uy topilmadi
 *       500:
 *         description: Server ichki xatosi
 */
router.delete("/deleteHouse/:id", deleteHouse);

module.exports = router;
