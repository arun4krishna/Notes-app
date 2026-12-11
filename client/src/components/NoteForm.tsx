import { useState } from "react";
import type { FormEvent } from "react";
import { useAppDispatch } from "../app/hook";
import { createNote } from "../features/notes/noteSlice";

const NoteForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const dispatch = useAppDispatch();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(createNote({ title, content }));
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6"
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
        className="w-full border border-slate-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a note..."
        rows={2}
        className="w-full border border-slate-300 rounded-md px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <button
        type="submit"
        className="bg-slate-800 text-white text-sm px-4 py-2 rounded-md hover:bg-slate-700"
      >
        Add note
      </button>
    </form>
  );
};

export default NoteForm;