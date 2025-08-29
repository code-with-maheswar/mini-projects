import { useState } from "react";

export default function Counter(){
    let [count,setCount]=useState(0);
     
    function counter(){
        setCount(count+1);
        
    }

    return (
            <>
            <p>count : {count}</p>
            <button onClick={counter}>click</button>
            </>
    )
}