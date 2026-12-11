import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import Note from "../models/Notes";

const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/notes?search=abc
export const getNotes = async (req: Request, res: Response) => {
  try {
    const filter: Record<string, unknown> = { user: req.user!.id };

    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: regex }, { content: regex }];
    }

    // pinned ആദ്യം, പിന്നെ പുതിയത് ആദ്യം
    const notes = await Note.find(filter).sort({ isPinned: -1, updatedAt: -1 });
    res.json({ notes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/notes/:id
export const getNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid note id" });
      return;
    }

    const note = await Note.findOne({ _id: id, user: req.user!.id });
    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.json({ note });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/notes
export const createNote = async (req: Request, res: Response) => {
  try {
    const { title, content, isPinned } = req.body;

    if (!title || !String(title).trim()) {
      res.status(400).json({ message: "Title is required" });
      return;
    }

    const note = await Note.create({
      user: req.user!.id,
      title,
      content,
      isPinned,
    });

    res.status(201).json({ note });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/notes/:id
export const updateNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid note id" });
      return;
    }

    const { title, content, isPinned } = req.body;
    if (title !== undefined && !String(title).trim()) {
      res.status(400).json({ message: "Title cannot be empty" });
      return;
    }

    // അയച്ച fields മാത്രം മാറ്റും
    const updates: Record<string, unknown> = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (isPinned !== undefined) updates.isPinned = isPinned;

    const note = await Note.findOneAndUpdate(
      { _id: id, user: req.user!.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.json({ note });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/notes/:id
export const deleteNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid note id" });
      return;
    }

    const note = await Note.findOneAndDelete({ _id: id, user: req.user!.id });
    if (!note) {
      res.status(404).json({ message: "Note not found" });
      return;
    }

    res.json({ message: "Note deleted", id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};