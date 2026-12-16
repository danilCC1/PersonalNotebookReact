import { useState } from 'react';
import NoteCard from './NoteCard';

export default function NoteList({ notes, onDelete }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('Усі');

  const allTags = ['Усі', ...new Set(notes.flatMap((note) => note.tags))];
  const activeTag = allTags.includes(selectedTag) ? selectedTag : 'Усі';

  const filteredNotes = notes.filter((note) => {
    const matchesTag =
      activeTag === 'Усі' || note.tags.includes(activeTag);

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
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}