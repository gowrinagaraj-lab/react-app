
import React, { useContext } from 'react'
import { DashboardContext } from './Context'

const Sidebar = () => {
  const { user } = useContext(DashboardContext)
  return (
    <div>
      {/* i m sidebar {user} */}
      <p> json {JSON.stringify(user)}</p>
    </div>
  )
}

export default Sidebar
