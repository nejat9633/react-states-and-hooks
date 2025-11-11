import React,{useState} from 'react'
import '../assets/index.css'

function IncreaseDecreaseCount() {
    const [count,setCount] = useState(0);

    let increase = ()=> {
setCount(count + 1);
    }

   let  decrease = () => {
setCount(count - 1)
    }
   let reset = () => {
setCount(0)
    }
  return (
    <>
      <div className="container">
        <h1>Count: {count}</h1>
        <button onClick={increase} className="simple-button other">
          Increase count
        </button>
        <button onClick={decrease} className="simple-button other">
          Decrease count
        </button>
        <button onClick={reset} className="simple-button other">
          Reset count
        </button>
      </div>
    </>
  );
}

export default IncreaseDecreaseCount