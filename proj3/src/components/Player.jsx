import React from 'react'
import { Link, useParams } from 'react-router-dom'
import PlayerAPI from './api'

function Player() {
  const { number } = useParams()

  const player = PlayerAPI.get(Number(number))

  return (
    <div>
      <h2>Player Details</h2>
      <p>Name: {player.name}:{player.number}</p>
      <p>Position: {player.position}</p>

      <Link to='/roster'>Back</Link>
    </div>
  )
}

export default Player