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
  let { username, password, vname, vpass } = req.body;
  let Query =
    "INSERT INTO stores (username, password) VALUES($1,$2) RETURNING id";
  let Values = [username, password];
  let AddressQuery =
    "INSERT INTO vendors (vname, vpass, v_id) VALUES ($1,$2,$3)";
  try {
    await client.query("BEGIN");
    let response = await client.query(Query, Values);
    let id = response.rows[0].id;
    let AddValues = [vname, vpass, id];
    await new Promise((r) =>
      setTimeout(() => {
        r(1+1);
      }, 2000),
    );
    await client.query(AddressQuery, AddValues);
    await client.query("COMMIT");
    return res.json({
      message: "You are signed up!",
    });
  } catch (e) {
    await client.query("ROLLBACK")
    return res.json({ message: "Some error" });
  }
});

app.listen(3000);
