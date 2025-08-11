"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
  const router = useRouter();
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [loading, setLoading] = useState(false);

    const handleSubmit = async() => {
    try {
      setLoading(true);
      const res = await axios.post("/api/users/signup", user);
      console.log("signup success");
      router.push("/login");
      toast.success("Signup successful");
    } catch (e) {
      console.log(e);
      toast.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.name.length > 0 &&
      user.email.length > 0 &&
      user.password.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);
  return (
    <>
      <div>
        <h1 className="text-center text-2xl font-bold py-10">
          {loading ? "Processing" : "Signup"}
        </h1>
      </div>
        <div className="w-60 grid grid-cols-1 gap-3 items-center justify-center mx-auto">
          <input
            className="text-black p-2 border-2 border-blue-500 rounded-md"
            type="text"
            placeholder="Name"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
          <input
            className="text-black p-2 border-2 border-blue-500 rounded-md"
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          <input
            className="text-black p-2 border-2 border-blue-500 rounded-md"
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
          <button
            type="submit"
            disabled={buttonDisabled}
            className="bg-blue-500 tˀext-ˀwhite p-2 rounded-2xl cursor-pointer hover:bg-blue-600"
            onClick={handleSubmit}
          >
            {buttonDisabled ? "No Signup" : "Signup"}
          </button>
          <Link href="/login" className="text-blue-500 mt-2 text-center">
            Login
          </Link>
        </div>
    </>
  );
}
