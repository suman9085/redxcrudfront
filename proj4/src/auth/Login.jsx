import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault();
    try {
      // console.log(email,password)
      const res = await fetch(`http://localhost:3000/users`);
      const data = await res.json();
      let users = data;
      let flag = false;
      for (let i = 0; i < users.length; ++i) {
        if (email === users[i].email && password === users[i].password) {
          flag = true;
          localStorage.setItem("auth",JSON.stringify(users[i]))
          break;
        } else {
          flag = false;
        }
      }
      if (flag) {
        alert("Login success");
        navigate("/dashboard")
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <form
        className="border border-gray-200 shadow p-5 rounded w-64"
        onSubmit={handleLogin}
      >
        <h1 className="mb-4 text-lg font-semibold">Login Form</h1>

        <div className="mb-1">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-1">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            autoComplete="off"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="bg-black text-white px-4 py-2 rounded w-full mt-3 cursor-pointer">
          Login
        </button>
        <p className="text-sm mt-2">
          Not registered?{" "}
          <NavLink to="/register" className="hover:underline">
            Click here
          </NavLink>
        </p>
      </form>
    </div>
  );
}

export default Login;
