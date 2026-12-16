import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import NoteDetails from './components/NoteDetails';

const STORAGE_KEY = 'personalNotebookNotesReact';

const initialNotes = [
  {
    id: '1',
    title: 'Вивчення React та компонентів',
    text: 'Розібратися з декомпозицією інтерфейсу, передачею props, хуком useState та маршрутизацією через React Router.',
    tags: ['Навчання', 'React'],
    createdAt: '2026-10-31',
  },
];

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length > 0 ? saved : initialNotes;
    } catch {
      return initialNotes;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (newNoteData) => {
    const newNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...newNoteData,
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleUpdateNote = (id, updatedData) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, ...updatedData } : note
      )
    );
  };

  const handleDeleteNote = (id) => {
    const noteToDelete = notes.find((n) => n.id === id);
    if (!noteToDelete) return;

    if (window.confirm(`Видалити нотатку «${noteToDelete.title}»?`)) {
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    }
  };

  return (
    <div className="app-wrapper">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <main className="home-layout">
              <section className="card-panel">
                <h2>Нова нотатка</h2>
                <NoteForm onSubmit={handleAddNote} submitLabel="Додати нотатку" />
              </section>

              <section className="card-panel">
                <h2>Список нотаток</h2>
                <NoteList notes={notes} onDelete={handleDeleteNote} />
              </section>
            </main>
          }
        />

        <Route
          path="/notes/:id"
          element={
            <main className="details-layout">
              <NoteDetails
                notes={notes}
                onUpdate={handleUpdateNote}
                onDelete={handleDeleteNote}
              />
            </main>
          }
        />
      </Routes>

      <footer>Лабораторна робота №3 — Персональний нотатник (React)</footer>
    </div>
  );
}