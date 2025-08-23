import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        })
      })

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
        setEmail("");
        setPassword("");
        navigate("/dashboard")
      }
      else {
        toast.error(data.message);
      }
    }
    catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 text-white flex-col justify-center items-center p-10 relative"
      >
        <h1 className="text-4xl font-extrabold mb-6">MediTrack</h1>
        <p className="text-lg text-blue-100 max-w-md text-center">
          Your health, simplified. Track medical records, get AI-powered insights,
          and stay connected with trusted healthcare providers.
        </p>
        <motion.img
          src="https://sdmntprwestus3.oaiusercontent.com/files/00000000-31c8-61fd-babe-0a12e4d544ed/raw?se=2025-08-23T18%3A43%3A07Z&sp=r&sv=2024-08-04&sr=b&scid=857cbdf8-ef3c-54aa-89a5-40f54cb8c5b4&skoid=f28c0102-4d9d-4950-baf0-4a8e5f6cf9d4&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-22T19%3A50%3A21Z&ske=2025-08-23T19%3A50%3A21Z&sks=b&skv=2024-08-04&sig=dC18MpdWF/x9GhX1DUjcIQolxag0Gm08emRcnhjakvw%3D"
          alt="health illustration"
          className="mt-6 max-w-[45%] mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />

      </motion.div>
      
{/* Right Section (Form) */}
      <div className="flex-1 flex justify-center items-center bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-blue-50/90 p-10 rounded-2xl shadow-xl w-full max-w-md border border-blue-200"
  >
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Welcome Back 👋
          </h2>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-left text-gray-700 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-blue-300 bg-blue-50 focus:ring-2 focus:ring-blue-500 text-blue-900 outline-none placeholder-blue-400"
              />
            </div>
             <div>
              <label className="block text-left text-gray-700 font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-blue-300 bg-blue-50 focus:ring-2 focus:ring-blue-500 text-blue-900 outline-none placeholder-blue-400"
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
            >
              Login
            </motion.button>
          </form>
          <p className="text-blue-700 text-sm text-center mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Register here
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}



       

