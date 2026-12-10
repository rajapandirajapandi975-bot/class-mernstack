import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/FormSchema/registerschema";
import API from "../components/FormSchema/api"

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit1 = async (data)=>{
        try{
            const response = await API.post("/api/auth/register",
                data
            )
            if(response.data.success===true){
                alert("register success");
                navigate("/")
            }else{
                console.log(response.data)
            }
        }catch(error){
            console.log(error.response.data)
        }
       
    }
   return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 px-4 py-8">

        <form
            onSubmit={handleSubmit(onSubmit1)}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl px-8 py-8 border border-gray-100"
        >

            <div className="text-center mb-7">
                <h1 className="text-3xl font-bold text-gray-800">
                    Create Account
                </h1>

                <p className="text-gray-500 mt-2 text-sm">
                    Register to get started with us
                </p>
            </div>

            <div className="flex flex-col gap-2 mb-5">
                <label className="text-gray-700 font-medium">
                    Full Name
                </label>

                <input
                    placeholder="Enter your name"
                    type="text"
                    {...register("name")}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />

                <p className="text-red-500 text-sm">
                    {errors.name?.message}
                </p>
            </div>

            <div className="flex flex-col gap-2 mb-5">
                <label className="text-gray-700 font-medium">
                    Email 
                </label>

                <input
                    placeholder="Enter your email"
                    type="email"
                    {...register("email")}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />

                <p className="text-red-500 text-sm">
                    {errors.email?.message}
                </p>
            </div>

            <div className="flex flex-col gap-2 mb-5">
                <label className="text-gray-700 font-medium">
                    Password
                </label>

                <input
                    placeholder="Enter your password"
                    type="password"
                    {...register("password")}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />

                <p className="text-red-500 text-sm">
                    {errors.password?.message}
                </p>
            </div>

            <div className="flex flex-col gap-2 mb-7">
                <label className="text-gray-700 font-medium">
                    Age
                </label>

                <input
                    placeholder="Enter your age"
                    type="number"
                    {...register("age", { valueAsNumber: true })}
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none transition duration-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />

                <p className="text-red-500 text-sm">
                    {errors.age?.message}
                </p>
            </div>

            <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition duration-300"
            >
                Create Account
            </button>

        </form>
    </div>
);
}

export default Register;