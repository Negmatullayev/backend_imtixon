const {
  createGroupStuff,
  getGroupStuffs,
  getGroupStuffById,
  updateGroupStuff,
  deleteGroupStuff,
} = require("../controllers/groupStuffController");
const { createCrudRouter } = require("./routeFactory");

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
module.exports = createCrudRouter({
  create: createGroupStuff,
  getAll: getGroupStuffs,
  getById: getGroupStuffById,
  update: updateGroupStuff,
  remove: deleteGroupStuff,
});
