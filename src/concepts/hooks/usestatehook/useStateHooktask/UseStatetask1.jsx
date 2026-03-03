import { useState } from "react";
import { IoMdHeartEmpty } from "react-icons/io";
const UseStateTask1=()=>{
    const [proposal,SetProposal]=useState(null)

    const acceptProposal=()=>{
        SetProposal(<GoHeart fill='red'/>)
    }
    const rejectProposal=()=>{
        SetProposal(<FaHeartCrack fill='red'/>)
    }
    const reject=()=>{
        SetProposal(<IoMdHeartEmpty />)
    }
    return(
        <div className="main-box">
            <div className="box">
                {/* {
                    proposal===null?<IoMdHeartEmpty />:(proposal===true)?<GoHeart fill='red'/>:<FaHeartCrack fill='red'/>
                } */}
                <div className="heart">
                    {
                        proposal
                    }
                </div>
                <div className="btn">
                    <button onClick={acceptProposal}>Accept🥰💖</button>
                    <button onClick={rejectProposal}>Reject🥲😔</button>
                    <button onClick={reject}>Change Your Mind</button>
                </div>   
            </div>
        </div>
    )
}
export default UseStateTask1