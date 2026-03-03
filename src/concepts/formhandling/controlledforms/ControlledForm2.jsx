import { useState } from "react"

const ControlledForm2=()=>{
    const[formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        course:""
    })
    const{username,email,password,course}=formData
    const[errors,setErrors]=useState(null)
    const handleInput=(e)=>{
        const{name,value}=e.target
        setErrors(null)
        setFormData({...formData,[name]:value})
    }
    const handleForm=(e)=>{
        e.preventDefault()
        //! write a logic to send the data to backend
        // if(!formData.username){
        //     setErrors(true)
        // }
        console.log(formData);
        setFormData({
            username:"",
            email:"",
            password:"",
            course:""
        })

    }
    return(
        <div>
            <form onSubmit={handleForm}>
                <div>
                    <input type="text" placeholder="your name" name="username" value={username} onChange={handleInput} />
                </div>
                <div>
                    <input type="email" placeholder="your email" name="email" value={email} onChange={handleInput} />
                </div>
                <div>
                    <input type="password" placeholder="your password" name="password" value={password} onChange={handleInput}/>
                </div>
                <div>
                    <label htmlFor="">Course</label>
                    <select name="course" onChange={handleInput}>
                        <option value="" selected={!course?true:false}></option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="MCA">MCA</option>
                        <option value="B.Sc">B.Sc</option>
                        <option value="M.Tech">M.Tech</option>
                    </select>
                </div>
                <button>Submit</button>
            </form>
        </div>
    )
}
export default ControlledForm2