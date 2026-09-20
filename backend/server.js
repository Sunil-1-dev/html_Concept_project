const express = require("express");
const app = express();
require("dotenv").config();

const mysql = require("mysql2");

app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Check database connection
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
    return;
  }

  console.log("MySQL connected successfully");
});

app.post("/register", (req, res) => {

    const {
        firstname,
        surname,
        phno,
        email,
        password,
        confirmPassword,
        dob,
        age,
        gender,
        country
    } = req.body;

    // Check password confirmation first
    if (password !== confirmPassword) {
        return res.status(400).send("Passwords do not match");
    }

    const values_info = [
        firstname,
        surname,
        phno,
        email,
        password,
        dob === "" ? null : dob,
        age === "" ? null : age,
        gender,
        country
    ];

    const sql_info = `
        INSERT INTO users
        (firstname, surname, phno, email, password, dob, age, gender, country)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql_info, values_info, (err, result) => {

        if (err) {
            console.log("Insert error:", err);
            return res.status(500).send("Database error");
        }

        console.log("Data inserted:", result.insertId);

        res.send("User registered successfully");
    });
});

// Course route
app.post("/course", (req, res) => {
  const { course, delivery, iname, comments } = req.body;

  console.log(req.body);

  const sql = `
        INSERT INTO courses
        (course, delivery, institute_name, comments)
        VALUES (?, ?, ?, ?)
    `;

  db.query(sql, [course, delivery, iname, comments], (err, result) => {
    if (err) {
      console.log("Insert error:", err);
      return res.status(500).send("Database error");
    }

    console.log("Data inserted:", result.insertId);

    res.send("Course details saved successfully!");
  });
});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
