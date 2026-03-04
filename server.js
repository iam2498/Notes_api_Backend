const express = require("express");
const connectdb = require("./config/db");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectdb();

const app = express();

app.use(express.json());
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Notes Api Running");
});
