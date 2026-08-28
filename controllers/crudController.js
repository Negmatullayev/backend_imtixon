const getErrorStatus = (error) => {
  if (error.name === "ValidationError" || error.name === "CastError") return 400;
  if (error.code === 11000) return 409;
  return 500;
};

const createCrudController = ({ Model, name, plural, populate = [] }) => {
  const withPopulate = (query) =>
    populate.reduce((result, field) => result.populate(field), query);

  const create = async (req, res) => {
    try {
      const document = await Model.create(req.body);
      res
        .status(201)
        .json({
          success: true,
          message: `${name} created successfully`,
          innerData: document,
        });
    } catch (error) {
      res.status(getErrorStatus(error)).json({ success: false, message: error.message });
    }
  };

  const getAll = async (req, res) => {
    try {
      const documents = await withPopulate(Model.find({}));
      res.json({
        success: true,
        message: `All ${plural}`,
        innerData: documents,
      });
    } catch (error) {
      res.status(getErrorStatus(error)).json({ success: false, message: error.message });
    }
  };

  const getById = async (req, res) => {
    try {
      const document = await withPopulate(Model.findById(req.params.id));
      if (!document)
        return res
          .status(404)
          .json({ success: false, message: `${name} not found` });
      res.json({ success: true, innerData: document });
    } catch (error) {
      res.status(getErrorStatus(error)).json({ success: false, message: error.message });
    }
  };

  const update = async (req, res) => {
    try {
      const document = await withPopulate(
        Model.findByIdAndUpdate(req.params.id, req.body, {
          returnDocument: "after",
          runValidators: true,
        }),
      );
      if (!document)
        return res
          .status(404)
          .json({ success: false, message: `${name} not found` });
      res.json({
        success: true,
        message: `${name} updated successfully`,
        innerData: document,
      });
    } catch (error) {
      res.status(getErrorStatus(error)).json({ success: false, message: error.message });
    }
  };

  const remove = async (req, res) => {
    try {
      const document = await Model.findByIdAndDelete(req.params.id);
      if (!document)
        return res
          .status(404)
          .json({ success: false, message: `${name} not found` });
      res.json({
        success: true,
        message: `${name} deleted successfully`,
        innerData: document,
      });
    } catch (error) {
      res.status(getErrorStatus(error)).json({ success: false, message: error.message });
    }
  };

  return { create, getAll, getById, update, remove };
};

module.exports = { createCrudController };
