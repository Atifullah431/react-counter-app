import React, { useState } from 'react'

const App = () => {
  const [count,setCount] =  useState(0)
  
  function increment(){
    setCount(count+1)
  }
  function decrement(){
    setCount(count-1)
  }
  function reset(){
    setCount(0)
  }
  
  return (
    <div>
      <div className='result'>
        <h1>{count}</h1>
      </div>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App
