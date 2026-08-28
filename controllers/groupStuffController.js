const { GroupStuff } = require("../models/GroupStuffSchema");
const { createCrudController } = require("./crudController");

const {
  create: createGroupStuff,
  getAll: getGroupStuffs,
  getById: getGroupStuffById,
  update: updateGroupStuff,
  remove: deleteGroupStuff,
} = createCrudController({
  Model: GroupStuff,
  name: "Group stuff",
  plural: "group stuffs",
  populate: ["group_id", "stuff_id"],
});

module.exports = {
  createGroupStuff,
  getGroupStuffs,
  getGroupStuffById,
  updateGroupStuff,
  deleteGroupStuff,
};
