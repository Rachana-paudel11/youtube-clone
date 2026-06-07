import React from 'react'
import Sidebar from '../components/Sidebar'
const History = ({ isSidebarOpen }) => {
  return (
    <div className="flex" >
        <Sidebar isSidebarOpen={isSidebarOpen} />
        <div className="text-2xl bold">This is History</div>
    </div>
  )
}

export default History