"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const getUser = async () => {
    const response = await axios.get("/api/users/profile");
    console.log(response.data);
    setUser(response.data.user);
  };
  useEffect(() => {
    getUser();
  }, []);
  async function handleLogout(){
    const response = await axios.get("/api/users/logout");
    console.log(response.data);
    if(response.data.success){
      toast.success("Logout successful");
      router.push("/login");
    }
  }
  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user?.name || "No name"}</p>
      <p>Email: {user?.email || "No email"}</p>
      <p>Verified: {user?.isVerified ? "Yes" : "No"}</p>
      <button className="bg-blue-500 text-white p-2 rounded-2xl cursor-pointer hover:bg-blue-600" onClick={handleLogout}>Logout</button>
    </div>
  );
}