import React, { useState } from 'react'
import './App.css'

const App = () => {

  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    if(count==0)
      setCount(0)
    else
    setCount(count - 1)
  }

  function reset() {
    setCount(0)
  }


  return (
    <div className='flex justify-center items-center h-screen'>

      <div className='
        bg-[#811844]
        border-4 border-[#fff1d9]
        shadow-lg
        rounded-lg
        h-96 w-96
        flex
        justify-center
        items-center
        flex-col
        gap-4
        p-10
        font-serif
      '>

        <h1 className='text-[#fff1d9] text-3xl font-bold'>
          Counter
        </h1>

        <h2 className='text-[#fff1d9] text-4xl font-semibold'>
          {count}
        </h2>

        <div className='flex gap-4'>

          <button
            onClick={increment}
            className='
              bg-[#fff1d9]
              h-10 w-20
              text-[#811844]
              text-2xl
              border border-[#fff1d9]
              hover:bg-transparent
              hover:text-[#fff1d9]
              transition
            '
          >
            +
          </button>

          <button
            onClick={decrement}
            className='
              bg-[#fff1d9]
              h-10 w-20
              text-[#811844]
              text-2xl
              border border-[#fff1d9]
              hover:bg-transparent
              hover:text-[#fff1d9]
              transition
            '
          >
            -
          </button>

          <button
            onClick={reset}
            className='
              bg-[#fff1d9]
              px-3
              h-10
              text-[#811844]
              border border-[#fff1d9]
              hover:bg-transparent
              hover:text-[#fff1d9]
              transition
            '
          >
            Reset
          </button>

        </div>

      </div>
      <h4 className='absolute bottom-4 text-sm text-[#811844]'>
        A simple counter app built with React and Tailwind CSS. It demonstrates the use of the useState hook to manage state in a functional component.this app prevents neagtive values and allows users to reset the counter to zero.
      </h4>
    </div>
  )
}

export default App