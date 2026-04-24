import React from 'react'
import { useSelector } from 'react-redux'

function About() {
  const {count}  = useSelector(state=>state.counter)
  return (
    <div>
        <h1>count:{count}</h1>
    </div>
  )
}

export default About