import Card from "./Card"

const DefaultPropsConcept=()=>{
    let data=[
        {
            username:"Sundari",
            age:22
        },
        {
            age:27
        },
        {
            username:"Sheela"
        }
    ]
        
    
    return(
        <div>
            {
                data.map((ele)=>{
                return(
                    <Card user={ele}/>
                )
            })
            }
        </div>

    )
}
export default DefaultPropsConcept