"use client";

import { useEffect, useState } from "react";

// Build a todo app where items can be added, edited inline, and removed.

export default function SimpleTodo() {
  // create a way to add new item when user press button
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  const onSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.trim() === "") return;
    setTodos((prev) => [...prev, task]);
  };

  const onChangeForm = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTask(e.target.value);
    console.log(e.target.value);
  };

  useEffect(() => {
    console.log(todos);
  }, [todos]);

  return (
    <div className="m-4">
      <form onSubmit={onSubmitForm}>
        <input
          placeholder="add todos"
          type="text"
          onChange={onChangeForm}
          className="outline-1"
        />
        <button type="submit" className="ml-2 px-3 py-1 bg-blue-500 text-white">
          Add
        </button>
      </form>
      {todos.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </div>
  );
}
