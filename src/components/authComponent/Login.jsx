import { useState } from "react";
import { X } from "lucide-react";
import { Lock,Eye,EyeClosed,User } from "lucide-react";

function Login({onClose}){

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4">

            <div className="relative w-full max-w-xl overflow-hidden bg-white md:min-h-[500px] rounded-xl bg-white p-8 shadow-xl">
                <button 
                    type="button"
                    onClick={onClose}
                    className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-xl text-gray-600 shadow-sm transition hover:bg-gray-100 hover:text-black cursor-pointer"
                >
                    <X size={20}/>

                </button>

                <div className="text-center">
                    <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl">
                        <Lock size={24} color="green"/>
                    </div>
                    
                    <h1 className="text-2xl font-bold text-gray-900 mt-2">
                        Welcome Back!
                    </h1> 

                    <p className="text-gray-400 mt-1">
                        Login to your account to continue
                    </p>
                </div>

                <form action="">
                    <div className="flex-row items-center justify-center mt-5">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Username
                        </label>

                        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-green-600 focus focus-within:ring-2 focus-within:ring-green-100 transition-all">
                             <input 
                                type="text" 
                                placeholder="Enter your username"
                                className="w-full outline-none"
                                required
                             />

                             <User size={18} className="text-gray-400"/>
                        </div>
                       

                        <label className="mt-4 mb-2 block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        
                        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all ">
                            <input 
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="w-full outline-none"
                        />
                        <button
                            type="button"
                            className="cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ?  <Eye size={18} className="text-gray-400"/> : <EyeClosed size={18} className="text-gray-400"/> }
                        </button>
                        </div>
                        
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-5 rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 cursor-pointer"
                    >
                        Login

                    </button>
                </form>
                
                
            </div>

        </div>
    )
}




export default Login;