import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

const API_URL="https://jsonplaceholder.typicode.com/comments";
function Comments() {
    const[comment,setComment]=useState([]);
    const[name,setTitle]=useState("");
    const[email,setBody]=useState("");
    const[body,setName]=useState("");

    const[edit,setEdit]=useState(null);

    useEffect( ()=>{
        axios.get(API_URL)
        .then(res =>{
            setComment(res.data.slice(0,5));
        })},[]);

    const addPost= ()=>{
        if(!name || !email){
            alert("Field should not be empty!!!");
            return;
        }
        axios.post(API_URL, {
            name,email,body,userId:1
        })
        .then(res =>{
            setComment([...comment,res.data]);
        })
        setTitle("");
        setBody("");
        setName("");
        alert("Post added sucessfully");
    }

    // start edit function
    const startEdit=(com)=>{
        // to store the selecteid
        setEdit(com.id)
        // select
        setTitle(com.name);
        setBody(com.email);
        setName(com.body);
    }
// update post
const updatePost=()=>{
    axios.patch(`${API_URL}/${edit}`,{
        name,
        email,
        body,
        userId:1
    })
    .then(()=> {
        setComment(comment.map(p =>
            p.id===edit?{...p,name,email,body}:p
        ));
        alert("post updated successfully!!!");
    });
}

const cancelPost=()=>{
    setTitle("");
    setBody("");
    setName("");
}
  return (
    <div>
        <h3 className="text-center">Comments List</h3>
        <table className="table table-bordered border border-dark">
            <thead>
                <tr>
                    <td>ID</td>
                    <td>NAME</td>
                    <td>EMAIL</td>
                    <td>BODY</td>
                    <td>Action</td>
                </tr>
            </thead>
            <tbody>
                {
                    comment.map(com => (
                        <tr key={com.id}>
                            <td>{com.id}</td>
                            <td>{com.name}</td>
                            <td>{com.email}</td>
                            <td>{com.body}</td>
                            <td>
                                <button className="btn btn-warning" onClick={()=>startEdit(com)}>Edit</button>
                                <button className="btn btn-danger">Delete</button>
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
                        className="form-control"
                        placeholder="enter name"
                        value={name}
                        onChange={(e)=>setTitle (e.target.value)}
                         />
                    </td>
                    <td>
                        <input 
                        className="form-control"
                        placeholder="enter email"
                        value={email}
                        onChange={ (e) => setBody(e.target.value)}
                        />
                    </td>
                    <td>
                        <input 
                        className="form-control"
                        placeholder="Enter body"
                        value={body}
                        onChange={(e)=> setName(e.target.value)}
                        />
                    </td>
                    <td>
                        {edit ? (
                            <>
                            <button className="btn btn-success" onClick={updatePost}>Update</button>
                            <button className="btn btn-primary" onClick={cancelPost}>Cancel</button>
                            </>
                        ):
                        (<Button variant="primary" onClick={addPost}>ADD</Button>)}
                    </td>
                </tr>
            </tfoot>
        </table>
    </div>
  )
}

export default Comments