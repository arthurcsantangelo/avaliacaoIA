import productService from "../service/products.js";

class ProductController {
  async findAll(req, res) {
    const products = await productService.findAll();
    res.status(200).json({ products });
  }

  async findById(req, res) {
    const product = await productService.findById(req.params.id);
    res.status(200).json({ product });
  }

  async create(req, res) {
    const product = await productService.create(req.body);
    res.status(201).json({ product });
  }

  async update(req, res) {
    const product = await productService.update(req.params.id, req.body);
    res.status(200).json({ product });
  }

  async delete(req, res) {
    await productService.delete(req.params.id);
    res.status(204).end();
  }
}

export default new ProductController();
