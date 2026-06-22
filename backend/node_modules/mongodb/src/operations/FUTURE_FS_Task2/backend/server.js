const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini Store Backend Running");
});

app.post("/checkout", (req, res) => {
  res.json({
    success: true,
    message: "Order Placed Successfully"
  });
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server Running on port ${process.env.PORT || 5000}`);
});