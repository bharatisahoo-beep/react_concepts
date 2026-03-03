import { useRef } from "react";
import { toast } from "react-toastify";

const UncontrolledFormsHandling=()=>{
    const usernameRef=useRef(null)
    const passwordRef=useRef(null)
    const maleRef=useRef(null)
    const femaleRef=useRef(null)
    const othersRef=useRef(null)
    const handleform=(e)=>{
        e.preventDefault()
        // console.log(usernameRef.current.value);
        const username=usernameRef.current.value
        if(!username){
            usernameRef.current.style.outline="2px solid blue"
            toast.error("Username is required",{position:"top-center"});
            setTimeout(() => {
                usernameRef.current.style.outline="none"
            }, 2000);
            return
        }
        const password=passwordRef.current.value
        if(!password){
            toast.error("Password is required",{position:"top-center"});
            return
        }
        // const male=maleRef.current.checked
        // const female=femaleRef.current.checked
        // const others=othersRef.current.checked
        const gender=(maleRef.current.checked?"male":(femaleRef.current.checked)?"females":(othersRef.current.checked)?"others":null)
        // console.log("Hello");
        const data={
            username,
            password,
            male,
            female,
            others
        }
        // localStorage.setItem("details",JSON.stringify(data))
        usernameRef.current.value=""
        passwordRef.current.value=""
        // console.log("Form submitted");
    }
    return(
        <>
            <form onSubmit={handleform}>
                <input type="text" placeholder="Enter your Name" ref={usernameRef}/>
                <br /><br />
                <input type="text" placeholder="Enter your Password" ref={passwordRef}/>
                <br/>
                <label htmlFor="male"> <input type="radio" value="male" id="male" name="gender" ref={maleRef}/>Male</label>
                <label htmlFor="female"> <input type="radio" value="female" id="female" name="gender" ref={femaleRef}/>Female</label>
                <label htmlFor="others"> <input type="radio" value="others" id="others" name="gender" ref={othersRef} />Others</label>
                <button>Submit</button>
            </form>
        </>
    )
}
export default UncontrolledFormsHandling

//return statement is used to stop the entire execution.