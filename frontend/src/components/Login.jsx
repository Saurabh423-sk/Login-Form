import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from "axios";

import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const handleChanges = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/login", formData, { withCredentials: true });

      toast.success(res.data.msg + " ✅", { theme: "dark" });
      setFormData({ email: "", password: "" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <>
      <div className="h-screen flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-96 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
            Login
          </h2>
          <form onSubmit={submitHandler} className="flex flex-col gap-4">
            <input
              type="email"
              name="email"
              required
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChanges}
              className="w-full border px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />

            
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChanges}
                className="w-full border px-4 py-2 text-sm rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showPassword ?  <Eye size={16} /> : <EyeOff size={16} /> }
              </button>
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium text-center">
                {error}
              </p>
            )}

            <button className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 mt-3">
              Login
            </button>
          </form>
          <p className="text-xs text-gray-600 mt-4 text-center">
            I don't have an account
            <Link
              to="/register"
              className="text-indigo-600 text-sm font-semibold ml-1"
            >
              Register now
            </Link>
          </p>
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default Login;
