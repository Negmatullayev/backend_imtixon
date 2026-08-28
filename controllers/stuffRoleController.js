const { StuffRole } = require("../models/StuffRoleSchema");
const { createCrudController } = require("./crudController");

const {
  create: createStuffRole,
  getAll: getStuffRoles,
  getById: getStuffRoleById,
  update: updateStuffRole,
  remove: deleteStuffRole,
} = createCrudController({
  Model: StuffRole,
  name: "Stuff role",
  plural: "stuff roles",
  populate: ["stuff_id", "role_id"],
});

module.exports = {
  createStuffRole,
  getStuffRoles,
  getStuffRoleById,
  updateStuffRole,
  deleteStuffRole,
};
