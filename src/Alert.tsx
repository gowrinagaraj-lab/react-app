import { type ReactNode } from 'react'

interface Props {
  children:ReactNode
  className?: string,
  onClose?: () => void
}

const Alert = (props:Props) => {
  const { className = '', onClose } = props
  return (
 <div className={`alert-dismissible alert alert-primary ${className}`} role="alert">
  A simple primary alert—check it out!
   <button onClick={onClose} type="button" className="btn-close" ></button>
</div>
  )
}

export default Alert
