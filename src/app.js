const express = require("express");
const noteModel = require("./models/note.model");

const app = express();

app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    discription: data.discription,
  });
  res.status(201).json({
    message: "Notes added",
  });
});
app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes fetxhed successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "note deleted successfully",
  });
});
app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const discription = req.body.discription;
  await noteModel.findByIdAndUpdate(
    {
      _id: id,
    },
    {
      discription: discription,
    },
  );
  res.status(201).json({
    message: "notes updated successfully",
  });
});

// app.get("/notes", (req, res) => {
//   res.status(200).json({
//     message: "Notes fetched",
//     notes: notes,
//   });
// });

// app.delete("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   delete notes[index];
//   res.status(201).json({
//     message: "deleted succesfully",
//   });
// });
// app.patch("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   const title = req.body.title;

//   notes[index].title = title;
//   res.send(200).json({
//     message: "Updated Succsefully",
//   });
// });
// app.patch("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   const discription = req.body.discription;

//   notes[index].discription = discription;
//   res.send(200).json({
//     message: "Discription updated succesfullly",
//   });
// });

module.exports = app;
