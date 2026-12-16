import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import NoteDetails from './components/NoteDetails';

export default function App() {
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
                <NoteForm submitLabel="Додати нотатку" />
              </section>

              <section className="card-panel">
                <h2>Список нотаток</h2>
                <NoteList />
              </section>
            </main>
          }
        />

        <Route
          path="/notes/:id"
          element={
            <main className="details-layout">
              <NoteDetails />
            </main>
          }
        />
      </Routes>

      <footer>Лабораторна робота №4 — Персональний нотатник (React + Redux)</footer>
    </div>
  );
}