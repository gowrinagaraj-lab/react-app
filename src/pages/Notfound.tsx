import React from 'react'
import { Link } from 'react-router-dom' 
const Notfound = () => {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
{/* <a href="/">Go back to Home</a> */}
<br />
<br />
      <Link to="/">Go back to Home</Link>
    </div>
  )
}

export default Notfound
