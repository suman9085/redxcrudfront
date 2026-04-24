import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditUser() {
  const { id } = useParams(); // URL se ID lene ke liye
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  //handleback
  function handleBack(){
    // navigate("/register")
  }

  // purana data fetch data
  async function getProducts() {
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`);
      const data = await res.json();
      setFormData(data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  }

  useEffect(() => {
    getProducts();
  }, [id]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.status === 200) {
        alert("Updated Successfully!");
        navigate("/listing");
      }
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
        <h1 className="mb-4 text-lg font-semibold">Edit Form</h1>
        <div className="mb-1">
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            className="w-full border border-gray-300 px-2 py-1 rounded"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-1">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border border-gray-300 px-2 py-1 rounded"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-1">
          <label className="block mb-1">Phone</label>
          <input
            type="text"
            name="phone"
            className="w-full border border-gray-300 px-2 py-1 rounded"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded-2xl w-full mt-3 hover:cursor-pointer"
        >
          Update
        </button>
        
      </form><br/>
     
    </div>
  );
}

export default EditUser;
