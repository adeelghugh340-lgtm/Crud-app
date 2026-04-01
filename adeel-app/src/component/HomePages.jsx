import React,{useState} from "react";
// pure react 
const OneTwo = () =>{
const [color,setColor]=useState("red");
const [name,setName]=useState("adeel");
return(
    <div>

<h1>first state{color}</h1>
<h1> seacond state{name}</h1>
<button onClick={()=>setName('ghugh')}>click me</button>
<button onClick={()=>setName('Ali')}>click me</button>



    </div>
)
}
export default OneTwo;