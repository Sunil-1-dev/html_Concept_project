const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ioedharan@01",
  database: "course_db",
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
