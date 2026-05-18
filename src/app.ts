import express, { Request, Response } from "express";
import Database from "./Database";

const app = express();
app.use(express.json());

/* =======================================================
   GET /api/users (and /api/uers as requested)
   ======================================================= */
app.get(["/api/users", "/api/uers"], (req: Request, res: Response) => {
  const db = Database.getInstance();

  db.connection.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

/* =======================================================
   POST /api/users
   ======================================================= */
app.post("/api/users", (req: Request, res: Response) => {
  const db = Database.getInstance();
  const { name } = req.body;

  db.connection.query(
    "INSERT INTO users (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("User created successfully");
    }
  );
});


export default app;
