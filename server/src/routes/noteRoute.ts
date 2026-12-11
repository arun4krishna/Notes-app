import { Router } from "express";
import { protect } from "../midleware/auth";
import {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/noteController";

const router = Router();

router.use(protect); // ഈ ഫയലിലെ എല്ലാ route-ഉം protected

router.route("/").get(getNotes).post(createNote);
router.route("/:id").get(getNote).put(updateNote).delete(deleteNote);

export default router;