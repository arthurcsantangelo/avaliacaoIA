import { sequelize } from "../config/database.js";

class HealthController {
  async check(req, res) {
    await sequelize.authenticate();
    res.status(200).json({ status: "ok" });
  }
}

export default new HealthController();
