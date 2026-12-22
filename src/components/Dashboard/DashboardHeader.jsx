import { useEffect, useState } from "react"
import { dashboardSummary } from "../../service/dashboardService";

function DashboardHeader(){

    const [summary,setSummary] = useState(null);

    async function fetchDashboard(){

        try{
           const response =  await dashboardSummary();
           setSummary(response);

        } catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchDashboard();
    },[]);


    return(
        <div className="w-full mt-6 bg-emerald-700 px-5 py-6 rounded-xl shadow-md">

           <p className="text-md text-emerald-100">
                Current Balance
           </p>

            <h2 className="mt-1 text-3xl font-bold text-emerald-100">
                Rp {summary?.currentBalance.toLocaleString("id-ID")}
            </h2>

            <hr className="my-4 border-emerald-400"/>
            
            <div className="mt-4 grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">

                <div className="rounded-xl bg-white/10 p-3 sm:p-4">
                    <p className="text-sm text-emerald-100">
                        Income
                    </p>
                    <p className="mt-1 text-lg font-semibold sm:text-xl text-emerald-100">
                        Rp. {summary?.totalIncome.toLocaleString("id-ID")}
                    </p>
                </div>

                <div className="rounded-xl bg-white/10 p-3 sm:p-4">
                    <p className="text-sm text-emerald-100">
                        Expense
                    </p>
                    <p className="mt-1 text-lg font-semibold sm:text-xl text-emerald-100">
                        Rp. {summary?.totalExpense.toLocaleString("id-ID")}
                    </p>
                </div>

            </div>
          

        </div>
    )
} 

export default DashboardHeader