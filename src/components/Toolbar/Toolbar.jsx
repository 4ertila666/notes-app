import React from 'react';
import './Toolbar.css';

function Toolbar({ 
  onBold, 
  onItalic, 
  onUnderline, 
  onBulletList,
  onNumberedList,
  onSave,
  onNewNote,
  isNoteSelected
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button 
          onClick={onNewNote}
          className="toolbar-button new-note-button"
          title="Новая заметка"
        >
          <span className="toolbar-icon">+</span>
          Новая заметка
        </button>
      </div>
      
      <div className="toolbar-group">
        <button 
          onClick={onBold}
          className="toolbar-button"
          title="Жирный текст"
        >
          <span className="toolbar-icon">B</span>
        </button>
        <button 
          onClick={onItalic}
          className="toolbar-button"
          title="Курсив"
        >
          <span className="toolbar-icon">I</span>
        </button>
        <button 
          onClick={onUnderline}
          className="toolbar-button"
          title="Подчеркнутый текст"
        >
          <span className="toolbar-icon">U</span>
        </button>
      </div>
      
      <div className="toolbar-group">
        <button 
          onClick={onBulletList}
          className="toolbar-button"
          title="Маркированный список"
        >
          <span className="toolbar-icon">•</span>
        </button>
        <button 
          onClick={onNumberedList}
          className="toolbar-button"
          title="Нумерованный список"
        >
          <span className="toolbar-icon">1.</span>
        </button>
      </div>
      
      <div className="toolbar-group">
        <button 
          onClick={onSave}
          className="toolbar-button save-button"
          title="Сохранить"
          disabled={!isNoteSelected}
        >
          <span className="toolbar-icon">💾</span>
          Сохранить
        </button>
      </div>
    </div>
  );
}

export default Toolbar;