// import {Link, useNavigate} from "react-router-dom"
// import { StepBack } from 'lucide-react';
// import { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";


// export default function AddUsers() {
//     const users = {
//     name: "",
//     email:"",
//     age:"",
//     address:"",

//   }
//   const [user , setUser] = useState(users)
//   const navigate = useNavigate();

//   const inputHandler = (e) => {
//         const {name ,  value} = e.target;
//            console.log(name ,  value)
        

//         setUser({...user, [name]: value});
//   };

// //   const sumbitForm = async(e)=>{
// //     e.preventDefault();
// //     await axios.post("http://localhost:4000/api/post", user)
// //     .then((response)=>{
// //       // console.log("User Created Sucessfully")
// //       toast.success(response.data.message,{position:"top-left"})
// //       navigate("/")
// //     })
// //     .catch((error) => {
// //   toast.error("User Already Exist",{position: "top-left",});
// // });}
//   return (
//     <div>
//       <div className="min-h-screen flex justify-center items-center bg-gray-100">
//       <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
//          <Link to="/"
//   className="flex items-center gap-2 px-4 py-2 mb-5 bg-gray-800 hover:bg-gray-600 text-white rounded-lg shadow-md transition-all duration-300 cursor-pointer"
// >
//   <StepBack size={18} />

//   <span>Back</span>
// </Link>
//         <h2 className="text-3xl font-bold text-center mb-6">
//           Add New User
//         </h2>

//         <form className="space-y-5" 
//         // onSubmit={sumbitForm}
//          >

//           <div>
//             <label
//               htmlFor="name"
//               className="block mb-2 font-semibold"
//             >
//               Name
//             </label>

//             <input
//             onChange={inputHandler}
//               id="name"
//               name="name"
//               type="text"
//               placeholder="Enter your name"
//               className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="email"
//               className="block mb-2 font-semibold"
//             >
//               Email
//             </label>

//             <input
//             onChange={inputHandler}
//               id="email"
//               name="email"
//               type="email"
//               placeholder="Enter your email"
//               className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <div>
//             <label
//               htmlFor="age"
//               className="block mb-2 font-semibold"
//             >
//               Age
//             </label>

//             <input
//             onChange={inputHandler}
//               id="age"
//               name="age"
//               type="number"
//               placeholder="Enter your age"
//               className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="address"
//               className="block mb-2 font-semibold"
//             >
//               Address
//             </label>

//             <input
//             onChange={inputHandler}
//               id="address"
//               name="address"
//               type="text"
//               placeholder="Enter your address"
//               className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <button type="sumbit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition duration-300 cursor-pointer"
//           >
//             Add User
//           </button>

//         </form>
//       </div>
//     </div>
//     </div>
//   )
// }
