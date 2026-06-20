import { createContext } from 'react'



const Comp1 = ({ children }: { children: React.ReactNode }) => {
    const uContext = createContext({user:{}})
  return (
    <div>
      i ma comp1
<uContext.Provider value={{user:{name:'gowri'}}}>
   {children}

    </uContext.Provider>


    </div>
  )
}

export default Comp1
