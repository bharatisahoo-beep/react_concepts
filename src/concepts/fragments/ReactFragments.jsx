import { Fragment } from "react"

const ReactFragments=()=>{
    let arr=['Sundari','Sheela','Mala','Leela']
    return(
        <>
            {/* <ul>
                {
                    arr.map((ele)=>{
                        return(
                            <>
                                <li>{ele}</li>
                                <a href="">{ele}</a>
                            </>
                        )
                    })
                }
            </ul> */}
            {/* <h1>{arr[0]}</h1> */}
            <Fragment>
                <h1>Hello</h1>
            </Fragment>
        </>
    )
}
export default ReactFragments

// Fragments are used to act like a wrap container. <> </>
// Fragments don't accept any attributes.
// it will act like wrap container. it is not create any node in dom.
// It is of two types :- 1) React fragments component  2) empty fragments
// It only accect only one attribute that is key props.
// Empty fragments doesn't accept any attribute.