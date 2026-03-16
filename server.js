import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "This from server" });
});

app.listen(process.env.PORT || 5000, () => {
  console.log(
    `server is running on http://localhost:${process.env.PORT || 5000}`,
  );
});
