import {User, UserCheck, Eye, EyeClosed } from "lucide-react";;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { register } from "../../service/authService";

function Register(){
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        confirmPassword: ""
    });
    const navigate = useNavigate();

    async function handleRegister(e) {
        e.preventDefault();

        const{username, password, confirmPassword} = formData;

        if(password !== confirmPassword){
            Swal.fire({
                icon: "error",
                title: "Wrong Password",
                text: "Password does not match",
                confirmButtonColor: "#41AB5D"
            })
            return;
        };

        try{
            await register({
                username,
                password
            });
           

            Swal.fire({
                icon: "success",
                title: "Register Succeed",
                text: "Please Login",
                confirmButtonColor: "#41AB5D",
            });

            navigate("/");

        } catch(error){
            console.log(error);
        }
    }

    function handleChange(e){
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur px-4">

            <div className="relative w-full max-w-xl overflow-hidden bg-white md:min-h-[600px] rounded-xl bg-white p-8 shadow-xl">
                
                <div className="text-center">
                    <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl">
                        <UserCheck size={24} color="green"/>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 mt-2">
                        Create new account
                    </h1>

                    <p className="text-gray-400 mt-1">
                        Please fill the form below to get started
                    </p>
                </div>

                <form onSubmit={handleRegister}>
                    <div className="flex-row items-center justify-center mt-5">

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Username
                        </label>

                        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-green-600 focus focus-within:ring-2 focus-within:ring-green-100 transition-all">
                            <input 
                                type="text"
                                name="username"
                                placeholder="Enter your username" 
                                className="w-full outline-none"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                            <User size={18} className="text-gray-400"/>
                        </div>

                        <label className="mt-2 mb-2 block text-sm font-medium text-gray-700">
                            Password
                        </label>

                        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="Enter your password" 
                                className="w-full outline-none" 
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                className="cursor-pointer"

                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <Eye size={18} className="text-gray-400"/> : <EyeClosed size={18} className="text-gray-400"/>}

                            </button>
                        </div>

                        
                        <label className="mt-2 mb-2 block text-sm font-medium text-gray-700">
                            Confirm Password
                        </label>

                        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="Confirm your password" 
                                className="w-full outline-none" 
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                className="cursor-pointer"

                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <Eye size={18} className="text-gray-400"/> : <EyeClosed size={18} className="text-gray-400"/>}

                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-5 rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 cursor-pointer"
                        
                    >
                        Register
                    </button>

                    <p className="text-center text-gray-500 mt-8 cursor-pointer">
                        Already have an account ? 
                        <span className="hover:text-green-600">
                            {" "}Login
                        </span>
                    </p>


                </form>



            </div>

        </div>

    );
}

export default Register;