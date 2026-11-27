import { Router } from "express";
import categoryRouter from "./categories.js";
import productRouter from "./products.js";
import healthController from "../controller/health.js";

const router = Router();

router.get("/health", (req, res) => healthController.check(req, res));
router.use("/products", productRouter);
router.use("/categories", categoryRouter);

export default router;
