import { useState } from 'react'
import Alert from './Alert'
import Button from './Button'
import List from './List'
import Header from './Header'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import { DashboardContext } from './Context'
import Useref from './Useref'
import Demo from './pages/Demo'
import TodoApp from './Todoapp'
import Pages from './pages/Pages'



function App() {

const dd:any={user: {name: 'gowrisankar', age:28}}
  const [count, setCount] = useState(0)
const items= ['New york','Brazil','Isral', ' America', ' Australia', ' Scotland']
 
const onSelectItem = (item: string) => {
  console.log(item, 'sel;ected');  
}
 const [showAlert, setShowAlert] = useState(false)
return (
 <>

 <TodoApp />
 <Demo></Demo>
<Useref></Useref>
 <DashboardContext.Provider value={dd} >
<Dashboard></Dashboard>
</DashboardContext.Provider>

{ showAlert &&  <Alert className='' onClose={()=>setShowAlert(false)}>
  Hello alertfrom parent to child
   
</Alert>
}
<Button color="info" onClick={()=>setShowAlert(true)}>
btn
</Button>



 {
 <div> <List items={items} heading="Cities" selectedItem={onSelectItem}></List> </div> 
 }
 

 </>
  ) 
}

export default App
