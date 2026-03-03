import { useEffect, useState } from "react"

const UseEffectHookHome=()=>{
    const[count,setCount]=useState(0)
    const[val,setValue]=useState(10)
    const fdata=()=>{
        console.log("fdata function");   
    }
    // useEffect(()=>{
    //     fdata()
    // },[])
    // console.log("Hello");

    useEffect(()=>{
        fdata()
    },[count])
    
    return(
        <div>
            Bharati
            <h2>{count}</h2>
            <p>{val}</p>
            <button onClick={()=>setCount(count+1)}>Update</button>
            <button onClick={()=>setValue(val+10)}>Update val</button>
        </div>
    )
}
export default UseEffectHookHome