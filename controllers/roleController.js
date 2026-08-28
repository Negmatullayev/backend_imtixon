const { Role } = require("../models/RoleSchema");
const { createCrudController } = require("./crudController");

const {
  create: createRole,
  getAll: getRoles,
  getById: getRoleById,
  update: updateRole,
  remove: deleteRole,
} = createCrudController({ Model: Role, name: "Role", plural: "roles" });

module.exports = { createRole, getRoles, getRoleById, updateRole, deleteRole };
