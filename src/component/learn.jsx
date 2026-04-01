import axios from 'axios';
import { Button } from 'bootstrap';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { MdDeleteForever } from "react-icons/md";
import { BsArrowUpCircleFill } from "react-icons/bs";
const Learnm = () => {
  const [learn, setLearn] = useState('')
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const ghugh = useNavigate();


  const AddUser = () => {
    return (
      ghugh("/AddUser")
    )
  }
  
  function GetData() {
    axios.get('https://6937a2604618a71d77cd163c.mockapi.io/ghugh').then((responce) => {
      setData((responce.data))
      console.log("ok")
    }).catch((error) => {
      setError(true)
    }).finally((Loading) => {
      setLoading(false)
    })
  }
  useEffect(() => {
    GetData();
  }, [])

  function DeleteUser(id) {
alert('Delete')
    axios.delete(`https://6937a2604618a71d77cd163c.mockapi.io/ghugh/${id}`).then((responce) => {
      setData(prev => prev.filter(item => item.id !== id));
      console.log("delete responce", responce)
    }).catch((error) => {
      setError();
     
    })
  }
 
  return (
    <div>
      <div className='header'>
        <h1 className='user'>User Details</h1>
        <div className='search'>
          <input type='search' placeholder='search' className='bar' />
        </div>
        <button type="button" class="btn btn-outline-success" onClick={AddUser}>Create New User</button>
      </div><hr></hr>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#ID</th>
            <th scope="col">FirstName</th>
            <th scope="col">LastName</th>
           < th scope="col">email</th>
             < th scope="col">password</th>
            <th scope="col">Address</th>
            <th scope="col">Phone</th>
            <th scope="col">Action

            </th>

          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <>

                <tr>
                  <th scope="row">{index + 1}</th>
                  <td>{item.firstName}</td>
                  <td>{item.lastName}</td>
                  <td>{item.email}</td>
                   <td>{item.password}</td>
                  <td>{item.address}</td>
                  <td>{item.phone}</td>
                  <td>
                   
                    <BsArrowUpCircleFill
                    className='delete'
                    onClick={() =>
                                        ghugh("/AddUser", { state: { item } })
                                    }
                    />
                    <MdDeleteForever
                    className='delet'
                      onClick={() => DeleteUser(item?.id)}
                    />
                  </td>

                </tr>
              </>
            )
          })}

        </tbody>
      </table>
    </div>
  )
}

export default Learnm
