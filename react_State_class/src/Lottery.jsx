import { useState } from "react"
import { randomNum, sumRandom } from "./helper"
import Ticket from "./Ticket.jsx"
export default function Lottery({n,winCondition}){
    let [ticket,setTicket]=useState(randomNum(n));
    let winner = winCondition(ticket);
 
    let getRandom=()=>{
        setTicket(randomNum(n))
    }
    return (
        <div>
        <h2>Lottery Game</h2>
          <Ticket ticket={ticket}/>
         <h2>{winner && "Congratulationn you won"}</h2>
         <button onClick={getRandom}>Buy New Ticket</button>
        </div>
    )
}