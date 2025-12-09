import React, { useEffect, useRef, useState } from 'react'
import type { Todo } from '../model'

import { MdDelete, MdDone, MdEdit } from 'react-icons/md'

type Props = {
    todo: Todo,
    todos: Todo[],
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

const SingleTodo = ({todo, todos, setTodos}: Props) => {

    const [edit, setEdit] = useState<boolean>(false);
    const [editTodo, setEditTodo] = useState<string>(todo.todo);

    const handleDone = (id: number) => {
        setTodos(
        todos.map((todo) => todo.id === id ? {...todo, isDone: !todo.isDone} : todo))
    }

    const handleDelete = (id: number) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }

    const handleEdit = (e: React.FormEvent, id: number) => {
        e.preventDefault();
        setTodos(todos.map((todo) => (
            todo.id === id ? {...todo,todo:editTodo} : todo
        )))
        setEdit(false);
    }

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, [edit]);

  return (
    
      <form onSubmit={(e) => handleEdit(e,todo.id)} className='flex gap-[56px] rounded-[5px] p-[20px] mt-[15px] bg-amber-400'>

        {edit ?
         (<input ref={inputRef} value={editTodo} onChange={(e) => setEditTodo(e.target.value)} className='bg-white p-2' />)
          : (todo.isDone ?
         (<s className='flex-1 p-[5px] text-[20px] outline-none'>{todo.todo}</s>)
        : <span className='flex-1 p-[5px] text-[20px] outline-none'>{todo.todo}</span>)}


        <div className='flex justify-center items-center'>
            <span className='ml-[10px] text-[25px] cursor-pointer' onClick={() => {
                if(!edit && !todo.isDone){
                    setEdit(!edit);
                }
            }}>
                <MdEdit /></span>
            <span className='ml-[10px] text-[25px] cursor-pointer' onClick={() => handleDelete(todo.id)}>
                <MdDelete /></span>
            <span className='ml-[10px] text-[25px] cursor-pointer' onClick={() => handleDone(todo.id)}>
                <MdDone /></span>
        </div>
      </form>
    
  )
}

export default SingleTodo
