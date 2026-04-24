import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo } from '../redux/todoSlice'

export default function TodoSlice() {
    const [text,setText] = useState("")
    const {todos}  = useSelector(state=>state.todo)
    const dispatch = useDispatch()

    const handleAdd=()=>{
      dispatch(addTodo(text))
      setText("")
    }
  return (
    <div> 
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)}/>
         <button onClick={handleAdd}>Add Todo</button>

         {
           todos.map((item,i)=><p key={i}>{item}</p>) 
         }
    </div>
  )
}
