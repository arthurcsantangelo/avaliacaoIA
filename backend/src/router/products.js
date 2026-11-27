import { Router } from "express";
import productController from "../controller/products.js";

const router = Router();

router.get("/", (req, res) => productController.findAll(req, res));
router.get("/:id", (req, res) => productController.findById(req, res));
router.post("/", (req, res) => productController.create(req, res));
router.put("/:id", (req, res) => productController.update(req, res));
router.delete("/:id", (req, res) => productController.delete(req, res));

export default router;
