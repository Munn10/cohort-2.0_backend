const express = require("express");
const noteModel = require("./models/notes.model");
const app = express();

app.use(express.json());

/*
POST - route to create a note
req.body = {title, description}
*/

app.post("/notes", async (req, res) => {
  const { title, description } = req.body;

  const result = await noteModel.create({
    title,
    description,
  });
  //   console.log("result >> ", result);

  res.status(201).json({
    message: "Note created successfully",
    note: result,
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes fetched successfully",
    notes,
  });
});

module.exports = app;
