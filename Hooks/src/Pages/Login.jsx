import { useState } from "react";

const Login = () => {

    const [userName,setUserName] = useState("");
    const [Password,setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const LogininDataPacket = {
            userName : userName,
            password : password,
        };
        console.log("Login Successfull" , LoginDataPAcket);
    };


  return (
    <>
      <from onSubmit={handleSubmit}/>
        <input 
        
        

        />
      <div>
         <input type=" " />
      </div>

    </>
  )
}

export default Login;