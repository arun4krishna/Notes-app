import { useState } from "react";
import { useAppDispatch } from "../app/hook";
import { updateNote, deleteNote } from "../features/notes/noteSlice";
import type { Note } from "../features/notes/noteSlice";

const NoteCard = ({ note }: { note: Note }) => {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleSave = () => {
    dispatch(updateNote({ id: note._id, data: { title, content } }));
    setEditing(false);
  };

  const handleDelete = () => {
    if (confirm("Delete this note?")) {
      dispatch(deleteNote(note._id));
    }
  };

  const togglePin = () => {
    dispatch(updateNote({ id: note._id, data: { isPinned: !note.isPinned } }));
  };

  if (editing) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-slate-300 rounded-md px-2 py-1 mb-2 font-semibold"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          className="w-full border border-slate-300 rounded-md px-2 py-1 mb-2"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-slate-800 text-white text-sm px-3 py-1 rounded-md hover:bg-slate-700"
          >
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            className="bg-slate-200 text-slate-700 text-sm px-3 py-1 rounded-md hover:bg-slate-300"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-slate-800 break-words">{note.title}</h3>
        <button onClick={togglePin} className="text-lg leading-none shrink-0 ml-2">
          {note.isPinned ? "📌" : "📍"}
        </button>
      </div>
      <p className="text-slate-600 text-sm mt-1 whitespace-pre-wrap break-words">
        {note.content}
      </p>
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => setEditing(true)}
          className="text-sm text-slate-600 hover:text-slate-900 underline"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="text-sm text-red-500 hover:text-red-700 underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;