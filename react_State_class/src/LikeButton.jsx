import { useState } from "react"

export default function LikeButton(){
     let[onLike,setOnLike]=useState(false);
     let[onClick,setOnClick]=useState(0);
     let styles={color:"red"}
    let incLike = () => {
     setOnLike(!onLike);
     setOnClick(onClick+1);

    };
    return (<div>
        <p>click:{onClick}</p>
        <p onClick={incLike}>
            {
               onLike?(<i className="fa-solid fa-heart" style={styles}></i>

               ):(<i className="fa-regular fa-heart"></i>)
            }
           </p>
    </div>)
}