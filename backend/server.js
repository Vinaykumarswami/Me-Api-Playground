const express = require("express");
const cors = require("cors");
const profileRoutes = require("./routes/profile");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.use("/", profileRoutes);

app.listen(3000, () =>
  console.log("Backend running on http://localhost:3000")
);
