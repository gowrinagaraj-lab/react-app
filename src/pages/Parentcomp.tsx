import React from 'react'
import Childcomp from './Childcomp'

const Parentcomp = () => {

 const [ receivefromchild, setReceivefromchild] = React.useState('')


    const onreceivedata= (data: React.SetStateAction<string>)=>{
    setReceivefromchild(data)
}
  return (
    <div>
      <p>{receivefromchild}</p>


      <Childcomp sendtoparent={onreceivedata}></Childcomp>
    </div>
  )
}

export default Parentcomp
