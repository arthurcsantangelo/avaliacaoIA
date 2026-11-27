import { Router } from "express";
import categoryController from "../controller/categories.js";

const router = Router();

router.get("/", (req, res) => categoryController.findAll(req, res));
router.get("/:id", (req, res) => categoryController.findById(req, res));

export default router;
