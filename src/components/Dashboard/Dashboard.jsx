import DashboardHeader from "./DashboardHeader";

function Dashboard(){

    const username = localStorage.getItem("username")
    console.log(username)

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
                    <DashboardHeader/>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                </div>

            </main>

        </div>
       


           
      
        
    );
}

export default Dashboard;