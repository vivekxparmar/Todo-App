import React from "react";
import { createPortal } from "react-dom";
import { MdDelete } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../Features/todoSlice";
import EditTodo from "./EditTodo";

const ConfirmDelete = ({ id, open, setOpen }) => {
  const dispatch = useDispatch();

  return createPortal(
    <div
      onClick={() => setOpen(false)}
      className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 transition-all duration-200
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-sm bg-zinc-900 border border-zinc-700/60 rounded-2xl p-6 sm:p-8 shadow-2xl text-center transition-all duration-300
          ${open ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-4 opacity-0"}`}
      >
        <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
          <MdDelete className="text-red-400 text-xl" />
        </div>
        <h2 className="text-lg font-bold text-white mb-1">Delete this note?</h2>
        <p className="text-sm text-zinc-500 mb-6">
          This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setOpen(false)}
            className="flex-1 rounded-xl border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-semibold py-2.5 transition-all duration-150 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              dispatch(removeTodo(id));
              setOpen(false);
            }}
            className="flex-1 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 text-sm font-semibold py-2.5 transition-all duration-150 active:scale-95 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

const TodoList = () => {
  const notes = useSelector((state) => state.todo.todos);
  const [open, setOpen] = React.useState(false);
  const [id, setId] = React.useState(null);

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
        <div className="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-2xl">
          📝
        </div>
        <p className="text-zinc-400 font-medium text-sm">No notes yet</p>
        <p className="text-zinc-600 text-[14px] font-medium">
          Hit <span className="text-emerald-500">New Note</span> above to get
          started
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2.5">
        {notes.map((todo, index) => (
          <div
            key={todo.id}
            className="group flex items-center gap-3 sm:gap-4 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700 rounded-2xl px-4 py-4 sm:px-5 transition-all duration-150"
          >
            <span className="hidden sm:flex shrink-0 w-6 h-6 rounded-full bg-zinc-800 group-hover:bg-zinc-700 border border-zinc-700 items-center justify-center text-[10px] font-bold text-zinc-500 transition-all duration-150">
              {index + 1}
            </span>

            <p className="flex-1 text-sm text-zinc-200 font-medium leading-relaxed wrap-break-word min-w-0 whitespace-pre-wrap">
              {todo.note}
            </p>

            <div className="flex items-center gap-1 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-150">
              <EditTodo todoItem={todo} />
              <button
                onClick={() => {
                  setOpen(true);
                  setId(todo.id);
                }}
                title="Delete note"
                className="p-2 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-400/10 transition-all duration-150 active:scale-90 cursor-pointer"
              >
                <MdDelete className="text-base" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDelete id={id} open={open} setOpen={setOpen} />
    </>
  );
};

export default TodoList;
