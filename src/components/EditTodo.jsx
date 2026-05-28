import React, { useEffect, useState, useRef } from "react";
import { FaEdit } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { useDispatch } from "react-redux";
import { editTodo } from "../Features/todoSlice";

const EditTodo = ({ todoItem }) => {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(todoItem.note);
  const inputRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (open) {
      setNote(todoItem.note);
      setTimeout(() => {
        if (inputRef.current) {
          const len = inputRef.current.value.length;
          inputRef.current.focus();
          inputRef.current.setSelectionRange(len, len);
        }
      }, 100);
    }
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="Edit note"
        className="p-2 rounded-lg text-zinc-500 hover:text-sky-400 hover:bg-sky-400/10 transition-all duration-150 active:scale-90 cursor-pointer"
      >
        <FaEdit className="text-sm" />
      </button>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 transition-all duration-200
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {/* Modal */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-md bg-zinc-900 border border-zinc-700/60 rounded-2xl p-6 sm:p-8 shadow-2xl transition-all duration-300
            ${open ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-4 opacity-0"}`}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded-lg p-1.5 transition-all duration-150 cursor-pointer"
          >
            <MdClose className="text-lg" />
          </button>

          <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-sky-400 bg-sky-400/10 border border-sky-400/20 rounded-md px-2 py-0.5 mb-3">
            Editing
          </span>

          <h2 className="text-xl font-bold text-white mb-5">
            Update your note
          </h2>

          <textarea
            ref={inputRef}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={4}
            className="w-full bg-zinc-800 border border-zinc-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-xl text-sm text-zinc-100 placeholder-zinc-500 p-3.5 resize-none outline-none transition-all duration-150"
          />

          <button
            disabled={note.trim() === "" || note === todoItem.note}
            onClick={() => {
              dispatch(editTodo({ id: todoItem.id, note }));
              setOpen(false);
            }}
            className="mt-4 w-full rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 transition-all duration-150 active:scale-[0.98] cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
};

export default EditTodo;
