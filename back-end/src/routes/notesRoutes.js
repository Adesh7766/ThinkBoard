import express from "express"
import { deleteNote, addNotes, getAllNotes, updateNote, getNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNote);
router.post("/", addNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router