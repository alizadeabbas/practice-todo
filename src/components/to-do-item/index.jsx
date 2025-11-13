import React from 'react';
import './index.css';

const ToDoItem = ({ items, onDelete, onToggle }) => {
  if (!items || items.length === 0) {
    return <p className="empty-text">Not found list</p>;
  }

  return (
    <ul className="todo-list">
      {items.map(item => (
        <li key={item.id} className={`todo-row ${item.completed ? 'done' : ''}`}>
          <div
            className="todo-text"
            onClick={() => onToggle(item.id)}
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => onToggle(item.id)}
            />
            <span>{item.text}</span>
          </div>
          <button
            className="delete-btn"
            onClick={() => onDelete(item.id)}
          >
            -
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ToDoItem;
