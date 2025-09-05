import React, { useState, useEffect } from "react";
import { FaTrash, FaPlus, FaCheck } from "react-icons/fa";

function Todo() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleTodo = () => {
    if (!newTodo.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: newTodo, checkBox: false },
    ]);
    setNewTodo("");
  };

  const handleCheck = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checkBox: !item.checkBox } : item
      )
    );
  };

  const handleDeleted = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      {/* Title */}
      <header className="p-4 text-center bg-gray-800 shadow-md">
        <h1 className="text-xl font-bold">My Todo App</h1>
      </header>

      {/* Todo List */}
      <main className="flex-1 overflow-y-auto p-4">
        {todos.length === 0 && (
          <p className="text-gray-400 text-center mt-10">No tasks yet 💤</p>
        )}
        <ul className="space-y-3">
          {todos.map((cur) => (
            <li
              key={cur.id}
              className="flex justify-between items-center px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleCheck(cur.id)}
                  className={`w-6 h-6 flex items-center justify-center rounded-full border ${
                    cur.checkBox
                      ? "bg-green-500 border-green-500"
                      : "border-gray-500"
                  }`}
                >
                  {cur.checkBox && <FaCheck className="text-white text-sm" />}
                </button>
                <span
                  className={`text-base ${
                    cur.checkBox ? "line-through text-gray-400" : ""
                  }`}
                >
                  {cur.text}
                </span>
              </div>
              <button
                onClick={() => handleDeleted(cur.id)}
                className="text-gray-400 hover:text-red-500 transition text-lg"
              >
                <FaTrash />
              </button>
            </li>
          ))}
        </ul>
      </main>

      {/* Bottom Input Bar */}
      <footer className="p-3 bg-gray-800 border-t border-gray-700 flex gap-2">
        <input
          type="text"
          value={newTodo}
          placeholder="Add a new task..."
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg bg-gray-900 border border-gray-600 text-white placeholder-gray-400 focus:outline-none"
        />
        <button
          onClick={handleTodo}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center"
        >
          <FaPlus />
        </button>
      </footer>
    </div>
  );
}

export default Todo;
