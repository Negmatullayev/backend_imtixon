const { Router } = require("express");

const createCrudRouter = ({ create, getAll, getById, update, remove }) => {
  const router = Router();
  router.post("/", create);
  router.get("/", getAll);
  router.get("/:id", getById);
  router.patch("/:id", update);
  router.delete("/:id", remove);
  return router;
};

module.exports = { createCrudRouter };
