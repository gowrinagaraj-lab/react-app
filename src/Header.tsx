import React, { useContext } from 'react'
import { DashboardContext } from './Context'

const Header = () => {
  const { user } = useContext(DashboardContext)
  return (
    <div>
      {/* i m header {user} */}
<p> json {JSON.stringify(user)}</p>
    </div>
  )
}

export default Header
