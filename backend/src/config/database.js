import "dotenv/config";
import { Sequelize } from "sequelize";

const requiredVariables = ["DB_HOST", "DB_NAME", "DB_USER"];

export function validateDatabaseConfig(env = process.env) {
  const missingVariables = requiredVariables.filter((name) => !env[name]?.trim());
  if (missingVariables.length > 0) {
    throw new Error(`Variáveis de banco ausentes: ${missingVariables.join(", ")}`);
  }

  const port = Number(env.DB_PORT || 5432);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT deve ser um número entre 1 e 65535.");
  }
}

export const sequelize = new Sequelize({
  dialect: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  logging: false,
  dialectOptions:
    process.env.DB_SSL === "true"
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : undefined,
});
