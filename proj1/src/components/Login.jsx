import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../redux/AuthSlice'

function Login() {
    const [name,setName] = useState("")
    const dispatch = useDispatch()

  const handleLogin=()=>{
    const userlogin = {
      name:name,
      
    }
    dispatch(login(userlogin))
    setName("")
  }

  return (
    <div>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login