const { Router } = require("express");
const router = Router();
const {
  createBranch,
  getBranches,
  getBranchById,
  updateBranch,
  deleteBranch,
} = require("../controllers/branchController");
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
  registerBranchValidationSchema,
  updateBranchValidationSchema,
} = require("../validation/branchValidation");

/**
 * @swagger
 * tags:
 *   name: Branch
 *   description: Filiallarni boshqarish API
 */
/**
 * @swagger
 * /api/branches:
 *   post:
 *     summary: Yangi filial yaratish
 *     tags: [Branch]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, address, call_number]
 *             properties:
 *               name: { type: string, example: Namangan filiali }
 *               address: { type: string, example: Namangan shahar }
 *               call_number: { type: string, example: "+998901234567" }
 *     responses:
 *       201: { description: Filial yaratildi }
 */
router.post("/", validate(registerBranchValidationSchema), createBranch);
/**
 * @swagger
 * /api/branches:
 *   get:
 *     summary: Barcha filiallarni olish
 *     tags: [Branch]
 *     responses:
 *       200: { description: Filiallar ro'yxati }
 */
router.get("/", getBranches);
/**
 * @swagger
 * /api/branches/{id}:
 *   get:
 *     summary: ID bo'yicha filial olish
 *     tags: [Branch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Filial topildi }
 *       404: { description: Filial topilmadi }
 */
router.get("/:id", getBranchById);
/**
 * @swagger
 * /api/branches/{id}:
 *   patch:
 *     summary: Filialni yangilash
 *     tags: [Branch]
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
 *               name: { type: string, example: Namangan filiali }
 *               address: { type: string, example: Namangan shahar }
 *               call_number: { type: string, example: "+998901234567" }
 *     responses:
 *       200: { description: Filial yangilandi }
 */
router.patch("/:id", validate(updateBranchValidationSchema), updateBranch);
/**
 * @swagger
 * /api/branches/{id}:
 *   delete:
 *     summary: Filialni o'chirish
 *     tags: [Branch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Filial o'chirildi }
 */
router.delete("/:id", deleteBranch);

module.exports = router;
