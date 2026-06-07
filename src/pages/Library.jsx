import React from 'react'
import Sidebar from '../components/Sidebar'

const Library = ({ isSidebarOpen }) => {
  return (
    <div className="flex">
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <div className="text-2xl font-bold mb-5">This is library</div>
        
    </div>
  )
}

export default Library