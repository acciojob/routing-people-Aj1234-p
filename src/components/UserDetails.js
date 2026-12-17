import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
function UserDetails(){
  console.log("User details");
  const {id} = useParams();
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);

  console.log("user ",user);
  useEffect(()=>{
     let ignore = false;
     setLoading(true);
     setError(null);
     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
     .then(res=>{
      if(!res.ok) throw new Error("Not found");
      return res.json();
     })
     .then((data)=>{
      if(!ignore) setUser(data);
     })
     .catch((err)=>{
        if(!ignore) setError(err.message);
     })
     .finally(()=>{
      if(!ignore) setLoading(false);
     })

     return ()=> {ignore= true;}
  },[id]);

  if(loading) return <p>Loading...</p>
  if(error) return <p>{error} <Link to="/">Back</Link></p>
  return (
    <>
       <h1>User Details</h1>
       <p><b>Name:</b> {user.name}</p>
       <p><b>UserName:</b> {user.username}</p>
       <p><b>Email:</b> {user.email}</p>
       <p><b>Phone:</b> {user.phone}</p>
       <p><b>Website:</b> {user.website}</p>
    </>
  )
}

export default UserDetails;