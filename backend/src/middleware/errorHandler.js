import {
  ForeignKeyConstraintError,
  UniqueConstraintError,
  ValidationError,
} from "sequelize";

export default function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    next(error);
    return;
  }

  let statusCode = error.statusCode || 500;
  if (
    error instanceof ValidationError ||
    error instanceof ForeignKeyConstraintError ||
    error.type === "entity.parse.failed"
  ) {
    statusCode = 400;
  } else if (error instanceof UniqueConstraintError) {
    statusCode = 409;
  }

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    error: true,
    message: statusCode >= 500 ? "Erro interno do servidor." : error.message,
  });
}
