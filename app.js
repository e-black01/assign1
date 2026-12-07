const express = require("express");
const mysql = require("mysql2");

const app = express();

const pool = mysql.createPool({
  host: "localhost",
  user: "csce41333user",
  password: "csce41333pass",
  database: "assign1",
  connectionLimit: 5
});

//*** Middleware */
app.use(express.json());
app.use(express.static('public'));

//** Web API */
app.get("/users", function (req, res) {
  const sql = "SELECT * FROM users";
  pool.execute(sql, function (err, result, fields) {
    res.json(result);
  });
});

app.post("/users", function (req, res) {
  const { username, lastname, firstname, password, email, urole } = req.body;

  const sql = `
    INSERT INTO users (username, lastname, firstname, password, email, urole)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  pool.execute(
    sql,
    [username, lastname, firstname, password, email, urole],
    function (err, result) {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        message: "User added successfully",
        userID: result.insertId
      });
    }
  );
});

app.listen(3000, function(){
  console.log("Listening on port 3000...");
})
