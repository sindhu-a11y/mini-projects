// src/Todo.js
import React from "react";

function Todo({ todo, index, toggleComplete, removeTodo }) {
  return (
    <div className={`todo ${todo.completed ? "completed" : ""}`}>
      <span onClick={() => toggleComplete(index)}>{todo.text}</span>
      <button onClick={() => removeTodo(index)} className="delete-btn">✖</button>
    </div>
  );
}

export default Todo;
