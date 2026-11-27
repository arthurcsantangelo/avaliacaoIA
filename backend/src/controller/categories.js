import categoryService from "../service/categories.js";

class CategoryController {
  async findAll(req, res) {
    const categories = await categoryService.findAll();
    res.status(200).json({ categories });
  }

  async findById(req, res) {
    const category = await categoryService.findById(req.params.id);
    res.status(200).json({ category });
  }
}

export default new CategoryController();
