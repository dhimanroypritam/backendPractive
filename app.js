require("dotenv").config();
const express = require("express");
const cors = require("cors");

const port = process.env.PORT || 1000;

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("chaiBackend is Running");
});

app.listen(port, () => {
  console.log(`Server is Running on port: ${port}`);
});
