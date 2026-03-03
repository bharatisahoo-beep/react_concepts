import React from 'react'

const Tailwindcssconcept = () => {
    const arr=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div className='w-screen h-screen h-auto flex flex-wrap gap-6 justify-evenly p-5'>
        {/* <h1 className='bg-[#8e8ed5] text-black text-[40px] text-center font-extrabold underline uppercase'>Tailwindcssconcept</h1> */}
        {
            arr.map((ele,index)=>{
                return(
                    <div className='w-52 h-52 bg-gray-500 border-2 border-black rounded-lg flex justify-center items-center hover:bg-amber-200 hover:scale-105 transition-all duration-[2s] animate-pulse'>{ele}</div>
                )
            })
        }
    </div>
  )
}

export default Tailwindcssconcept