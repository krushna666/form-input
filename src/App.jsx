import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name,setName]=useState();
  const[password,setPassword]=useState()
  const[email,setEmail]=useState()
  return (
    <>
     
     <form>
      <input type='text'  value ={name} onChange={(Event)=>setName(Event.target.value)} placeholder='Enter the name'/><br></br><br></br>
      <input type='password' value={password} onChange={(Event)=>setPassword(Event.target.value) }placeholder='Entert he password' /><br>
      </br><br></br>
      <input type='text' value={email} onChange={(Event)=>setEmail(Event.target.value) } placeholder='enter the email'/><br></br><br></br>
     </form>

     <button onClick={()=>{setName('');setPassword('');setEmail('')}}> clear</button>

    <h1>Name:{name}</h1>
    <h1> Password:{password}</h1>
    <h1> Email Id:{email}</h1>



    </>
  )
}

export default App
