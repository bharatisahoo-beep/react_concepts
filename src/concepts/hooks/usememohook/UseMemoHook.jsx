import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
    const[count,setCount]=useState(0)
    const expensiveCalculation=useMemo(()=>{
        let sum=0
        for(let i=1;i<=100000000;i++){
            sum+=i
        }
        return sum
    },[])
    console.log(expensiveCalculation);
    
  return (
    <div>
        <h1>UseMemoHook</h1>
        <h1 className='text-2xl'>{count}</h1>
        <button className='p-2 border bg-amber-100 cursor-pointer rounded-lg'onClick={()=>setCount(count+1)}>Update</button>
    </div>
    
  )
}

export default UseMemoHook