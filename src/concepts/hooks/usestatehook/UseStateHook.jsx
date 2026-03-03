import { useState } from "react"


const UseStateHook=()=>{
    const [count,setCount]=useState(0)
    // console.log(x);  // value
    // console.log(y);  // fuction :- it is used to upadate the initial value

    const updateValue=()=>{
        setCount(count+1)
    }
    const sub=()=>{
        setCount(count -1)
    }
    const reset=()=>{
        setCount(0)
    }
    console.log("Hello");
    
    return(
        <div>
            {/* <button onClick={updateValue}>count {count}</button> */}
            <button onClick={updateValue}>+1</button>
            <button onClick={sub}>-1</button>
            <button onClick={reset}>reset</button>
        </div>
    )
}
export default UseStateHook

// It is used to store the data and upadate the data dynamically
// whenever we call usestate hook is return in array with consist of value
//useEffect is a hook in react js which is used to avoid side affects in react js e.g. infinte rerendering component

//! Note
//UseEffect hook will not return any data 
//It accepts two thing 1. callback function 2. Array(dependency)