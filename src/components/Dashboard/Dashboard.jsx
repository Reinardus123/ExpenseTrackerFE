import AddTransaction from "./AddTransaction";
import DashboardHeader from "./DashboardHeader";
import { useState,useEffect } from "react";
import { dashboardSummary } from "../../service/dashboardService";
import Transactionhistory from "./Transactionhistory";
import { getAllTransaction } from "../../service/transactionService";

function Dashboard(){

    const username = localStorage.getItem("username");
     const [summary,setSummary] = useState(null);
     const [history, setHistory] = useState([]);

    async function fetchDashboard(){

        try{
           const response =  await dashboardSummary();
           setSummary(response);

        } catch(error){
            console.log(error);
        }
    }

    async function fetchHistory(){

        try{
            const response = await getAllTransaction();
            setHistory(response);
            console.log(response);
        } catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        fetchHistory();
        fetchDashboard();
    },[]);



    return (
        
        <div className="min-h-screen w-full bg-emerald-50">

            <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-4 lg:px-6">
                <header className="mb-8">
                    <h1 className="text-2xl font-semibold text-emerald-700 md:text-4xl">
                        Expense Tracker
                    </h1>
                    <p className="mt-3 text-lg font-semibold text-gray-800">
                        Welcome back, {username}!
                    </p>
                </header>

                <section className="w-full flex justify-center items-center">
                    <DashboardHeader 
                        summary={summary}
                    />
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <AddTransaction
                        onTransactionAdded={fetchDashboard}
                    />

                    <Transactionhistory transactions={history}/>
                </div>

            </main>

        </div>
       


           
      
        
    );
}

export default Dashboard;