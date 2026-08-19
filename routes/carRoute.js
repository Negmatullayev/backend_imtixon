const { Router } = require("express");
const router = Router();

const {
  postCar,
  getCar,
  getCarById,
  updateCar,
  deleteCar,
  searchCar,
} = require("../controllers/car.controller");

const {
  carValidationSchema,
  UpdateCarValidationSchema,
} = require("../validation/carValitadion.js");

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
 *   name: Cars
 *   description: Mashinalarni boshqarish API
 */

/**
 * @swagger
 * /car/createCar:
 *   post:
 *     summary: Yangi mashina yaratish
 *     tags: [Cars]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - model
 *               - color
 *               - horsePower
 *               - carType
 *               - weight
 *               - gasoline
 *               - yearMachine
 *               - price
 *             properties:
 *               title:
 *                 type: string
 *               model:
 *                 type: string
 *               description:
 *                 type: string
 *               color:
 *                 type: string
 *               horsePower:
 *                 type: number
 *               carType:
 *                 type: string
 *               charning:
 *                 type: string
 *               weight:
 *                 type: string
 *               gasoline:
 *                 type: string
 *               yearMachine:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Mashina muvaffaqiyatli yaratildi.
 *       400:
 *         description: Validation xatosi.
 *       500:
 *         description: Server xatosi.
 */
router.post("/createCar", validateSchema(carValidationSchema), postCar);

/**
 * @swagger
 * /car/getCar:
 *   get:
 *     summary: Barcha mashinalarni olish
 *     tags: [Cars]
 *     responses:
 *       200:
 *         description: Mashinalar ro'yxati.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getCar", getCar);

/**
 * @swagger
 * /car/getCarById/{id}:
 *   get:
 *     summary: ID bo'yicha mashinani olish
 *     tags: [Cars]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mashina topildi.
 *       404:
 *         description: Mashina topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.get("/getCarById/:id", getCarById);

/**
 * @swagger
 * /car/updateCar/{id}:
 *   put:
 *     summary: Mashinani yangilash
 *     tags: [Cars]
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
 *               title:
 *                 type: string
 *               model:
 *                 type: string
 *               description:
 *                 type: string
 *               color:
 *                 type: string
 *               horsePower:
 *                 type: number
 *               carType:
 *                 type: string
 *               charning:
 *                 type: string
 *               weight:
 *                 type: string
 *               gasoline:
 *                 type: string
 *               yearMachine:
 *                 type: string
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Mashina muvaffaqiyatli yangilandi.
 *       400:
 *         description: Validation xatosi.
 *       404:
 *         description: Mashina topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.put(
  "/updateCar/:id",
  validateSchema(UpdateCarValidationSchema),
  updateCar,
);

/**
 * @swagger
 * /car/deleteCar/{id}:
 *   delete:
 *     summary: Mashinani o'chirish
 *     tags: [Cars]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mashina muvaffaqiyatli o'chirildi.
 *       404:
 *         description: Mashina topilmadi.
 *       500:
 *         description: Server xatosi.
 */
router.delete("/deleteCar/:id", deleteCar);

/**
 * @swagger
 * /car/searchCar:
 *   get:
 *     summary: Mashinani qidirish
 *     tags: [Cars]
 *     parameters:
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari.
 *       400:
 *         description: Noto'g'ri search query.
 *       500:
 *         description: Server xatosi.
 */
router.get("/searchCar", searchCar);

module.exports = router;
