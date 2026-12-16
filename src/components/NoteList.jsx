import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchNotes, deleteNote } from '../features/notes/notesSlice';
import NoteCard from './NoteCard';

export default function NoteList() {
  const dispatch = useDispatch();
  const { items: notes, status, error } = useSelector((state) => state.notes);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('Усі');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchNotes());
    }
  }, [status, dispatch]);

  const handleDeleteNote = (id) => {
    const noteToDelete = notes.find((n) => n.id === id);
    if (!noteToDelete) return;

    if (window.confirm(`Видалити нотатку «${noteToDelete.title}»?`)) {
      dispatch(deleteNote(id));
    }
  };

  if (status === 'loading') {
    return <p className="empty-state">Завантаження нотаток...</p>;
  }

  if (status === 'failed') {
    return <p className="error-message">Помилка: {error}</p>;
  }

  const allTags = ['Усі', ...new Set(notes.flatMap((note) => note.tags))];
  const activeTag = allTags.includes(selectedTag) ? selectedTag : 'Усі';

  const filteredNotes = notes.filter((note) => {
    const matchesTag = activeTag === 'Усі' || note.tags.includes(activeTag);

    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      note.title.toLowerCase().includes(query) ||
      note.text.toLowerCase().includes(query);

    return matchesTag && matchesQuery;
  });

  return (
    <div>
      <input
        type="search"
        className="search-input"
        placeholder="Пошук за заголовком або текстом"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <div className="tag-filters" aria-label="Фільтр за тегами">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`tag-filter-btn ${activeTag === tag ? 'active' : ''}`}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {filteredNotes.length === 0 ? (
        <p className="empty-state">Нотаток не знайдено.</p>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              searchQuery={searchQuery.trim()}
              onDelete={handleDeleteNote}
            />
          ))}
        </div>
      )}
    </div>
  );
}