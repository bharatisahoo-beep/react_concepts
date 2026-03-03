import { useState } from "react"

const Child=({count})=>{
    console.log("child");
    const []=useState(10)
    return(
        <div>
            <h2>{count} in child</h2>
            <h2>{val} in child</h2>
            <button onClick={()=>{setInterval(val+10)}}>update value</button>

        </div>
    )
}
export default Child