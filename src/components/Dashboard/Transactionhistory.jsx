import { useEffect, useState } from "react";

function Transactionhistory({transactions}){

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(3);
    const [selectedDate, setSelectedDate] = useState("");

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

     const sortedTransactions = [...transactions].sort(
        (a,b) => new Date(b.transactionDate) - new Date(a.transactionDate)
    );

    const filterTransactions = sortedTransactions.filter((transaction) => {
        return !selectedDate || transaction.transactionDate.slice(0,10) == selectedDate;
    })


    const currentTransaction = filterTransactions.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    const totalPages = Math.ceil(
        filterTransactions.length / itemsPerPage
    );


    useEffect(() => {
        setCurrentPage(1);
    },[selectedDate]);
   

    return (
        <div className="md:min-h-[250px] rounded-xl bg-white p-8 shadow-md">

            <div className="flex justify-between items-center mb-3">

            <h2 className="text-xl font-bold text-black-800 mb-4">
                Transaction History
            </h2>

            <input 
                type="date" 
                className="border rounded-lg px-2 py-2 bg-emerald-700 border-emerald-700 text-white font-bold cursor-pointer"
                onChange={(e) => setSelectedDate(e.target.value)}
                value={selectedDate}
            />

            </div>

            <div className="flex justify-between border-b pb-3 text-sm text-gray-500">
               <p>Transaction</p>
               <p>Amount</p>                  
            </div>

            <div>
                {currentTransaction.map((transaction) => (
                    <div className="flex justify-between items-center border-b py-5">

                        <div>
                            <h3 className="font-semibold text-gray-800">
                                {transaction.categoryName}
                             </h3>
                            <p className="text-sm text-gray-500">
                                {transaction.description}
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                                {transaction.transactionDate}
                            </p>
                        </div>

                        <p className={`font-semibold ${
                            transaction.type === "INCOME"
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}>
                            {transaction.type === "INCOME" ? "+" : "-"}
                            {" Rp "}
                            {Number(transaction.amount).toLocaleString("id-ID")}
                        </p>
                        
                    </div>
                ))}

                <div className="flex items-center justify-between mt-5">

                    <div className="flex items-center gap-2">
                         <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-2 bg-emerald-100 rounded-lg text-sm disabled:opacity-400 hover:bg-emerald-200 cursor-pointer"
                        >
                            Previous
                         </button>

                          {Array.from({length: totalPages}, (_, index) => (
                             <button
                                key={index}
                                onClick={() => setCurrentPage(index + 1)}
                                className={`w-9 h-9 rounded-lg text-sm cursor-pointer ${
                                    currentPage === index + 1
                                    ? "bg-emerald-600 text-white"
                                    : "hover:bg-gray-100 text-gray-700"
                                }`}
                            >           
                                {index + 1}
                            </button>
                             ))}

                              <button
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-2 bg-emerald-100 rounded-lg text-sm disabled:opacity-400 hover:bg-emerald-200 cursor-pointer"
                              >
                                 Next
                            </button>

                    </div>

                </div>
            </div>





        </div>
    )
}

export default Transactionhistory;