import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone:""
  });
  const navigate = useNavigate();
  

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/users`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.status === 201) {
        navigate("/listing");
      }
    //   console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <form
        className="border border-gray-200 shadow p-5 rounded w-64"
        onSubmit={handleSubmit}
      >
        <h1 className="mb-4 text-lg font-semibold">Register Form</h1>

        <div className="mb-1">
          <label className="block mb-1">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-1">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-1">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
         <div className="mb-1">
          <label className="block mb-1">Phone</label>
          <input
            type="phone"
            className="w-full border border-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded w-full mt-3 cursor-pointer hover:cursor-pointer"
        >
          Register
        </button>
        <p className="text-sm mt-2">
          Already registered?{" "}
          <NavLink to="/listing" className="hover:underline">
            Click here
          </NavLink>
        </p>
      </form>
    </div>
  );
}

export default Register;
