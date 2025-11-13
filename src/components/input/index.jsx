import React from 'react';
import './index.css';

const Input = ({ info, setInfo, onAdd }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onAdd();
  };

  return (
    <div className="inDiv">
      <input
        placeholder="Add text"
        value={info}
        onChange={e => setInfo(e.target.value)}
        onKeyDown={handleKeyDown}
        className="input"
      />
      <button
        onClick={onAdd}
        className="button"
      >
        Add
      </button>
    </div>
  );
};

export default Input;
