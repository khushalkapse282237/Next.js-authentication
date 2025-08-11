"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

export default function VerifyEmail() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");

  const handleVerifyEmail = async () => {
    try {
      const response = await axios.post("/api/users/verifyemail", { token });
      console.log(response);
      if (response.data.success) {
        toast.success("Email verified successfully");
        router.push("/login");
      } else {
        toast.error("Invalid token");
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold py-10">Verify Email</h1>
      <button
        className="bg-blue-500 text-white p-2 rounded-2xl cursor-pointer hover:bg-blue-600"
        onClick={handleVerifyEmail}
      >
        Click here to verify your email
      </button>
    </div>
  );
}
