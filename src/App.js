import React, { useEffect, useRef, useState } from 'react';
import './App.css';
//import  {MyComponent, Anothercomponent } from "./components"
//import Newcomp from './components';

/*  const App = ()=> {
  return (
    <div>
            <MyComponent />
            <Anothercomponent />
            <Newcomp />
    </div>
       
  );
       
 };*/

//import Component from './components'

/*function App() {
  return (
    <div>

      <Component />

    </div>
  )
}*/

/*function App (){
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return(
    <div className="Btn">
      {isAuthenticated ? (
        <h1>User Profile</h1>
      ):(
        <button className='btn' onClick={()=> setIsAuthenticated(true)}>Log in</button>
      )
    }
    </div>
  )
}*/

/*function App(){
  const [isLoading, setIsLoading]=useState(true)
  const [data, setData]=useState(null)

  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(false)
      setData('featched data')
    }, 2000)
  })

  return(
    <div className="">
      {
        isLoading ? (
          <h1>Loading..</h1>
        ) : (
          <h1>{data}</h1>
        )
      }
    </div>
  )
} */


/*function App() {
  const [count, setCount] = useState(0)
  const prevCountRef = useRef()

  useEffect( ()=>{
    prevCountRef.current = count
  },[count])

  return(
    <div>
      <img src="https://tse1.mm.bing.net/th/id/OIP.kGmuLIMjc1TVVqyC43yAZgHaEK?pid=Api&P=0&h=180" alt="" />
      <p>current count: {count}</p>
      <p>comments: {count}</p>
      <p>previous count: {prevCountRef.current}</p>
      <button onClick={()=> setCount(count + 1)}>increment</button>
    </div>
  )
}*/



//export default App;