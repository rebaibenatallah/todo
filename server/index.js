import express from "express";
import mysql from "mysql";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "todo",
});

// get data
app.get("/task", (req, res) => {
  const q = "select * from task";
  db.query(q, (err, data) => {
    if (err) return res.json(err);
    return res.json(data);
  });
});

// post data
app.post("/task", (req, res) => {
  const q = "INSERT INTO task (`description`, `check`) VALUES (?);";
  const values = [req.body.description, req.body.check];

  db.query(q, [values], (err, data) => {
    if (err) return res.json(err);
    return res.json("data inserted");
  });
});

// delete data
app.delete("/task/:id", (req, res) => {
  const taskID = req.params.id;
  const q = "DELETE FROM task WHERE idtask = ?";

  db.query(q, [taskID], (err, data) => {
    if (err) return res.json(err);
    return res.json("book has been created successfully.");
  });
});

// update data

app.put("/task/:id", (req, res) => {
  const bookId = req.params.id;
  const q = "UPDATE `task` SET `check` = ? WHERE idtask = ?;";
  const values = [req.body.check];

  db.query(q, [...values, bookId], (err, data) => {
    if (err) return res.json(err);
    return res.json("task has been updated successfully.");
  });
});

app.listen(8800, () => {
  console.log("Connected to server!");
});
