"use client";

import AddTask from "@/components/AddTask";
import TaskList from "@/components/TaskList";
import { getTasks } from "@/services/taskApi";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

export default function Home() {
  const [list, setList] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const res = await getTasks();

    setList(res);
  };

  useEffect(() => {
    const loadTasks = async () => {
      const res = await getTasks();
      setList(res);
    };

    loadTasks();
  }, []);

  return (
    <div className="min-h-full flex-1 bg-slate-50">
      <div className="mx-auto w-full max-w-2xl px-4 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            TASK-CONTAINER
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your tasks in one place
          </p>
        </header>

        <AddTask fetchTasks={fetchTasks} />

        <TaskList list={list} setList={setList} fetchTasks={fetchTasks} />
      </div>
    </div>
  );
}
