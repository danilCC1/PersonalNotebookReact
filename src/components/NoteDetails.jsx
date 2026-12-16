import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import NoteForm from './NoteForm';

export default function NoteDetails({ notes, onUpdate, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const note = notes.find((item) => item.id === id);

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
    onUpdate(note.id, updatedData);
    setIsEditing(false);
  };

  const handleDeleteAndBack = () => {
    onDelete(note.id);
    const stillExists = JSON.parse(
      localStorage.getItem('personalNotebookNotesReact') || '[]'
    ).some((n) => n.id === note.id);
    if (!stillExists) {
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