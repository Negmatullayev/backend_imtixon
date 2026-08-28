const { Branch } = require("../models/BranchSchema");
const { createCrudController } = require("./crudController");

const {
  create: createBranch,
  getAll: getBranches,
  getById: getBranchById,
  update: updateBranch,
  remove: deleteBranch,
} = createCrudController({ Model: Branch, name: "Branch", plural: "branches" });

module.exports = {
  createBranch,
  getBranches,
  getBranchById,
  updateBranch,
  deleteBranch,
};
