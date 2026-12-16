import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3001/notes';
const STORAGE_KEY = 'personalNotebookReduxNotes';
const IS_LOCAL_DEV = import.meta.env.DEV;

const DEFAULT_NOTES = [
  {
    id: '1',
    title: 'Вивчення Redux Toolkit',
    text: 'Перенесення стану нотаток у глобальний Store за допомогою createSlice та createAsyncThunk.',
    tags: ['Навчання', 'Redux'],
    createdAt: '2026-12-16',
  },
];

const readDemoNotes = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_NOTES));
      return DEFAULT_NOTES;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_NOTES;
  }
};

const writeDemoNotes = (notes) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
};

export const fetchNotes = createAsyncThunk(
  'notes/fetchNotes',
  async (_, { rejectWithValue }) => {
    if (!IS_LOCAL_DEV) return readDemoNotes();
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Помилка завантаження: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addNote = createAsyncThunk(
  'notes/addNote',
  async (newNoteData, { rejectWithValue }) => {
    const noteToCreate = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...newNoteData,
    };
    if (!IS_LOCAL_DEV) {
      const updated = [noteToCreate, ...readDemoNotes()];
      writeDemoNotes(updated);
      return noteToCreate;
    }
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteToCreate),
      });
      if (!response.ok) {
        throw new Error(`Помилка додавання: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async ({ id, updatedData }, { rejectWithValue }) => {
    const updatedNote = { id, ...updatedData };
    if (!IS_LOCAL_DEV) {
      const updated = readDemoNotes().map((n) => (n.id === id ? updatedNote : n));
      writeDemoNotes(updated);
      return updatedNote;
    }
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedNote),
      });
      if (!response.ok) {
        throw new Error(`Помилка оновлення: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteNote = createAsyncThunk(
  'notes/deleteNote',
  async (id, { rejectWithValue }) => {
    if (!IS_LOCAL_DEV) {
      const updated = readDemoNotes().filter((n) => n.id !== id);
      writeDemoNotes(updated);
      return id;
    }
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Помилка видалення: ${response.status}`);
      }
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Не вдалося завантажити нотатки';
      })
      .addCase(addNote.pending, (state) => {
        state.error = null;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(addNote.rejected, (state, action) => {
        state.error = action.payload || 'Не вдалося додати нотатку';
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        const index = state.items.findIndex((n) => n.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.error = action.payload || 'Не вдалося оновити нотатку';
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.items = state.items.filter((note) => note.id !== action.payload);
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.error = action.payload || 'Не вдалося видалити нотатку';
      });
  },
});

export default notesSlice.reducer;