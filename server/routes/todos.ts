import express from "express";
import { pool } from "../config/database";

const router = express.Router();

router.get("/", async (req, res) => {
  console.log("🟢 /api/todos にアクセスあり");

  try {
    const result = await pool.query("SELECT * FROM kanban_cards LIMIT 5;");
    console.log("🟢 DB問い合わせ成功");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ DBエラー:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
