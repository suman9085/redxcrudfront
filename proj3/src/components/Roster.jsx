import React from 'react'
import { Route, Routes } from 'react-router-dom'
import FullRoster from './FullRoster'
import Player from './Player'

function Roster() {
  return (
    <div>
      <Routes>
        <Route index element={<FullRoster />} />
        <Route path=":number" element={<Player />} />
      </Routes>
    </div>
  )
}

export default Roster