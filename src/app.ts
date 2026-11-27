// const express = require("express");
import express from "express";
import "dotenv/config";
import webRoutes from "./routes/web";
import initDataBase from "./config/seed";
import passport from "passport";
import configPassportLocal from "src/middleware/passport.local";
// import { z } from "zod";
const app = express();
const PORT = process.env.PORT || 8080;

//config view engine
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");
// config req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
//config passport
app.use(passport.initialize());
configPassportLocal();
//config routes
webRoutes(app);
//config static file: images/css/js

// seeding data
initDataBase();

//handle 404 not found
app.use((req, res) => {
  res.send("404 not found");
});
app.listen(PORT, () => {
  console.log(`My app is running on port ${PORT}`);
  console.log("env port", process.env.PORT);
});
