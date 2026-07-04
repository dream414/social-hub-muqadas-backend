const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const userroute = require("./routers/useroutes");
const postroute = require("./routers/postroutes");

const app = express();
app.use(cors())
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(cookieParser());

app.use("/api", userroute);

app.use("/api", postroute);

module.exports = app;