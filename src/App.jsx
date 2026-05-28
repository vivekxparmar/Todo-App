import React from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-950 px-4 py-8 sm:px-6 sm:py-12 md:px-8">
      <div className="mx-auto max-w-xl flex flex-col gap-6">
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 px-6 py-7 sm:px-8 sm:py-8">
          <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-2">
            Your Notes
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Todo App
          </h1>
          <p className="mt-1 text-sm font-medium text-zinc-500">
            Stay organised, stay focused.
          </p>
        </div>

        <div className="flex justify-end">
          <AddTodo />
        </div>

        <TodoList />
      </div>
    </div>
  );
};

export default App;
