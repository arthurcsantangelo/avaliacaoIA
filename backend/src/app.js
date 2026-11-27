import "dotenv/config";
import cors from "cors";
import express from "express";
import apiRouter from "./router/index.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS || "http://localhost:8080,http://127.0.0.1:8080")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      const error = new Error("Origem não permitida pelo CORS.");
      error.statusCode = 403;
      callback(error);
    },
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use("/api", apiRouter);
app.use((req, res) => {
  res.status(404).json({ error: true, message: "Rota não encontrada." });
});
app.use(errorHandler);

export default app;
