import React from 'react'

interface ChildcompProps {
  sendtoparent: (name: string) => void
}

function Childcomp({ sendtoparent }: any) {
  
  const senddata = () => {
    const name = 'i am aswin from child'
    sendtoparent(name)
  }

  return (
    <div>
      <button onClick={senddata}>Send Data to Parent</button>
    </div>
  )
}

export default Childcomp
