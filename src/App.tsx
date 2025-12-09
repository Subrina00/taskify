import { useState } from 'react'
import './App.css'
import InputField from './components/InputField'
import { type Todo } from './model';
import TodoList from './components/TodoList';

const App: React.FC = () => {

  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  
 const handleAdd = (e: React.FormEvent) => {
  e.preventDefault();
  if(todo){
    setTodos([...todos, {id: Date.now(), todo, isDone : false}]);
    setTodo("");
  }
 }

 console.log(todos);

  return (
    <>
    <div className='bg-[#2f74c0] h-screen w-screen flex flex-col items-center'>
      <h1 className='text-white font-neucha font-bold z-10 my-[30px] text-[40px] tracking-wider'>TASKIFY</h1>
      <InputField todo = {todo} setTodo = {setTodo} handleAdd = {handleAdd} />
      <TodoList todos = {todos} setTodos = {setTodos} />
    </div>
    </>
  )
}

export default App
