import express from "express";
import Node from "./models/node.models.js";
import cors from "cors"
const app = express();
app.use(express.json());
app.use(cors());

app.post("/data", async (req, res) => {
  const { tittle, description } = req.body;

  const note = await Node.create({
    tittle : tittle,
    description :description
  });

  res.status(201).json({
    message: "Note created successfully",
    note: note
  });
});


app.get("/data", async (req, res) => {
  const notes = await Node.find();

  res.status(200).json({
    message: "Notes fetched successfully",
    data: notes
  });
});


app.delete("/data/:id", async (req, res) => {
  const id = req.params.id;

  const remove = await Node.findByIdAndDelete(id);

  res.status(200).json({
    message: "Note deleted successfully",
    remove: remove
  });
});


app.patch("/data/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { description } = req.body;

    const update = await Node.findByIdAndUpdate(
      id,
      { description },
      { new: true }
    );

    res.status(200).json({
      message: "Note updated successfully",
      update: update
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating note",
      error: error.message
    });
  }
});


export default app
