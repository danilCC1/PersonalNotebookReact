import { Link } from 'react-router-dom';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({ text, query }) {
  if (!query) return text;
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index}>{part}</mark>
    ) : (
      part
    )
  );
}

export default function NoteCard({ note, searchQuery, onDelete }) {
  const previewText =
    note.text.length > 140 ? `${note.text.slice(0, 140)}...` : note.text;

  return (
    <article className="note-card">
      <h3>
        <Link to={`/notes/${note.id}`} className="note-title-link">
          <HighlightedText text={note.title} query={searchQuery} />
        </Link>
      </h3>

      <div className="note-date">{note.createdAt}</div>

      <p className="note-preview">
        <HighlightedText text={previewText} query={searchQuery} />
      </p>

      {note.tags.length > 0 && (
        <div className="note-tags">
          {note.tags.map((tag) => (
            <span key={tag} className="tag-badge">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="note-actions">
        <Link to={`/notes/${note.id}`} className="btn-edit">
          Відкрити / Редагувати
        </Link>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(note.id)}
        >
          Видалити
        </button>
      </div>
    </article>
  );
}