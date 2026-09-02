import React from 'react'
import {SquarePen } from 'lucide-react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useEffect } from 'react';
import {Link} from "react-router-dom"
import axios from 'axios';
import toast from 'react-hot-toast';
export default function User() {
    const [users , setUsers] = useState([]);

    useEffect(()=>{
       const fetchData = async()=>{
        try {
            const response = await axios.get("http://localhost:4000/api/get");
            setUsers(response.data.Userdata);
            
        } catch (error) {
            console.log("Error while in fetching Data", error)
            
        }
       }
       fetchData();

    },[])
     const deleteUser = async (userId) => {
      try {
        
       const res = await axios.delete(`http://localhost:4000/api/delete/${userId}`)

          setUsers((prevUser) => prevUser.filter((user)=> user._id !== userId));
          toast.success(res.data.message,{position:"top-left"})
       
         } catch (error) {
           
           console.log(error)
      }
       }
  return (  
   <div className="min-h-screen bg-gray-100 p-6">
  <div className="mx-auto max-w-7xl">

    {/* Header */}
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Users
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your registered users
        </p>
      </div>

      <Link to={"/add"}
        className="rounded-lg cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
      >
        <span>+ Add User</span>
      </Link>
    </div>

    {/* Table Card */}
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Table Responsive Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left  text-gray-600">

          {/* Table Head */}
          <thead className="bg-gray-50 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4 ">
                S.No
              </th>

              <th className="px-6 py-4 ">
                Name
              </th>

              <th className="px-6 py-4 ">
                Email
              </th>

              <th className="px-6 py-4 ">
                Age
              </th>

              <th className="px-6 py-4 ">
                Address
              </th>

              <th className="px-6 py-4 text-center ">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
          {users.map((user, index)=>(

          
            <tr key={user._id} className="transition hover:bg-gray-50">

              {/* S.No */}
              <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                {index +1}
              </td>

              {/* Name */}
              <td className="whitespace-nowrap px-6 py-4">{user.name} </td>

              {/* Email */}
              <td className="whitespace-nowrap px-6 py-4">
                {user.email}
              </td>

              {/* Age */}
              <td className="px-6 py-4">
                {user.age}
              </td>

              {/* Address */}
              <td className="px-6 py-4">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                  {user.address}
                </span>
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">

                  <Link to={`/update/${user._id}`}
                    className="rounded-lg cursor-pointer bg-blue-600 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-700 text-white"
                  >
                    <SquarePen />
                  </Link>

                  <button
                  onClick={() => deleteUser(user._id)}
                    className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-red-600 transition cursor-pointer hover:bg-red-600 text-white"
                  >
                    <Trash2/>
                  </button>

                </div>
              </td>

            </tr>
))}
          </tbody>
        </table>
      </div>

    </div>
  </div>
</div>
  )
}
