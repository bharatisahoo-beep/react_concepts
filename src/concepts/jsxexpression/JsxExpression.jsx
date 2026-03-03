import React from "react";
const JsxExpression=()=>{
    // jsx expression is used to access the js variables or functions inside the jsx | html
    // syntax --> {}

    //! Note --> inside the jsx expression is not possible to declare a variable, but initialization is possible.

    //! How to use js function || how to call js functions.

    //! if a function is returning a jsx element then only we called as a component , if it's not returning any jsx element then it is a js function

    //! inside the jsx expression if we want to use conditional statement then we need to use ternary operator. if i want to use loop then map method is used.

    let username="Bharati"

    let demo=()=>{
        console.log("demo function");      
    }
    let is_active=true
    if(is_active===true){
        console.log("true block");
    }
    else{
        console.log("false block");     
    }

    let arr=["Sundari","Sheela","Mala"]

    return (
        <div>
            {/* <h1>{username}</h1>
            {username="Sipun"} */}
            <button onClick={demo}>Click</button>
            {
                is_active?<h1>I am safe</h1>: <h1>I am dead</h1>
            }
            <h1>{arr[0]}</h1>
            <h1>{arr[1]}</h1>
            <h1>{arr[2]}</h1>
            <hr />
            {
                arr.map((ele)=>{
                    return <h1>{ele}</h1>
                })
            }
        </div>
    )
}
export default JsxExpression