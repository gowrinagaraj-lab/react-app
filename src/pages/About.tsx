import React from 'react'
import {useParams} from 'react-router-dom'
const About = () => {
  const {id} = useParams()
  return (
    <div>
      <h1>About {id}</h1>
      <p>This is the About page.</p>
    </div>
  )
}

export default About
