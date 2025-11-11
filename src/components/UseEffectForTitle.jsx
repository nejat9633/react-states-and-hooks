import React, { useEffect, useState, useRef } from "react";
import "../assets/index.css";

function UseEffectForTitle() {
const [count,setCount] = useState(0);
const hasAlerted = useRef(false);

useEffect(()=>{
document.title = `Count:  ${count}`;

},[count])

useEffect(()=>{
  if(!hasAlerted.current){
    alert("Component is mounted.");
    hasAlerted.current=true;
  }
},[])

let updater = () => setCount(prev => prev + 1); 

  return (
    
      <div className="container">
        <button
          onClick={updater}
          className="simple-button"
        >
          Click Here
        </button>
        <h1>Counter displayer: {count} </h1>
      </div>
    
  );
}
   
export default UseEffectForTitle;
