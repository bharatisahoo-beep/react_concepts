import { useRef } from "react"
import "./userefhook.css"
const UseRefHookTask1=()=>{
    const themeRef=useRef()
    const changeTheme=()=>{
        themeRef.current.classList.toggle("dark")
    }

    return(
        <div className="homepage demo remo" ref={themeRef}>
            <button onClick={changeTheme}>Theme</button>
            <br />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores error laborum, magnam dolorem sapiente facilis ratione numquam maiores iure voluptas impedit repudiandae, excepturi molestiae hic at quidem nam suscipit animi commodi fugiat officia eaque. Distinctio minima quasi nam vero accusamus cumque possimus aliquam quibusdam, quidem quisquam id harum nisi dolorum corporis dolore illum. Aperiam sed molestias, impedit magni fuga saepe reprehenderit natus inventore architecto eius totam temporibus in dolores blanditiis distinctio deleniti recusandae voluptatem. Fugiat nisi pariatur non? Dignissimos nulla, saepe sequi a error reiciendis, necessitatibus quas, pariatur rerum ratione magni repudiandae! Unde, voluptas incidunt. Nisi blanditiis illo eius accusantium.</p>
        </div>
    )
}
export default UseRefHookTask1