import React, { useState, useEffect, useRef } from 'react';
import './NoteEditor.css';

function NoteEditor({ note, onSave }) {
  const [title, setTitle] = useState('');
  const editorRef = useRef(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false
  });
  const [selectedFont, setSelectedFont] = useState('Arial');
  const [selectedSize, setSelectedSize] = useState('16px');
  const formatCheckInterval = useRef(null);

  const fontOptions = [
    { value: 'Arial', label: 'Arial', style: "font-family: 'Arial', sans-serif;" },
    { value: 'Times New Roman', label: 'Times New Roman', style: "font-family: 'Times New Roman', serif;" },
    { value: 'Georgia', label: 'Georgia', style: "font-family: 'Georgia', serif;" },
    { value: 'Courier New', label: 'Courier New', style: "font-family: 'Courier New', monospace;" },
    { value: 'Verdana', label: 'Verdana', style: "font-family: 'Verdana', sans-serif;" },
    { value: 'Tahoma', label: 'Tahoma', style: "font-family: 'Tahoma', sans-serif;" },
    { value: 'Trebuchet MS', label: 'Trebuchet MS', style: "font-family: 'Trebuchet MS', sans-serif;" },
  ];

  const sizeOptions = [
    { value: '12px', label: 'Маленький (12px)' },
    { value: '14px', label: 'Стандартный (14px)' },
    { value: '16px', label: 'Средний (16px)', default: true },
    { value: '18px', label: 'Большой (18px)' },
    { value: '20px', label: 'Очень большой (20px)' },
    { value: '24px', label: 'Заголовок (24px)' },
    { value: '32px', label: 'Большой заголовок (32px)' },
  ];

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      if (editorRef.current) {
        editorRef.current.innerHTML = note.content || '';
        checkActiveFormats();
        
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = note.content || '';
        const firstElement = tempDiv.firstElementChild;
        
        if (firstElement && firstElement.style.fontFamily) {
          setSelectedFont(firstElement.style.fontFamily.replace(/['"]/g, '') || 'Arial');
        }
        
        if (firstElement && firstElement.style.fontSize) {
          setSelectedSize(firstElement.style.fontSize || '16px');
        }
      }
    } else {
      setTitle('');
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
      }
    }

    if (editorRef.current) {
      formatCheckInterval.current = setInterval(checkActiveFormats, 200);
    }

    return () => {
      if (formatCheckInterval.current) {
        clearInterval(formatCheckInterval.current);
      }
    };
  }, [note]);

  const checkActiveFormats = () => {
    if (!editorRef.current) return;
    
    const selection = window.getSelection();
    if (!selection.rangeCount) return;
    
    const range = selection.getRangeAt(0);
    const parentElement = range.commonAncestorContainer.parentElement;
    
    const isBold = document.queryCommandState('bold') || 
                   parentElement.tagName === 'B' || 
                   parentElement.tagName === 'STRONG';
    const isItalic = document.queryCommandState('italic') || 
                     parentElement.tagName === 'I' || 
                     parentElement.tagName === 'EM';
    const isUnderline = document.queryCommandState('underline') || 
                        parentElement.tagName === 'U';
    
    setActiveFormats({
      bold: isBold,
      italic: isItalic,
      underline: isUnderline
    });
  };

  const handleSave = () => {
    if (note && editorRef.current) {
      setIsSaving(true);
      const content = editorRef.current.innerHTML;
      onSave({
        ...note,
        title: title.trim() || 'Без названия',
        content: content,
        updatedAt: new Date().toISOString()
      });
      
      setTimeout(() => {
        setIsSaving(false);
      }, 500);
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      handleSave();
      return;
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault();
      formatText('bold');
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
      e.preventDefault();
      formatText('italic');
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
      e.preventDefault();
      formatText('underline');
      return;
    }
  };

  const formatText = (type) => {
    if (!editorRef.current) return;
    
    editorRef.current.focus();
    document.execCommand(type, false, null);
    
    setTimeout(checkActiveFormats, 50);
  };

  const changeFont = (fontValue) => {
    if (!editorRef.current) return;
    
    editorRef.current.focus();
    
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    
    if (selection.isCollapsed) {
      editorRef.current.style.fontFamily = fontValue;
      setSelectedFont(fontValue);
      return;
    }
    
    const fontSpan = document.createElement('span');
    fontSpan.style.fontFamily = fontValue;
    
    try {
      range.surroundContents(fontSpan);
    } catch (e) {
      editorRef.current.style.fontFamily = fontValue;
    }
    
    setSelectedFont(fontValue);
    editorRef.current.focus();
  };

  const changeFontSize = (sizeValue) => {
    if (!editorRef.current) return;
    
    editorRef.current.focus();
    
    const selection = window.getSelection();
    if (selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    
    if (selection.isCollapsed) {
      editorRef.current.style.fontSize = sizeValue;
      setSelectedSize(sizeValue);
      return;
    }
    
    const sizeSpan = document.createElement('span');
    sizeSpan.style.fontSize = sizeValue;
    
    try {
      range.surroundContents(sizeSpan);
    } catch (e) {
      editorRef.current.style.fontSize = sizeValue;
    }
    
    setSelectedSize(sizeValue);
    editorRef.current.focus();
  };

  const insertList = (type) => {
    if (!editorRef.current) return;
    
    editorRef.current.focus();
    if (type === 'bullet') {
      document.execCommand('insertUnorderedList', false, null);
    } else {
      document.execCommand('insertOrderedList', false, null);
    }
  };

  const handleEditorInput = () => {
    checkActiveFormats();
  };

  const applyToSelection = (styleProperty, value) => {
    if (!editorRef.current) return;
    
    editorRef.current.focus();
    document.execCommand('styleWithCSS', false, true);
    
    if (styleProperty === 'fontSize') {
      const sizeMap = {
        '12px': '1',
        '14px': '2', 
        '16px': '3',
        '18px': '4',
        '20px': '5',
        '24px': '6',
        '32px': '7'
      };
      const execSize = sizeMap[value] || '3';
      document.execCommand('fontSize', false, execSize);
    } else if (styleProperty === 'fontFamily') {
      document.execCommand('fontName', false, value);
    }
  };

  if (!note) {
    return (
      <div className="editor-empty">
        <div className="editor-empty-icon">📝</div>
        <h3>Выберите заметку или создайте новую</h3>
        <p>Начните с создания своей первой заметки</p>
      </div>
    );
  }

  return (
    <div className="note-editor" onKeyDown={handleKeyDown}>
      <div className="editor-header">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название заметки..."
          className="editor-title"
          dir="ltr"
        />
        <div className="editor-actions">
          <button
            onClick={() => formatText('bold')}
            className={`editor-action-button ${activeFormats.bold ? 'active' : ''}`}
            title="Жирный текст (Ctrl+B)"
          >
            <strong>B</strong>
          </button>
          <button
            onClick={() => formatText('italic')}
            className={`editor-action-button ${activeFormats.italic ? 'active' : ''}`}
            title="Курсив (Ctrl+I)"
          >
            <em>I</em>
          </button>
          <button
            onClick={() => formatText('underline')}
            className={`editor-action-button ${activeFormats.underline ? 'active' : ''}`}
            title="Подчеркивание (Ctrl+U)"
          >
            <u>U</u>
          </button>
          
          <div className="font-controls">
            <select 
              value={selectedFont}
              onChange={(e) => changeFont(e.target.value)}
              className="font-select"
              title="Выберите шрифт"
            >
              {fontOptions.map(font => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
            
            <select 
              value={selectedSize}
              onChange={(e) => changeFontSize(e.target.value)}
              className="size-select"
              title="Выберите размер текста"
            >
              {sizeOptions.map(size => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => insertList('bullet')}
            className="editor-action-button"
            title="Маркированный список"
          >
            • List
          </button>
          <button
            onClick={() => insertList('numbered')}
            className="editor-action-button"
            title="Нумерованный список"
          >
            1. List
          </button>
          <button
            onClick={handleSave}
            className="editor-save-button"
            disabled={isSaving}
            title="Сохранить (Ctrl+S)"
          >
            {isSaving ? '💾 Сохранение...' : '💾 Сохранить'}
          </button>
        </div>
      </div>
      
      <div
        ref={editorRef}
        className="editor-content"
        contentEditable
        suppressContentEditableWarning
        onInput={handleEditorInput}
        onFocus={checkActiveFormats}
        data-placeholder="Начните писать здесь..."
        dir="ltr"
        style={{ 
          textAlign: 'left',
          fontFamily: selectedFont,
          fontSize: selectedSize
        }}
      />
      
      <div className="editor-footer">
        <div className="editor-help">
          <small>
            <strong>Горячие клавиши:</strong> <kbd>Ctrl+S</kbd> (сохранить), <kbd>Ctrl+B</kbd> (жирный), 
            <kbd>Ctrl+I</kbd> (курсив), <kbd>Ctrl+U</kbd> (подчеркивание)
          </small>
          <small className="font-info">
            Текущий шрифт: <span className="font-sample" style={{fontFamily: selectedFont}}>{selectedFont}</span> • 
            Размер: <span className="size-sample" style={{fontSize: selectedSize}}>{selectedSize}</span>
          </small>
        </div>
        <div className="editor-stats">
          <span>Символов: {editorRef.current?.innerText?.length || 0}</span>
          <span>Слов: {editorRef.current?.innerText?.trim().split(/\s+/).length || 0}</span>
        </div>
      </div>
    </div>
  );
}

export default NoteEditor;