import React,{useEffect} from "react";
import { useSelector,useDispatch } from "react-redux";
import {userFetch} from "./userActions"

function App(){
    const dispatch=useDispatch()
    const {loading,users,error}=useSelector((state)=>state)

    useEffect(()=>{
      dispatch(userFetch());
    },[dispatch])

    if (loading) return <h2>loading...</h2>
    if(error) return <h2>error {error}</h2>

    return(
      <div>
        <h2>User List</h2>
        {users.map(user=>(
          <p key={user.id}>{user.name}</p>
        ))}
      </div>
    )
}
export default App