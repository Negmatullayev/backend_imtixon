const {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
} = require("../controllers/roleController");
const { createCrudRouter } = require("./routeFactory");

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
module.exports = createCrudRouter({
  create: createRole,
  getAll: getRoles,
  getById: getRoleById,
  update: updateRole,
  remove: deleteRole,
});
