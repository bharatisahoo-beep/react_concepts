import React, { useRef, useState } from 'react'
import { IoEyeOffSharp, IoEyeSharp } from 'react-icons/io5'
import { Navigate, useNavigate } from 'react-router-dom'


const Login = () => {
    const [formData,setFormData]=useState({
        email:"",
        password:""
    })
    const[passwordIcon,setPasswordIcon]=useState(false)
    // const {email,password}=formData
    const navigate=useNavigate()

    const handleInput=(e)=>{
        const{name,value}=e.target
        setFormData({...formData,[name]:value})
    }
    const togglePassword=()=>{
        setPasswordIcon(!passwordIcon)
        
    }
    const handleForm=(e)=>{
        e.preventDefault()
        localStorage.setItem("jwt_token",JSON.stringify("xhjbjhbuibbjnswu"))
        navigate("/dashboard")
        
    }
  return (
    <div className='h-screen w-full flex items-center justify-center'>
        <div >
            <form onSubmit={handleForm} className='h-[400px] w-[300px] border-2 rounded-2xl flex-col items-center gap-[20px] pt-[50px]'>
                <h2 className='text-center font-extrabold text-3xl'>Login</h2>
                <div className='flex flex-col w-[80%] m-auto p-2 gap-3'>
                    <label htmlFor="">Email</label>
                    <input type="email" className='p-2 border-1 rounded-sm' name='email' value={formData.email} onChange={handleInput}/>
                    
                </div>
                <div className='flex flex-col w-[80%] m-auto p-2 gap-3 relative'>
                    <label htmlFor="">Password</label>
                    <input type={passwordIcon?"text":"password"} className='p-2 border-1 rounded-sm' name='password' value={formData.password} onChange={handleInput}/>  
                    <div className='p-1 absolute top-12.5 right-7 cursor-pointer flex items-center justify-center' onClick={()=>setPasswordIcon(!passwordIcon)}>
                        {
                            passwordIcon?<IoEyeSharp size={20} />:<IoEyeOffSharp size={20}/>
                        }
                    </div>
                </div>
                <div className='flex flex-col w-[80%] m-auto p-2 gap-3'>
                    <button className='bg-blue-300 p-3 rounded-sm cursor-pointer'>Submit</button>
                </div>
            </form>
        </div>
        
    </div>
  )
}

export default Login