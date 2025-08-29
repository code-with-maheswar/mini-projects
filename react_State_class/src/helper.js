function randomNum(n){
    let arr=new Array( n)
    for(let i = 0; i < n; i++){
       arr[i]=Math.floor(Math.random()*8);
    }

    return arr;
}
function sumRandom(arr){
     return arr.reduce(
        (sum,value)=>(
             sum+value
        )
    )
    
}

export {randomNum,sumRandom}