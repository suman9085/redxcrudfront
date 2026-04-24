import React, { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";

export default function Listing() {
  const [products, setProducts] = useState([]);
  const [edit,setEdit] = useState(null)
  const navigate = useNavigate()

  //handleClicked back page
  function handleClicked(){
   navigate("/register")
  }

  //handleEdit
  function handleEdit(id){
    navigate(`/edit/${id}`)
  }

  //handleDelete
   async function handleDelete(id){
    try {
     const res = await fetch(`http://localhost:3000/users/${id}`,{
        method:"DELETE",
     })
     if(res.status === 200){
        alert("delete successfully")
        getProducts()
     }
    } catch (error) {
        console.log(error)
    }

  }
// data ko fetch kar rhe hai
  async function getProducts() {
    try {
      const res = await fetch(`http://localhost:3000/users`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="w-screen bg-gray-100 p-5">
        <button className="bg-black text-white py-1 rounded-2xl px-5" onClick={handleClicked}>Back</button>
      <div className="bg-white p-3 rounded-md">
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="text-left px-2">
              <th className="bg-gray-200 p-2">Name</th>
              <th className="bg-gray-200 p-2">Email</th>
              <th className="bg-gray-200 p-2">Phone</th>
              <th className="bg-gray-200 p-2">Action</th>
            </tr>
          </thead>
          <tbody>
    
            {products.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="p-2">{item?.name}</td>
                <td className="p-2">{item?.email}</td>
                <td className="p-2">{item?.phone}</td>
                <td className="p-2 space-x-1">
                  <button className="bg-teal-500 px-5 py-1 font-semibold text-white rounded-2xl hover:bg-teal-600"
                   onClick={()=>handleEdit(item?.id)}
                  >
                    Edit
                  </button>
                  <button className="bg-red-500 px-5 py-1 font-semibold text-white rounded-2xl hover:bg-red-600"
                  onClick={()=>handleDelete(item?.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
