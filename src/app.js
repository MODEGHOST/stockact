const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors({
  origin: ["http://localhost:3000", "http://192.168.1.153:3000","http://192.168.2.33:3000"],
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Connect Backend success");
});

app.use("/auth", require("./routes/auth.routes"));
app.use("/submitjob", require("./routes/submitjob.routes"));

module.exports = app;
