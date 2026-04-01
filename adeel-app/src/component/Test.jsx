import React, { useState } from "react";
const Ali= () =>{
const [color,setColor]=useState("");
const[name,setName]=useState("");
return(
<>

<h1>first state{color}</h1>
<h1>second state{name}</h1>

<button onClick={()=>setName("s;kjfskfdjskfkj")}>click me</button>

</>
)
}
export default Ali;