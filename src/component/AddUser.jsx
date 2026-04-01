import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// import {ADD_USER, update_USER} from '../generic/api';

const AddUser = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  // const [data,setData]=useState([]);
  // const [error,setError]=useState(false)
  const [loading,setLoading]=useState(true)
  const abc=useNavigate()
const { state } =useLocation();
const isExistingUser = !!state?.item;

  useEffect(()=>{
if(state?.item){
const { item }=state;
setFirstName(item.firstName || '');
setLastName(item.lastName || '');
setEmail(item.email || '');
setPassword(item.password || '');
setAddress(item.address || '');
setPhoneNumber(item.phoneNumber || '');
}
  },[state])
  const mangeUser=(e)=>{
    e.preventDefault();
    setLoading(true);
if(isExistingUser){
const { item }=state;

 axios
    .put(`https://6937a2604618a71d77cd163c.mockapi.io/ghugh/${item.id}`,
      {firstName,
        lastName,
        email,
        password,
        address,
        phoneNumber
      })
      .then(()=>{
     
      abc("/");
    }).catch((error)=>{
       console.log("create erroe",error)
    }).finally((loading)=>setLoading(false));

}else{
  axios.post('https://6937a2604618a71d77cd163c.mockapi.io/ghugh',
      {
        firstName,
        lastName,
        email,
        password,
        address,
        phoneNumber
      })
      .then(()=>{
     
      abc("/");
    }).catch((error)=>{
      console.log("create erroe",error)
    }).finally((loading)=> setLoading (false));
  }
  };
  return (
    <div>
      
        <h1>
            {isExistingUser? 'update user':'Create New User'}</h1>

            <form onSubmit={mangeUser}>
             <div class="form-floating mb-3" className='jutt'>
            <label for="floatingInput"> </label>
            <input type="text" class="form-control" id="floatingInput"
            placeholder='First name' onChange={(e) => setFirstName(e.target.value)}
             value={firstName}
             requried
             />

          </div>
           <div class="form-floating" className='jutt'>
              <label for="floatingInput"> </label>
            <input type="text" class="form-control" id="floatingInput"
             placeholder='Last name' onChange={(e) => setLastName(e.target.value)}
              value={lastName}
              requried />
          </div><div class="form-floating" className='jutt'>
              <label for="floatingInput"> </label>
            <input type="email" class="form-control" id="floatingInput"
             placeholder='Email' onChange={(e) => setEmail(e.target.value)}
              value={email}
              requried />

          </div>
          <div class="form-floating" className='jutt'>
              <label for="floatingInput"> </label>
            <input type="password" class="form-control" id="floatingPassword"
             placeholder='Password' onChange={(e) => setPassword(e.target.value)} 
             value={password} 
             requried/>
          </div>
          <div class="form-floating" className='jutt'>
              <label for="floatingInput"> </label>
            <input type="number" class="form-control" id="floatingInput"
             placeholder='Phone number' onChange={(e) => setPhoneNumber(e.target.value)}
              value={phoneNumber}
              requried />

          </div>
          <div class="form-floating" className='jutt'>
              <label for="floatingInput"> </label>
            <input type="text" class="form-control" id="floatingInput"
             placeholder='Address' onChange={(e) => setAddress(e.target.value)}
              value={address}
              requried />

          </div>
          <div class="mb-3" className='jutt' >
            <br></br>
              <button type="submit" class="btn btn-primary" >
                {isExistingUser ? 'update': 'submite'}
              </button>
            </div>
        
        </form>
    </div>
  );
};

export default AddUser