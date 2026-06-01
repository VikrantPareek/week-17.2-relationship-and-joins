import { Pool } from "pg";
import express from "express";

const app = express();
app.use(express.json());

let client = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_qyGHgix3NV5L@ep-steep-tree-aqql4wx1-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

client.connect();

app.post("/signup", async (req, res) => {
  let { username, password } = req.body;
  let Query = "INSERT INTO stores (username, password) VALUES($1,$2)";
  let Values = [username, password];
  try {
    await client.query(Query, Values);
  } catch (e) {
    res.json({ message: "Some error" });
  }
  res.json({
    message: "You are signed up!",
  });
});

app.listen(3000);
