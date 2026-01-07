import axios from 'axios';
import  { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';
const API_URL="https://jsonplaceholder.typicode.com/users";
function Users() {
    const [user,setUser]=useState([]);
    const [name,setName]=useState("");
    const [username,setUsername]=useState("");
    const [email,setEmail]=useState("");
    const [phoneno,setPhoneno]=useState("");
    const[edit,setEdit]=useState(null);

    useEffect( ()=>{
        axios.get(API_URL)
        .then(res =>{
            setUser(res.data.slice(0,5))
        })},[]);
const addPost=()=>{
    if(!name||!username||!email||!phoneno){
        alert("Field should not be empty");
        return;
    }
    axios.post(API_URL,{name,username,email,phoneno,userId:1})
    .then(res =>{
        setUser([...user,res.data])

        setName("");
        setUsername("");
        setEmail("");
        setPhoneno("");
        alert("Post added successfully");
    });
};

const startEdit=(use)=>{
    setEdit(use.id);
    setName(use.name);
    setUsername(use.username);
    setEmail(use.email);
    setPhoneno(use.phoneno)
}

const updatePost=()=>{
    axios.patch(`${API_URL}/${edit}`,{
        name,username,email,phoneno,userId:1
    })
    .then(()=>{
        setUser(user.map(p=>
            p.id===edit?{...p,name,username,email,phoneno}:p
        ));
        alert("post updated succesfully")
    });
}

const cancelPost=()=>{
    setName("");
    setUsername("");
    setEmail("");
    setPhoneno("");
}

  return (
    <div>
        <h3 className='text-center'>Users List</h3>
        <table className='table table-bordered border border-dark'>
            <thead>
                <tr>
                    <td>ID</td>
                    <td>Name</td>
                    <td>UserName</td>
                    <td>Email</td>
                    {/* <td>Address</td> */}
                    <td>Phone No</td>
                    <td>Action</td>
                </tr>
                </thead>
                <tbody>
                   {
                    user.map(use=>(
                        <tr key={use.id}>
                            <td>{use.id}</td>
                            <td>{use.name}</td>
                            <td>{use.username}</td>
                            <td>{use.email}</td>
                            {/* <td>{use.address}</td> */}
                            <td>{use.phone}</td>
                            <td>
                                <button className='btn btn-warning' onClick={()=>startEdit(use)}>Edit</button>{" "}
                                <button className='btn btn-danger' >Delete</button>
                            </td>
                        </tr>
                    ))
                   }
                </tbody>
            <tfoot>
                <tr>
                    <td></td>
                    <td>
                        <input 
                        className='form-control'
                        placeholder='Enter name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        />
                    </td>
                    <td>
                        <input 
                        className='form-control'
                        placeholder='Enter UserNmae'
                        value={username}
                        onChange={(e)=> setUsername(e.target.value)}
                        />
                    </td>
                    <td>
                        <input 
                        className='form-control'
                        placeholder='Enter email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </td>
                    <td>
                        <input 
                        className='form-control'
                        placeholder='Enter phoneno'
                        value={phoneno}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </td>
                    <td>
                        {edit ? (
                            <>
                            <button className='btn btn-success' onClick={updatePost}>Update</button>
                            <button className='btn btn-primary' onClick={cancelPost}>Cancel</button>
                            </>
                        ):(
                           <Button variant="primary" onClick={addPost}>Add </Button>
                        )}
                    </td>
                </tr>
            </tfoot>
        </table>
    </div>
  )
}

export default Users