const {
  createGroupStuff,
  getGroupStuffs,
  getGroupStuffById,
  updateGroupStuff,
  deleteGroupStuff,
} = require("../controllers/groupStuffController");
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
  registerGroupStuffValidationSchema,
  updateGroupStuffValidationSchema,
} = require("../validation/groupStuffValidation");

/** @swagger
 * tags:
 *   name: GroupStuff
 *   description: Group va Stuff bog'lanishini boshqarish API
 */
/** @swagger
 * /api/group-stuff:
 *   post:
 *     summary: Group va Stuff bog'lanishini yaratish
 *     tags: [GroupStuff]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [group_id, stuff_id]
 *             properties:
 *               group_id: { type: string }
 *               stuff_id: { type: string }
 *     responses: { 201: { description: Bog'lanish yaratildi } }
 *   get:
 *     summary: Barcha GroupStuff yozuvlarini olish
 *     tags: [GroupStuff]
 *     responses: { 200: { description: Bog'lanishlar ro'yxati } }
 */
/** @swagger
 * /api/group-stuff/{id}:
 *   get:
 *     summary: ID bo'yicha GroupStuff olish
 *     tags: [GroupStuff]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish topildi } }
 *   patch:
 *     summary: GroupStuffni yangilash
 *     tags: [GroupStuff]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_id: { type: string }
 *               stuff_id: { type: string }
 *     responses: { 200: { description: Bog'lanish yangilandi } }
 *   delete:
 *     summary: GroupStuffni o'chirish
 *     tags: [GroupStuff]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: string } }]
 *     responses: { 200: { description: Bog'lanish o'chirildi } }
 */
router.post("/", validate(registerGroupStuffValidationSchema), createGroupStuff);
router.get("/", getGroupStuffs);
router.get("/:id", getGroupStuffById);
router.patch("/:id", validate(updateGroupStuffValidationSchema), updateGroupStuff);
router.delete("/:id", deleteGroupStuff);

module.exports = router;
