const { Group } = require("../models/GroupSchema");
const { createCrudController } = require("./crudController");

const {
  create: createGroup,
  getAll: getGroups,
  getById: getGroupById,
  update: updateGroup,
  remove: deleteGroup,
} = createCrudController({
  Model: Group,
  name: "Group",
  plural: "groups",
  populate: ["branch_id", "group_stage_id"],
});

const searchGroup = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query)
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    const groups = await Group.find({
      group_name: { $regex: query, $options: "i" },
    }).populate("branch_id group_stage_id");
    res.json({ success: true, innerData: groups });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
  searchGroup,
};
