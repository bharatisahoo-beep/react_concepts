import { useState } from "react"
import { BiSolidEdit } from "react-icons/bi";

const UseStatetask2=()=>{
    const [userData,setUserData]=useState({
        username:"Bharati",
        age:23,
        email:"bharati@gmail.com",
        phone: 9876543210,
        gender:"female",
        loc:"BBSR",
        b_group:"B+"
    })
    const {username,age,email,phone,gender,loc,b_group}=userData

    const updateName=()=>{
        const newvalue=prompt("enter your name :")
        setUserData({...userData,username:newvalue})
    }
    const updateage=()=>{
        const newAge=Number(prompt("enter your age:"))
        setUserData({...userData,age:newAge})
    }
    return(
        <div className="task2">
            <div className="card">
                <div className="img"></div>
                <div className="text">
                    <h2>{username} <BiSolidEdit cursor="pointer" onClick={updateName}/></h2>
                    <p>{age} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                    <p>{email} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                    <p>{phone} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                    <p>{gender} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                    <p>{loc} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                    <p>{b_group} <BiSolidEdit cursor="pointer" onClick={updateName}/></p>
                </div>
            </div>
        </div>
    )
}
export default UseStatetask2