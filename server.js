const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: "postgresql://vishal:<ENTER-SQL-USER-PASSWORD>@snobby-plover-22345.j77.aws-ap-south-1.cockroachlabs.cloud:26257/defaultdb?sslmode=verify-full",
  ssl: { rejectUnauthorized: false },
});

app.post("/student", async (req, res) => {
  const { name, phone, email, className, interest, confusion } = req.body;

  await pool.query(
    `INSERT INTO students (name, phone, email, class, interest, confusion)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [name, phone, email, className, interest, confusion]
  );

  res.json({ success: true });
});

app.get("/students", async (req, res) => {
  const result = await pool.query("SELECT * FROM students ORDER BY created_at DESC");
  res.json(result.rows);
});

app.listen(3000, () => console.log("Guidify API running"));