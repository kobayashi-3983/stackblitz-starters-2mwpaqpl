// server/index.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/database"; // ← これが大事！

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ✅ 動作テストAPI
app.get("/api/todos", async (req, res) => {
  console.log("🟢 /api/todos にアクセスあり");
  try {
    const result = await pool.query("SELECT * FROM todos ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ DBエラー:", err);
    res.status(500).json({ error: "DB接続に失敗しました" });
  }
});

// ✅ サーバー起動
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log("📦 DATABASE_URL:", process.env.DATABASE_URL ? "OK" : "Missing");
});
