import { Fragment } from "react"

const ListAndKeys=()=>{
    let arr=['Bharati','Sipun','Laxmi','Mamun']
    return(
        <div>
            {
                arr.map((ele,index)=>{
                    return(
                        <Fragment key={index}>
                            <h1>{ele}</h1>
                            <p>ii</p>
                        </Fragment>
                    )
                })
            }
        </div>
    )
}
export default ListAndKeys




