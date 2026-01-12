const db = require("./db");
const fs = require("fs");

const schema = fs.readFileSync("./schema.sql", "utf8");

db.exec(schema, () => {
  db.run(
    `INSERT INTO profile VALUES (1, ?, ?, ?, ?, ?, ?)`,
    [
      "Vinay Kumar Swami",
      "vinayswami2020@gmail.com",
      "B.Tech CSE – Puducherry Technological University",
      "https://github.com/Vinaykumarswami",
      "https://www.linkedin.com/in/vinay-kumar-swami-347b38237/",
      "https://vinay-swami-portfolio.netlify.app/"
    ]
  );

  ["JavaScript", "React", "Node.js", "SQL", "DSA"].forEach(skill => {
    db.run(`INSERT INTO skills (skill) VALUES (?)`, [skill]);
  });

  db.run(
    `INSERT INTO projects (title, description, link, skill)
     VALUES (?, ?, ?, ?)`,
    [
      "Smart Issue Board",
      "Issue tracking system using Firebase",
      "https://github.com/Vinaykumarswami?tab=projects",
      "React"
    ]
  );

  console.log("Database seeded ✅");
});
