import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNote } from '../features/notes/notesSlice';

const MAX_LENGTH = 500;

export default function NoteForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel = 'Додати нотатку',
}) {
  const dispatch = useDispatch();
  const today = new Date().toISOString().split('T')[0];

  const [title, setTitle] = useState(initialData ? initialData.title : '');
  const [text, setText] = useState(initialData ? initialData.text : '');
  const [createdAt, setCreatedAt] = useState(
    initialData ? initialData.createdAt : today
  );
  const [tagsInput, setTagsInput] = useState(
    initialData ? initialData.tags.join(', ') : ''
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    const trimmedTitle = title.trim();
    const trimmedText = text.trim();

    if (trimmedTitle.length < 3 || trimmedTitle.length > 100) {
      newErrors.title = 'Заголовок: від 3 до 100 символів.';
    }

    if (trimmedText.length < 5 || trimmedText.length > MAX_LENGTH) {
      newErrors.text = `Текст: від 5 до ${MAX_LENGTH} символів.`;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(createdAt)) {
      newErrors.createdAt = 'Оберіть коректну дату.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const parsedTags = tagsInput
      .split(',')
      .map((tag) => tag.trim().replace(/^#/, ''))
      .filter((tag, index, arr) => tag.length > 0 && arr.indexOf(tag) === index);

    const notePayload = {
      title: title.trim(),
      text: text.trim(),
      createdAt,
      tags: parsedTags,
    };

    if (onSubmit) {
      onSubmit(notePayload);
    } else {
      dispatch(addNote(notePayload));
    }

    if (!initialData) {
      setTitle('');
      setText('');
      setCreatedAt(today);
      setTagsInput('');
      setErrors({});
    }
  };

  const isNearLimit = text.length >= 450;
  const isAtLimit = text.length >= MAX_LENGTH;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="note-title">Заголовок</label>
      <input
        id="note-title"
        type="text"
        maxLength={100}
        placeholder="Назва нотатки"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={errors.title ? 'input-error' : ''}
      />
      {errors.title && <small className="error-message">{errors.title}</small>}

      <label htmlFor="note-text">Текст</label>
      <textarea
        id="note-text"
        rows="6"
        maxLength={MAX_LENGTH}
        placeholder="Напишіть текст..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={errors.text ? 'input-error' : ''}
      />
      <div
        className={`char-counter ${
          isAtLimit ? 'limit-danger' : isNearLimit ? 'limit-warn' : ''
        }`}
      >
        {text.length} / {MAX_LENGTH} символів
      </div>
      {errors.text && <small className="error-message">{errors.text}</small>}

      <label htmlFor="note-date">Дата</label>
      <input
        id="note-date"
        type="date"
        value={createdAt}
        onChange={(e) => setCreatedAt(e.target.value)}
        className={errors.createdAt ? 'input-error' : ''}
      />
      {errors.createdAt && (
        <small className="error-message">{errors.createdAt}</small>
      )}

      <label htmlFor="note-tags">Теги через кому</label>
      <input
        id="note-tags"
        type="text"
        placeholder="Навчання, плани"
        value={tagsInput}
        onChange={(e) => setTagsInput(e.target.value)}
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Скасувати
          </button>
        )}
      </div>
    </form>
  );
}