import { Route, Routes } from "react-router-dom";
import Login from "./components/authComponent/Login";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Login/>} />

    </Routes>
  )
}

export default App;