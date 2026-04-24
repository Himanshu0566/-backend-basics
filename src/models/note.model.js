// const mongoose = require("mongoose");

// const noteSchema = new mongoose.Schema({
//   title: String,
//   discription: String,
// });

// const noteModel = mongoose.model("note", noteSchema);

// module.exports = noteModel;
const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: String,
  discription: String,
});

const noteModel = mongoose.model("note", notesSchema);
module.exports = noteModel;
