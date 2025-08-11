"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [disabled,setDisabled] = useState(false);

  useEffect(()=>{
    if(user.email.length > 0 && user.password.length > 0){
      setDisabled(false);
    }else{
      setDisabled(true);
    }
  },[user])

  async function handleLogin(){
    try{
      toast.loading("successfully logged in");
      const login = await axios.post("/api/users/login",user)
      console.log(login)
      router.push("/profile")
    }catch(e){
      console.log(e);
      toast.error("Invalid email or password");
    }
  }

  return (
    <>
      <div>
        <h1 className="text-center text-2xl font-bold py-10">
          {loading ? "Processing" : "Login"}
        </h1>
          <div className="w-60 grid grid-cols-1 gap-3 items-center justify-center mx-auto">
            <input
              type="email"
              placeholder="Email"
              className="text-black p-2 border-2 border-blue-500 rounded-md"
              value = {user.email}
              onChange = {(e)=>setUser({...user,email:e.target.value})}
            />
            <input
              type="password"
              placeholder="Password"
              className="text-black p-2 border-2 border-blue-500 rounded-md"
              value = {user.password}
              onChange = {(e)=>setUser({...user,password:e.target.value})}
            />
            <button
              type="submit"
              disabled = {disabled}
              className="bg-blue-500 text-white p-2 rounded-2xl cursor-pointer hover:bg-blue-600"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>
      </div>
    </>
  );
}
