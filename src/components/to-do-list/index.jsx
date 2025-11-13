import React, { useEffect, useState } from 'react';
import Input from '../input';
import ToDoItem from '../to-do-item';
import './index.css';

const ToDoList = () => {
  const [info, setInfo] = useState('');

  // todo-lar
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // filter: all | active | completed
  const [filter, setFilter] = useState('all');

  // dark mode
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
  });

  // items dəyişəndə localStorage-ə yaz
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(items));
  }, [items]);

  // theme dəyişəndə localStorage-ə yaz
  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleAdd = () => {
    if (!info.trim()) return;

    const newItem = {
      id: Date.now(),
      text: info.trim(),
      completed: false,
    };

    setItems(prev => [...prev, newItem]);
    setInfo('');
  };

  const handleDelete = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const toggleCompleted = (id) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const filteredItems = items.filter(item => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true; // all
  });

  return (
    <div className={`to-do ${darkMode ? 'dark' : ''}`}>
      <div className="todo-header">
        <h2>Todo List</h2>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(prev => !prev)}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </div>

      <Input info={info} setInfo={setInfo} onAdd={handleAdd} />

      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <ToDoItem
        items={filteredItems}
        onDelete={handleDelete}
        onToggle={toggleCompleted}
      />
    </div>
  );
};

export default ToDoList;
