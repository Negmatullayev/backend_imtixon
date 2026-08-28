const { LidStatus } = require("../models/LidStatusSchema");
const { createCrudController } = require("./crudController");

const {
  create: createLidStatus,
  getAll: getLidStatuses,
  getById: getLidStatusById,
  update: updateLidStatus,
  remove: deleteLidStatus,
} = createCrudController({
  Model: LidStatus,
  name: "Lid status",
  plural: "lid statuses",
});

module.exports = {
  createLidStatus,
  getLidStatuses,
  getLidStatusById,
  updateLidStatus,
  deleteLidStatus,
};
