import "dotenv/config";
import app from "./src/app.js";
import { seedInitialData } from "./src/config/seed.js";
import { sequelize, validateDatabaseConfig } from "./src/config/database.js";

const port = Number(process.env.PORT || 3001);

try {
  validateDatabaseConfig();
  await sequelize.authenticate();
  await sequelize.sync();
  await seedInitialData();

  app.listen(port, () => {
    console.log(`API do cardápio ouvindo na porta ${port}.`);
  });
} catch (error) {
  console.error("Não foi possível iniciar a API do cardápio.", error);
  await sequelize.close();
  process.exitCode = 1;
}
