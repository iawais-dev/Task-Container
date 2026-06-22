"use client";
import { createTask } from "@/services/taskApi";
import React, { useState } from "react";

function AddTask({ fetchTasks }: { fetchTasks: () => Promise<void> }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const newTask = await createTask(title);

      console.log(newTask);
      setTitle("");
      await fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-xl font-semibold text-slate-800">Input Your Task</h1>
      <form onSubmit={handleSubmit} action="" className="mt-4 flex gap-2">
        <input
          className="flex-1 rounded-2xl border border-slate-300 px-4 py-2 text-slate-800 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <button className="rounded-2xl bg-slate-800 px-5 py-2 font-medium text-white transition hover:bg-slate-700">
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddTask;
