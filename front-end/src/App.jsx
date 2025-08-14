import React from 'react'
import Homepage from './pages/Homepage.jsx'
import Create from './pages/Create.jsx'
import NoteDetail from './pages/NoteDetail.jsx'
import { Route, Routes } from 'react-router'

const App = () => {
  return (
     <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />   
      <Routes>
        <Route path ="/" element = { <Homepage/> }/>
        <Route path ="/create" element = { <Create/> }/>
        <Route path ="/notedetail/:id" element = { <NoteDetail/> }/>
      </Routes>
    </div>
  )
}

export default App