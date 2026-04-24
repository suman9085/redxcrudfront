import React from 'react'
import { useParams } from 'react-router-dom'

function Portfolio() {
   const {id} = useParams()
  return (
    <div>Portfolio:{id}
    </div>
  )
}

export default Portfolio