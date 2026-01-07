import axios from 'axios';
import { Button } from 'react-bootstrap';
import React, { useEffect, useState } from 'react'
// MOCK API URL
const API_URL="https://jsonplaceholder.typicode.com/posts"
function Post() {
    // create a state to store the data from url
    const[posts,setPost]=useState([]);

    // create state to store the values from the input fields
    const[title,setTiltle]=useState("");
    const[body,setBody]=useState("");

    // create state to store edit values
    const[edit,setEdit]=useState(null);
     

    // useeffect runs when the component is loaded
    useEffect( ()=>{
        axios.get(API_URL)
        .then(res =>{
            setPost(res.data.slice(0,5));
        } )},[]);

        // function to post :add new post
        const addPost=()=>{
            // validate the values
            if(!title || !body){
                alert("Field should not be empty!!!");
                return;
            }
            // send the data to url
            axios.post(API_URL,{
                title,body,userId:1
            })
            .then(res => {
                // add new post in exsisting post
                setPost([...posts,res.data]);

                // clear the form input fields
                setTiltle("");
                setBody("");
                alert("Post added sucessfully");
            });
        };

// start edit function
const startEdit=(post)=>{
    // to store the selected id
    setEdit(post.id);
    // select 
    setTiltle(post.title);
    setBody(post.body);
}

// update post put operation
const updatePost =()=>{
    axios.patch(`${API_URL}/${edit}`,{
        title,
        body,
        userId:1
    })
    .then(() =>{
        setPost(posts.map(p =>
            p.id===edit?{...p,title,body}:p
        ));
        alert("post updated successfully!!!");
    });
}

const cancelPost=()=>{
    setTiltle("");
    setBody("");
   
}

  return (
    <div>
        <h3 className='text-center'>Post List</h3>
        <table className='table table-bordered  border border-dark' >
            <thead>
                <tr>
                <td>ID</td>
                <td>TITLE</td>
                <td>BODY</td>
                <td>Action</td>
                </tr>
            </thead>
            <tbody>
                {
                    posts.map(post => (
                        <tr key={post.id}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>
                                <button className='btn btn-warning' onClick={()=>startEdit(post)}>Edit</button> {" "}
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
                        <input className='form-control'
                        placeholder='Enter title'
                        value={title}
                        onChange={(e) => setTiltle(e.target.value)}
                        />
                    </td>
                    <td>
                        <input className='form-control'
                        placeholder='enter body'
                        value={body}
                        onChange={(e) =>setBody(e.target.value)}
                        />
                    </td>
                    <td>
                        { edit ? (
                            <>
                            <button className='btn btn-success' onClick={updatePost}>Update</button>
                            <button className='btn btn-primary' onClick={cancelPost} >Cancel</button>
                            </>
                        ) :
                        (<Button variant="primary" onClick={addPost}>Add</Button>)}
                    </td>
                </tr>
            </tfoot>
        </table>
    </div>
  )
}

export default Post
