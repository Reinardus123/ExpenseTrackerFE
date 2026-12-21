import { Route, Routes } from "react-router-dom";
import Login from "./components/authComponent/Login";
import Register from "./components/authComponent/Register";
import Dashboard from "./components/Dashboard/Dashboard";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      

    </Routes>
  )
}

export default App;