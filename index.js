const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://mongo:27017/testdb")
  .then(() => console.log("connected to monggose"))
  .catch((e) => console.log(e));

app.get("/", (req, res) => {
  res.send("Node.js + MongoDB + Docker is running!");
});

app.listen(3000, () => {
  console.log("listening on port 3000");
});
