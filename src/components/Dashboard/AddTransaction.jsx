import Swal from "sweetalert2";
import { addTransaction } from "../../service/transactionService";
import { useState } from "react";

function AddTransaction({onTransactionAdded}){

    const [type, setType] = useState("EXPENSE");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [categoryName, setCategoryName] = useState("");
    const [transactionDate, setTransactionDate] = useState("");

   async function handleSubmit(e){

        e.preventDefault();
        try{
            
            await addTransaction({
                type,
                amount,
                description,
                categoryName,
                transactionDate,
            });

            await onTransactionAdded();

            Swal.fire({
                icon: "success",
                title: "Add new transaction successfully",
                text: "Success add new transaction",
                confirmButtonColor: "#41AB5D"
            })
            

        } catch(error){
            console.log(error);
            Swal.fire({
                icon: "error",
                title: "Failed to add transaction",
                text: "Cannot add new transaction",
                confirmButtonColor: "#41AB5D"
            });
        }
   }

    return (

        <div className=" md:min-h-[250px] rounded-xl bg-white p-8 shadow-md">
            
           <h2 className="text-xl font-bold text-black-800 mb-4">
                Add Transaction
           </h2>

           <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        onClick={() => setType("EXPENSE")}
                        className={`py-2 rounded-xl border-1 transition cursor-pointer ${
                            type === "EXPENSE"
                            ? "bg-[#d4f8e9] border-emerald-600 text-emerald-800"
                            : "bg-gray-100 border-transparent text-gray-600"
                        }`}
                    >
                        Expense
                    </button>

                    <button
                        type="button"
                        onClick={() => setType("INCOME")}
                        className={`py-2 rounded-xl border-1 transition cursor-pointer ${
                            type === "INCOME"
                            ? "bg-[#d4f8e9] border-emerald-600 text-emerald-800"
                            : "bg-gray-100 border-transparent text-gray-600"
                        }`}
                    >
                        Income
                    </button>
                </div>

                <label className="mb-2 block text-sm font-mediym text-gray-700 mt-2">
                    Amount
                </label>
                
                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2">
                    <span className="text-gray-500">Rp. </span>
                    <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="100.000" 
                        className="w-full outline-none text-gray-700"
                        required
                    />
                </div>
                
                <label className="mb-2 block text-sm font-medium text-gray-700 mt-2">
                    Description
                </label>
            
                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2 mt-1">
                    <input 
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Expense/Income description" 
                        className="w-full outline-none text-gray-700"
                        required
                    />
                </div>

                <label className="mb-2 block text-sm font-medium text-gray-700 mt-2">
                    Category
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2 mt-1">
                    <input 
                        type="text"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)} 
                        placeholder="Food"
                        className="w-full outline-none text-gray-700"
                        required
                    />
                </div>
                
                 <label className="mb-2 block text-sm font-medium text-gray-700 mt-2">
                    Date
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-2 mt-1">
                    <input 
                        type="date"
                        value={transactionDate}
                        onChange={(e) => setTransactionDate(e.target.value)}
                        className="w-full outline-none text-gray-700"
                        required
                    />
                </div>

                <button 
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition mt-2 cursor-pointer"
                >
                    Save Transaction

                </button>
                
           </form>

        </div>

    )
}

export default AddTransaction;