import React from 'react'
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decreament, increament, reset } from '../Redux/features';

const ReduxCounter = () => {

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();



  return (

    <div className='bg-blue-300 h-[85vh] w-full flex items-center justify-center gap-20'>

      <button onClick={() => dispatch(decreament())} className='bg-cyan-950 text-white p-4 rounded-2xl px-6 text-2xl'>Decrement</button> 

      <h2 className='text-6xl'>{count}</h2>

      <button onClick={() => dispatch(increament())} className='bg-cyan-950 text-white p-4 rounded-2xl px-6 text-2xl'>Increment</button>
      <button onClick={() => dispatch(reset())} className='bg-cyan-950 text-white p-4 rounded-2xl px-6 text-2xl '>Reset</button>

    </div>
  )
}

export default ReduxCounter