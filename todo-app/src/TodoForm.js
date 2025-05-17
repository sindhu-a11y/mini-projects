// src/TodoForm.js
import React, { useState } from "react";

function TodoForm({ addTodo }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        className="todo-input"
        type="text"
        placeholder="Add a creative task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="add-btn">Add</button>
    </form>
  );
}

export default TodoForm;
