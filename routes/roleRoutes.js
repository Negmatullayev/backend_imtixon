const {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
} = require("../controllers/roleController");
const { Router } = require("express");
const router = Router();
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
  registerRoleValidationSchema,
  updateRoleValidationSchema,
} = require("../validation/roleValidation");

/** @swagger
 * tags:
 *   name: Role
 *   description: Rollarni boshqarish API
 */
/** @swagger
 * /roles:
 *   post:
 *     summary: Yangi role yaratish
 *     tags: [Role]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: Administrator }
 *     responses:
 *       201: { description: Role yaratildi }
 *   get:
 *     summary: Barcha rollarni olish
 *     tags: [Role]
 *     responses:
 *       200: { description: Rollar ro'yxati }
 */
/** @swagger
 * /roles/{id}:
 *   get:
 *     summary: ID bo'yicha role olish
 *     tags: [Role]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Role topildi } }
 *   patch:
 *     summary: Roleni yangilash
 *     tags: [Role]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: Administrator }
 *     responses: { 200: { description: Role yangilandi } }
 *   delete:
 *     summary: Roleni o'chirish
 *     tags: [Role]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Role o'chirildi } }
 */
router.post("/", validate(registerRoleValidationSchema), createRole);
router.get("/", getRoles);
router.get("/:id", getRoleById);
router.patch("/:id", validate(updateRoleValidationSchema), updateRole);
router.delete("/:id", deleteRole);

module.exports = router;
