import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { config } from "../config/config.js";

function AuthForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const [mode, setMode] = useState("login");
  const [authError, setAuthError] = useState('');
  const [success, setSuccess] = useState('');

  const onsubmit = async (data) => {
    // console.log(data);
    if(mode === "signup") {
      try {
        const response = await axios.post(`${config.backendUrl}/auth/signup`, data, {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true
        });
        setSuccess(response.data.message);
      } catch (error) {
        console.log("ERROR SIGNING UP :: ", error);
        setAuthError("Something went wrong");
      }
      return;
    }
    if(mode === "login") {
      try {
        const response = await axios.post(`${config.backendUrl}/auth/login`, data, {
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true
        });
        navigate("/dashboard");  
      } catch (error) {
        console.log("ERROR LOGGING IN :: ", error);
        setAuthError("Something went wrong");
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
        const response = await axios.get(`${config.backendUrl}/auth/google/login`, {
            withCredentials: true
        });
        // console.log(response.data);
        window.location.href = response.data.url;
    } catch (error) {
        console.log("ERROR LOGGING IN VIA OAUTH :: ", error);
    }
  };

  const handleGoogleSignup = async () => {
    try {
        const response = await axios.get(`${config.backendUrl}/auth/google/signup`, {
            withCredentials: true
        });
        window.location.href = response.data.url;
    } catch (error) {
        console.log("ERROR SIGNING UP VIA OAUTH :: ", error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg">
      {authError && <p className="text-red-500">{authError}</p>}
      {success && <p className="text-green-500">{success}</p>}
      <h2 className="text-2xl font-bold mb-6 text-center">
        {mode === "login" ? "Login" : "Sign Up"}
      </h2>
      <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register("name", {
                required: { value: true, message: "Name is required" },
              })}
            />
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("email", {
              required: { value: true, message: "Email is required" },
            })}
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            {...register("password", {
              required: { value: true, message: "Password is required" },
            })}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>
      </form>
      <div className="flex flex-col sm:flex-row gap-2 mt-6">
        <button
          onClick={handleGoogleLogin}
          className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
        >
          Login with Google
        </button>
        <button
          onClick={handleGoogleSignup}
          className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
        >
          Sign Up with Google
        </button>
      </div>
      <div className="mt-6 text-center">
        {mode === "login" ? (
          <span>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="text-blue-600 hover:underline"
            >
              Sign Up
            </button>
          </span>
        ) : (
          <span>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-blue-600 hover:underline"
            >
              Login
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

export default AuthForm;
