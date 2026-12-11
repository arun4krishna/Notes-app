import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hook";
import { fetchNotes } from "../features/notes/noteSlice";
import { logout } from "../features/auth/authSlice";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

const DashboardPage = () => {
  const [search, setSearch] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { user } = useAppSelector((state) => state.auth);
  const { notes, loading, error } = useAppSelector((state) => state.notes);

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(fetchNotes(search || undefined));
    }, 300);
    return () => clearTimeout(timeout);
  }, [dispatch, search]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">Notes App</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 hidden sm:inline">
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm bg-slate-200 text-slate-700 px-3 py-1.5 rounded-md hover:bg-slate-300"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes..."
          className="w-full border border-slate-300 rounded-md px-3 py-2 mb-6 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <NoteForm />

        {loading && <p className="text-slate-500 text-sm">Loading...</p>}
        {error && (
          <p className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">{error}</p>
        )}
        {!loading && notes.length === 0 && (
          <p className="text-slate-500 text-sm text-center mt-8">
            No notes yet. Add one above.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;