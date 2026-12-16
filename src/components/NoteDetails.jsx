import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchNotes,
  updateNote,
  deleteNote,
} from '../features/notes/notesSlice';
import NoteForm from './NoteForm';

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items: notes, status } = useSelector((state) => state.notes);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchNotes());
    }
  }, [status, dispatch]);

  const note = notes.find((item) => item.id === id);

  if (status === 'loading') {
    return (
      <section className="card-panel">
        <p>Завантаження нотатки...</p>
      </section>
    );
  }

  if (!note) {
    return (
      <section className="card-panel">
        <h2>Нотатку не знайдено</h2>
        <p>Можливо, її було видалено або посилання некоректне.</p>
        <Link to="/" className="btn-primary inline-btn">
          ← Повернутися до списку
        </Link>
      </section>
    );
  }

  const handleSave = (updatedData) => {
    dispatch(updateNote({ id: note.id, updatedData }));
    setIsEditing(false);
  };

  const handleDeleteAndBack = () => {
    if (window.confirm(`Видалити нотатку «${note.title}»?`)) {
      dispatch(deleteNote(note.id));
      navigate('/');
    }
  };

  return (
    <section className="card-panel details-card">
      <div className="details-top-bar">
        <Link to="/" className="back-link">
          ← Назад до стрічки нотаток
        </Link>
      </div>

      {isEditing ? (
        <>
          <h2>Редагування нотатки</h2>
          <NoteForm
            initialData={note}
            onSubmit={handleSave}
            onCancel={() => setIsEditing(false)}
            submitLabel="Зберегти зміни"
          />
        </>
      ) : (
        <>
          <div className="details-header">
            <h2>{note.title}</h2>
            <span className="note-date">Дата: {note.createdAt}</span>
          </div>

          {note.tags.length > 0 && (
            <div className="note-tags">
              {note.tags.map((tag) => (
                <span key={tag} className="tag-badge">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="note-full-text">{note.text}</div>

          <div className="note-actions">
            <button
              type="button"
              className="btn-edit"
              onClick={() => setIsEditing(true)}
            >
              Редагувати
            </button>
            <button
              type="button"
              className="btn-delete"
              onClick={handleDeleteAndBack}
            >
              Видалити
            </button>
          </div>
        </>
      )}
    </section>
  );
}