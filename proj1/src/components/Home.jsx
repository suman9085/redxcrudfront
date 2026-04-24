import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../redux/counterSlice'

function Home() {
 const {count,items} =  useSelector(state=>state.counter)
 const dispatch = useDispatch()
//  const {items} = useSelector(state=>state.counter)
  return (
    <div>
     <h1>
        <button onClick={()=>dispatch(increment())}>increment</button>
            count:{count}
        <button onClick={()=>dispatch(decrement())}>decrement</button>
     </h1>
     {
        items.map((item)=><h4>{item}</h4>)
     }
    </div>
  )
}

export default Home