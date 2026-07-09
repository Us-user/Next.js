'use client'
import React, { useState } from 'react'

const Home = () => {
  const [show,setShow] = useState(true)
  const [cnt, setCnt]=useState(0)
  return (
    <div>
      <button onClick={()=>setShow(prev=>!prev)}>refresh</button>

      <h1>{cnt}</h1>
      <button onClick={()=>setCnt(prev=>prev+1)}>++</button>

    </div>
  )
}

export default Home