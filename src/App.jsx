import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CounterDisplayer from './components/CounterDisplayer'
import MyCounter from './components/MyCounter'
import IncreaseDecreaseCount from './components/IncreaseDecreaseCount'
import UseEffectForTitle from './components/UseEffectForTitle'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
 {/* <MyCounter/> */}
 {/* <IncreaseDecreaseCount/> */}
 <UseEffectForTitle/> 

    </>
  )
}

export default App
