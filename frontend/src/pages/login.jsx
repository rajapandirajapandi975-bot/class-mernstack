import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import API from "../components/FormSchema/api";
import {jwtDecode} from"jwt-decode";

function Login(){
    const navigate=useNavigate();
    const location = useLocation();
    const registerdata = location.state;
    //const[email,setEmail]=useState("")
    //const[pass,setPass]=useState("")
    const[formdata,setFormdata]=useState({email:"",password:""})

    const print = async (e)=>{
        e.preventDefault();
    try{
        const response = await API.post("/api/auth/login", formdata)
        if(response.data.success === true){
        localStorage.setItem("token", response.data.token);
        const decoded=jwtDecode(response.data.token);
        if(decoded.role==="admin"){
            alert("Login Succes")
            navigate("/admin/dashboard", {state: response.data.user})
        }else if(decoded.role==="user"){
            alert("Login Success");
            navigate("/dashboard",{state: response.data.user})
        }
        else{
            console.log("Invalid Role");
        }
        console.log(decoded);
        }
    } catch(error){
        console.log(error.response.data);
    }
}

function handlechange(e){
    e.preventDefault();
    setFormdata({...formdata,[e.target.name]:e.target.value})
}

   return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 px-4">
        <form
            onSubmit={print}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl px-8 py-10 border border-gray-100"
        >
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Welcome Back!
                </h1>

                <p className="text-gray-500 mt-2 text-sm">
                    Login to continue your account
                </p>
            </div>

            <div className="flex flex-col gap-2 mb-5">
                <label className="text-gray-700 font-medium">
                    Email 
                </label>

                <input
                    className="border border-gray-300 p-3 rounded-lg outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    placeholder="Enter your email"
                    required
                    type="email"
                    name="email"
                    value={formdata.email}
                    onChange={handlechange}
                />
            </div>
            <div className="flex flex-col gap-2 mb-7">
                <label className="text-gray-700 font-medium">
                    Password
                </label>

                <input
                    className="border border-gray-300 p-3 rounded-lg outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    placeholder="Enter your password"
                    required
                    type="password"
                    name="password"
                    value={formdata.password}
                    onChange={handlechange}
                />
            </div>

            <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition duration-300"
            >
                Login
            </button>


        </form>
    </div>
);
}
export default Login;