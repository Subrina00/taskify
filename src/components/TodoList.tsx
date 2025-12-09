import React from 'react'
import type { Todo } from '../model'
import SingleTodo from './SingleTodo';

interface Props {
    todos: Todo[];
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList: React.FC<Props> = ({todos, setTodos} ) => {
  return (
    <div className='flex justify-evenly w-[90%] flex-wrap'>
      {todos.map(todo => (
        <SingleTodo todo = {todo} key = {todo.id} todos = {todos} setTodos = {setTodos} />
      ))}
    </div>
  )
}

export default TodoList
