import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../../api/axios";

export interface Note {
  _id: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotesState {
  notes: Note[];
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  notes: [],
  loading: false,
  error: null,
};

interface ApiError {
  response?: { data?: { message?: string } };
}

const getMessage = (err: unknown, fallback: string) =>
  (err as ApiError).response?.data?.message || fallback;

export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (search: string | undefined, { rejectWithValue }) => {
    try {
      const res = await api.get<{ notes: Note[] }>("/notes", {
        params: search ? { search } : undefined,
      });
      return res.data.notes;
    } catch (err) {
      return rejectWithValue(getMessage(err, "Failed to load notes"));
    }
  }
);

export const createNote = createAsyncThunk(
  "notes/createNote",
  async (
    data: { title: string; content?: string; isPinned?: boolean },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.post<{ note: Note }>("/notes", data);
      return res.data.note;
    } catch (err) {
      return rejectWithValue(getMessage(err, "Failed to create note"));
    }
  }
);

export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async (
    { id, data }: { id: string; data: Partial<Pick<Note, "title" | "content" | "isPinned">> },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.put<{ note: Note }>(`/notes/${id}`, data);
      return res.data.note;
    } catch (err) {
      return rejectWithValue(getMessage(err, "Failed to update note"));
    }
  }
);

export const deleteNote = createAsyncThunk(
  "notes/deleteNote",
  async (id: string, { rejectWithValue }) => {
    try {
      await api.delete(`/notes/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(getMessage(err, "Failed to delete note"));
    }
  }
);

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action: PayloadAction<Note[]>) => {
        state.loading = false;
        state.notes = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createNote.fulfilled, (state, action: PayloadAction<Note>) => {
        state.notes.unshift(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action: PayloadAction<Note>) => {
        const index = state.notes.findIndex((n) => n._id === action.payload._id);
        if (index !== -1) state.notes[index] = action.payload;
      })
      .addCase(deleteNote.fulfilled, (state, action: PayloadAction<string>) => {
        state.notes = state.notes.filter((n) => n._id !== action.payload);
      });
  },
});

export default notesSlice.reducer;