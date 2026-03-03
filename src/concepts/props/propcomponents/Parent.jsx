import React from "react";
import Child from "./Child";

const Parent=()=>{
    return(
        <div id='parent' className="parent" >
            <Child name="Bharati" age={23} email="bharati@gmail.com"/>
            <Child name="Pravati" age={23} email="pravati@gmail.com"/>
            <Child name="Sipun" age={23} email="sipun@gmail.com"/>
        </div>
    )
}
export default Parent