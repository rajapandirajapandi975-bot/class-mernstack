import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";

function Dashboard() {
    const location = useLocation();
    const[userdata, setUserdata] = useState("");
    // function displaydata(){
    //     setUserdata(location.state);
    //     console.log(userdata)
    // } 
    
    useEffect(()=>{
        setUserdata(location.state);
    },[])
    
    const checkendpoint = async ()=>{
        const response = await API.get("/api/get");
        console.log(response.data);
    }

    return ( 
        <>
            <h1>Dashboard</h1>
            <div>{userdata.username}</div>
            <div>{userdata.password}</div>
            <button onClick={checkendpoint}>click me</button>
        </>
     );
}

export default Dashboard;