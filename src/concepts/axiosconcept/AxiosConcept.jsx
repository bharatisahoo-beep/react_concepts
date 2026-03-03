import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosConcept = () => {
    const [products,setProducts]=useState([])

    //Axios is a third party library. It is used to handle the api/http request in frontend.

    const fdata=async () =>{
        const {data}=await axios.get("https://fakestoreapi.com/products")
        setProducts(data)
        
    }
    useEffect(()=>{
        fdata()
    },[])
  return (
    <div>
        <h1>AxiosConcept</h1>
        {
            products.length===0? <h1>Loading.....</h1> : products.map((ele)=>{
                return(
                    <h3>{ele.title}</h3>
                )
            })
        }
    </div>
  )
}

export default AxiosConcept

// http has 5 method:- get
                    // post
                    // put
                    // patch
                    // delete
// fast way to handle promises is async await
// organized way is then catch