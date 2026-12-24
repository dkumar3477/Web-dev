import Header from "./Component/Header";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

import { BrowserRouter ,Routes , Route } from "react-router-dom";
const App = () => {
  return (
    <>
    <BrowserRouter>
       <Header/>

       <Routes> 
          <Route path="/" element={<Home/>} />
          <Route path="/Register" element={<Register/>} />
           <Route path="/Login" element={<Login/>} />

        </Routes>
       
    </BrowserRouter>


      <Header/>
      <Login/>
      <Register/>
    </>
  )
}

export default App; 