import { useEffect, useState } from 'react';
import AddTodos from "./components/AddTodos.jsx";

function App() {

  const[data,setData]=useState({title:"",status:"",createdOn:""});

useEffect(()=>{
  console.log(data)
},[data])

  return (
    <>
      <AddTodos setData={setData} data={data}/>

      
    </>
  )
}

export default App
