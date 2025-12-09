import React, { useRef } from 'react'

interface Props {
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>;
    handleAdd: (e: React.FormEvent) => void;
}

const InputField = ({todo, setTodo, handleAdd}: Props) => {

    const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <form onSubmit={(e) => {handleAdd(e);inputRef.current?.blur();}} 
      className='flex w-[90%] relative items-center'>
        <input ref={inputRef} type="input" placeholder='Enter a task' value={todo}
         onChange={(e) => setTodo(e.target.value)}
        className='w-full bg-white rounded-full py-[20px] px-[30px]
         text-[25px] duration-200 outline-none shadow-[inset_0_0_5px_black]
          focus:shadow-[0_0_10px_1000px_rgba(0,0,0,0.5)]' />
        <button type='submit' className='absolute w-[50px] h-[50px] m-[12px]
         rounded-full right-0 text-[15px] bg-[#2f74c0] text-white transition-all duration-200
         shadow-[0_0_10px] cursor-pointer hover:bg-[#388ae2] active:scale-75 active:transform active:shadow-[0_0_5px]'>Go</button>
      </form>
    </div>
  )
}

export default InputField
