import React from 'react'
import {  Route, Routes } from 'react-router-dom'
import Home from './Home'
import Roster from './Roster'
import Schedule from './Schedule'

function Main() {
  return (
    <div>
    
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/roster/*' element={<Roster/>}/>
          <Route path='/schedule' element={<Schedule/>}/>
        </Routes>
    </div>
  )
}

export default Main