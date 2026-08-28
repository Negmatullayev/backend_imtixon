const { Router } = require("express");
const router = Router();
const {
  createStage,
  getStages,
  getStageById,
  updateStage,
  deleteStage,
} = require("../controllers/stageController");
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
  registerStageValidationSchema,
  updateStageValidationSchema,
} = require("../validation/stageValidation");

/**
 * @swagger
 * tags:
 *   name: Stage
 *   description: Stage boshqarish API
 */
/**
 * @swagger
 * /api/stages:
 *   post:
 *     summary: Yangi stage yaratish
 *     tags: [Stage]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: Yangi lid }
 *     responses:
 *       201: { description: Stage yaratildi }
 */
router.post("/", validate(registerStageValidationSchema), createStage);
/**
 * @swagger
 * /api/stages:
 *   get:
 *     summary: Barcha stage larni olish
 *     tags: [Stage]
 *     responses:
 *       200: { description: Stage lar ro'yxati }
 */
router.get("/", getStages);
/**
 * @swagger
 * /api/stages/{id}:
 *   get:
 *     summary: ID bo'yicha stage olish
 *     tags: [Stage]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Stage topildi }
 *       404: { description: Stage topilmadi }
 */
router.get("/:id", getStageById);
/**
 * @swagger
 * /api/stages/{id}:
 *   patch:
 *     summary: Stage yangilash
 *     tags: [Stage]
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
 *               name: { type: string, example: Yangi lid }
 *     responses:
 *       200: { description: Stage yangilandi }
 */
router.patch("/:id", validate(updateStageValidationSchema), updateStage);
/**
 * @swagger
 * /api/stages/{id}:
 *   delete:
 *     summary: Stage o'chirish
 *     tags: [Stage]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Stage o'chirildi }
 */
router.delete("/:id", deleteStage);

module.exports = router;
