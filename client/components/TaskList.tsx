'use client'
import { deleteTask, getTasks, updateTask } from '@/services/taskApi'
import React, { useEffect, useState } from 'react'

interface Task {
  id: number
  title: string
  isCompleted: boolean
}

function TaskList({list,setList,fetchTasks}:{list:Task[], setList:React.Dispatch<
    React.SetStateAction<Task[]>
  >, fetchTasks: ()=> Promise<void>}) {

    const [editingId, setEditingId] = useState<number | null>(null)
    const [title, setTitle] = useState("")
  

    const handleSubmit = async(id: number)=>{
       await deleteTask(id)
       await fetchTasks()
    }

    const handleUpdate = (task: Task)=>{
        setEditingId(task.id)
        setTitle(task.title)
    }

    const handleUpdateData = async(
        e : React.FormEvent<HTMLFormElement>,
        id : number
    )=>{
       
        e.preventDefault()

        await updateTask(id, {title})
        await fetchTasks()

        const res = await getTasks()
        setList(res)

        setEditingId(null)
        setTitle("")

    }

    const handleCompletion = async (task: Task)=>{
        await updateTask(task.id, {isCompleted: !task.isCompleted })
        await fetchTasks()

    }

  return (
    <div className='mt-6'>
      <div>
        <div className='flex flex-col gap-3'>
        {
            list.map((list)=>(

              <div key={list.id} className='flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200'>
                <h3 className='font-medium text-slate-800'>{list.title}</h3>
                <p
                onClick={()=>handleCompletion(list)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium ${
                  list.isCompleted
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
                >{list.isCompleted ? "Completed" : "Not Completed" }</p>
                <div className='flex gap-2'>
                  <button
                  onClick={()=>handleSubmit(list.id)}
                  className='rounded-xl bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-100'
                  >Delete</button>
                  <button
                  onClick={()=>handleUpdate(list)}
                  className='rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200'
                  >Update</button>
                </div>
                {
                    editingId === list.id ?
                    <div className='w-full border-t border-slate-100 pt-3'>
                        <h2 className='mb-2 text-sm font-semibold text-slate-700'>update</h2>
                        <form
                        onSubmit={(e)=> handleUpdateData(e, list.id)}
                        className='flex gap-2'
                        >
                        <input
                        type="text"
                        value={title}
                        onChange={(e)=>{setTitle(e.target.value)}}
                        className='flex-1 rounded-2xl border border-slate-300 px-4 py-2 text-slate-800 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                        />
                        <button className='rounded-2xl bg-slate-800 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-700'>Save</button>
                        </form>
                    </div>
                    :  null
                }
              </div>
            ))
        }
        </div>
      </div>

    </div>
  )
}

export default TaskList