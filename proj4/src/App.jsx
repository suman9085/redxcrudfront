
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './auth/Login'
import Register from './auth/Register'
import Listing from './auth/Listing'
import EditUser from './auth/EditUser'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/login'/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/listing' element={<Listing/>}/>
        <Route path='/edit/:id' element={<EditUser/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
