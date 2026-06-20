import { useEffect, useRef, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Alert from './Alert'
import Button from './Button'
import { DashboardContext } from './Context'
import Dashboard from './Dashboard'
import List from './List'
import About from './pages/About'




function App() {

  const  inputref= useRef(null) 

const [data, setData] = useState<any[]>([]);

useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/todos')
    .then((response) => response.json())
    .then((json) => {
      setData(json);
    });
}, []);









const dd:any={user: {name: 'gowrisankar', age:28}}
  
const items= ['New york','Brazil','Isral', ' America', ' Australia', ' Scotland']
 
const onSelectItem = (item: string) => {
  console.log(item, 'sel;ected');  
}
 const [showAlert, setShowAlert] = useState(false)
return (
 <>

<Routes>
  <Route path='/about/:id' element={<About></About>} >
 
</Route>
</Routes>






{/* 
 <Parentcomp></Parentcomp>
<Nav></Nav> */}
<input type="text" ref={inputref} />

<button onClick={()=> inputref.current?.focus()}>click me</button>

<p>
  {data && data.slice(0, 10).map((todo) => (
        <li  key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
          {todo.title}
        </li>
      ))}
</p>



{/* <UserForm></UserForm> */}
 {/* <Demo></Demo> */}
{/* <Useref></Useref> */}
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
