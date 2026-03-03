const TernaryRender=()=>{
    let value=true
    let per=50
    let theme="light"
    return(
        <div>
            {value? <h1>Hello</h1>:<h1>Bye</h1>}

            {(per>70)?<p>Grade A</p>:(per>50 && per<70)? <p>Grade B</p>:<p>Fail</p>}

            <h1 style={theme==="dark"?{backgroundColor:"lightblue"}:{backgroundColor:"aquamarine"}}>Bharati</h1>
            <div className={`box ${theme==="dark"?"dark":"light"}`}></div>
        </div>
    )
}
export default TernaryRender

// backtides (`) is known as 