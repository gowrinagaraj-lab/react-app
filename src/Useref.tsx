import React, { useEffect, useRef, useState } from 'react'

function Useref() {
    const inputRef = useRef<HTMLInputElement | null>(null)   
 const [value, setValue] = useState<string>('sankar nagaraj')
    const handleClick = () => {
        console.log(inputRef.current?.value)
    
    }  
useEffect(() => {
    // inputRef.current?.focus()
    
}, [])  
  return (
    <div className='input-user'>
      
<input type="text" ref={inputRef} value={value}/>
<button onClick={handleClick}>Click me</button>
    </div>
  )
}

export default Useref
