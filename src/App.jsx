import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todotask from './components/todoapp'
import Dtodoapp from './components/dtodoapp'

function App() {

  const [Todotask, setTodotask] = useState([
    {id : 1, task : "learn react"},
    {id : 2, task : "learn nodejs"},
    {id : 3, task : "learn mongodb"},
  ]);

  return (
    <>
      <Dtodoapp Todotask = {Todotask}/>
    </>
  )
}

export default App;
