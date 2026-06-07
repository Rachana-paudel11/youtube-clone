import React from 'react'
import Sidebar from '../components/Sidebar'
const Shorts = ({ isSidebarOpen }) => {
  return (
    
    <div className="flex">
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <div className="text-2xl font-bold mb-5">This is Shorts.</div>
    </div>
  )
}

export default Shorts