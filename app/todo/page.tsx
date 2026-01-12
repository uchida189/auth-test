'use client'
import React, { useState } from "react";

interface TodoItems{
  id: number;
  title: string;
  ditails: string;
  completed: boolean;
  deadline: Date;
}

export default function TodoPage() {
  const [todoItems, setTodoItems] = useState<TodoItems[]>([
    {
      id: 1,
      title: "Buy groceries",
      ditails: "Milk, Bread, Eggs, Butter",
      completed: false,
      deadline: new Date("2024-07-01"),
    },
  ]);
  
  const createTodoItem = (id: number, title: string, ditails: string, completed: boolean, deadline: Date) => {
    setTodoItems([...todoItems, {id, title, ditails, completed, deadline}]);
  }
  
  return (
    <div>
      <div className="flex overflow-x-auto">
        {todoItems.map((item, index) => (
          <div key={index} className="border p-4 m-2 w-64 flex-shrink-0">
            <h2>{item.title}</h2>
            <p>{item.ditails}</p>
            <p>Completed: {item.completed ? "Yes" : "No"}</p>
            <p>Deadline: {item.deadline.toDateString()}</p>
            <button 
              className="border "
              onClick={() => {
                const updatedItems = todoItems.map((todo) =>
                  todo.id === item.id ? { ...todo, completed: !todo.completed } : todo
                );
                setTodoItems(updatedItems);
            }}>
              Complete
            </button>
          </div>
        ))}
      </div>
      <button onClick={() => createTodoItem(2, "Walk the dog", "Take Fido for a walk in the park", false, new Date("2024-07-02"))}>
        Add Todo Item
      </button>
    </div>
  );
}