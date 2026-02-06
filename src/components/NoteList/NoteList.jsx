import React from 'react';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { truncateText } from '../../utils/htmlCleaner';
import './NoteList.css';

function NoteList({ notes, activeNoteId, onSelectNote, onDeleteNote, searchQuery }) {
  const filteredNotes = notes.filter(note => {
    const cleanContent = truncateText(note.content, 200);
    return (
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cleanContent.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  if (filteredNotes.length === 0) {
    return (
      <div className="notes-empty">
        {searchQuery ? 'Заметки не найдены' : 'Заметок пока нет'}
      </div>
    );
  }

  return (
    <div className="note-list">
      {filteredNotes.map((note) => (
        <div
          key={note.id}
          className={`note-item ${note.id === activeNoteId ? 'active' : ''}`}
          onClick={() => onSelectNote(note.id)}
        >
          <div className="note-item-header">
            <h3 className="note-item-title">{note.title || 'Без названия'}</h3>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNote(note.id);
              }}
              className="note-item-delete"
              aria-label="Удалить заметку"
            >
              🗑️
            </button>
          </div>
          <p className="note-item-preview">
            {truncateText(note.content, 120)}
          </p>
          <div className="note-item-meta">
            <span className="note-item-date">{formatRelativeTime(note.updatedAt)}</span>
            {note.isPinned && <span className="note-item-pinned">📍</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteList;