const {
  createStuffRole,
  getStuffRoles,
  getStuffRoleById,
  updateStuffRole,
  deleteStuffRole,
} = require("../controllers/stuffRoleController");
const { createCrudRouter } = require("./routeFactory");

/** @swagger
 * tags:
 *   name: StuffRole
 *   description: Stuff va Role bog'lanishini boshqarish API
 */
/** @swagger
 * /api/stuff-roles:
 *   post:
 *     summary: Stuff va Role bog'lanishini yaratish
 *     tags: [StuffRole]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [stuff_id, role_id]
 *             properties:
 *               stuff_id:
 *                 type: string
 *                 format: object-id
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Bazadagi Stuff hujjatining _id qiymati
 *                 example: 6a8fcba211b43b19b26cb684
 *               role_id:
 *                 type: string
 *                 format: object-id
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 description: Bazadagi Role hujjatining _id qiymati
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       201: { description: Bog'lanish yaratildi }
 *       400: { description: ID formati noto'g'ri }
 *       500: { description: Server xatosi }
 *   get:
 *     summary: Barcha StuffRole yozuvlarini olish
 *     tags: [StuffRole]
 *     responses: { 200: { description: Bog'lanishlar ro'yxati } }
 */
/** @swagger
 * /api/stuff-roles/{id}:
 *   get:
 *     summary: ID bo'yicha StuffRole olish
 *     tags: [StuffRole]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: StuffRole hujjatining _id qiymati, stuff_id emas
 *         schema:
 *           type: string
 *           format: object-id
 *           pattern: '^[0-9a-fA-F]{24}$'
 *           example: 6a8fcd28b229dd0d5875c680
 *     responses:
 *       200: { description: Bog'lanish topildi }
 *       404: { description: Bog'lanish topilmadi }
 *   patch:
 *     summary: StuffRoleni yangilash
 *     tags: [StuffRole]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Yangilanadigan StuffRole hujjatining _id qiymati
 *         schema:
 *           type: string
 *           format: object-id
 *           pattern: '^[0-9a-fA-F]{24}$'
 *           example: 6a8fcd28b229dd0d5875c680
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               stuff_id:
 *                 type: string
 *                 format: object-id
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 example: 6a8fcba211b43b19b26cb684
 *               role_id:
 *                 type: string
 *                 format: object-id
 *                 pattern: '^[0-9a-fA-F]{24}$'
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       200: { description: Bog'lanish yangilandi }
 *       400: { description: ID formati noto'g'ri }
 *       404: { description: Bog'lanish topilmadi }
 *   delete:
 *     summary: StuffRoleni o'chirish
 *     tags: [StuffRole]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O'chiriladigan StuffRole hujjatining _id qiymati
 *         schema:
 *           type: string
 *           format: object-id
 *           pattern: '^[0-9a-fA-F]{24}$'
 *           example: 6a8fcd28b229dd0d5875c680
 *     responses:
 *       200: { description: Bog'lanish o'chirildi }
 *       404: { description: Bog'lanish topilmadi }
 */
module.exports = createCrudRouter({
  create: createStuffRole,
  getAll: getStuffRoles,
  getById: getStuffRoleById,
  update: updateStuffRole,
  remove: deleteStuffRole,
});
