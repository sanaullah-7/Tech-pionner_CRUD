import  { useEffect, useState } from 'react'
import { Link,  useNavigate, useParams } from 'react-router-dom'
import { ArrowBigLeft } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function UpdateUser() {

  const users = {
    name: "",
    email:"",
    age:"",
    address:"",

  }     
  const [user , setUser] = useState(users)
  const navigate = useNavigate();
  const {id} = useParams()

  const inputHandler = (e) => {
        const {name ,  value} = e.target;
          // console.log(name ,  value)
        

        setUser({...user,  [name]: value});
  };

  useEffect(()=>{
      axios.get(`http://localhost:4000/api/get/${id}`)
      .then((res)=>{
        setUser(res.data.user)
      })
      .catch((err)=>{
        console.log(err)
        
      })

  },[id])


  const submitForm = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.put(
      `http://localhost:4000/api/update/${id}`,
      user
    );
    toast.success(response.data.message, {position: "top-left",});
    navigate("/");

  } catch (error) {
    // console.log(error);
    toast.error("User Already Exist", { position: "top-left",});
  }
};
  return (
     <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
         <Link to="/"
  className="flex items-center gap-2 px-4 py-2 mb-5 bg-gray-800 hover:bg-gray-600 text-white rounded-lg shadow-md transition-all duration-300 cursor-pointer"
>
 <ArrowBigLeft size={20} />
  <span>Back</span>
</Link>
        <h2 className="text-3xl font-bold text-center mb-6">
          Update User
        </h2>

        <form className="space-y-5" onSubmit={submitForm} >

          <div>
            <label
              htmlFor="name"
              className="block mb-2 font-semibold"
            >
              Name
            </label>

            <input
              onChange={inputHandler}
              value={user.name}
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block mb-2 font-semibold"
            >
              Email
            </label>

            <input
              onChange={inputHandler}
              value={user.email}

              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label
              htmlFor="age"
              className="block mb-2 font-semibold"
            >
              Age
            </label>

            <input
              onChange={inputHandler}
              value={user.age}
              
              id="age"
              name="age"
              type="number"
              placeholder="Enter your age"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="block mb-2 font-semibold"
            >
              Address
            </label>

            <input
              onChange={inputHandler}
              value={user.address}
             
              id="address"
              name="address"
              type="text"
              placeholder="Enter your address"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition duration-300 cursor-pointer"
          >
            Update User
          </button>

        </form>
      </div>
    </div>
  )
}
