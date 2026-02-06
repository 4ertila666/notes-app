import React, { useState, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import NoteList from './components/NoteList/NoteList';
import NoteEditor from './components/NoteEditor/NoteEditor';
import SearchBar from './components/SearchBar/SearchBar';
import { formatDate } from './utils/dateFormatter';
import './styles/variables.css';
import './styles/App.css';

function App() {
  const [notes, setNotes] = useLocalStorage('notes', [
    {
      id: '1',
      title: 'Добро пожаловать в NotesApp!',
      content: '<p>Это ваша первая заметка.</p><p><strong>Вы можете:</strong></p><ul><li>Создавать новые заметки</li><li>Редактировать текст</li><li>Форматировать текст (жирный, курсив, подчеркивание)</li><li>Сохранять изменения (Ctrl+S)</li><li>Удалять заметки</li></ul><p><em>Наслаждайтесь использованием!</em></p>',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: true
    }
  ]);

  const [activeNoteId, setActiveNoteId] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');

  const activeNote = notes.find(note => note.id === activeNoteId);

  const createNewNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Новая заметка',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false
    };
    
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const updateNote = (updatedNote) => {
    setNotes(notes.map(note => 
      note.id === updatedNote.id ? updatedNote : note
    ));
  };

  const deleteNote = (id) => {
    if (window.confirm('Удалить эту заметку?')) {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      
      if (activeNoteId === id && updatedNotes.length > 0) {
        setActiveNoteId(updatedNotes[0].id);
      } else if (updatedNotes.length === 0) {
        setActiveNoteId(null);
      }
    }
  };

  return (
    <div className="app">
      <div className="app-sidebar">
        <div className="sidebar-header">
          <h1 className="app-title">NotesApp</h1>
          <div className="notes-count-badge">
            <span className="count-number">{notes.length}</span>
          </div>
        </div>
        
        <div className="sidebar-controls">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
          />
          
          <button 
            onClick={createNewNote}
            className="new-note-button rounded-button"
            title="Создать новую заметку"
          >
            <span className="button-icon">+</span>
            Новая заметка
          </button>
        </div>
        
        <NoteList
          notes={notes}
          activeNoteId={activeNoteId}
          onSelectNote={setActiveNoteId}
          onDeleteNote={deleteNote}
          searchQuery={searchQuery}
        />
      </div>
      
      <div className="app-content">
        {activeNote ? (
          <>
            <div className="content-header">
              <div className="header-info">
                <span className="last-saved">
                  📅 Изменено: {formatDate(activeNote.updatedAt)}
                </span>
              </div>
            </div>
            
            <NoteEditor
              note={activeNote}
              onSave={updateNote}
            />
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3>Заметок нет</h3>
            <p>Создайте свою первую заметку, нажав на кнопку "Новая заметка"</p>
            <button 
              onClick={createNewNote}
              className="new-note-button rounded-button empty-state-button"
            >
              <span className="button-icon">+</span>
              Создать заметку
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;