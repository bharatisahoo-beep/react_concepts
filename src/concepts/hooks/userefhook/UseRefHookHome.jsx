import { useRef, useState } from "react"

const UseRefHookHome=()=>{
    // const [text,setText]=useState('sundari')
    // console.log('Hello');
    
    const nameRef=useRef()
    // console.log(nameRef);

    const updateText=()=>{
        nameRef.current.innerText="Leela"
    }
    console.log("Hello");
    
    
    return(
        <div>
            {/* <h1>{text}</h1>
            <button onClick={()=>setText("Leela")}>Update Name</button> */}

            <h1 ref={nameRef}>Sundari</h1>
            <button onClick={updateText}>Update Name</button>
        </div>
    )
}
export default UseRefHookHome


// UseRef hook is used to target the element directly in the real dom.
//by useref hook the component is not rerender again, only updation is happen.
// instead of inheriting the method from direct object, it create a copy for a 