// import React, { useState } from 'react'

// const Register = () => {
//   const [name,setName] = useState('');
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');
//   const [role,setRole] = useState('worker');
//   const [phone,setPhone] = useState('');
//   const [city,setCity] = useState('');

//   const handleRegister = (e) =>{
//     e.preventDefault();

//   }
//   return (
//     <div>
//       <h1>Sign Up</h1>
//       <form>
//         <label for='name'>Name</label>
//         <input type='text' value={name} onChange={(e)=>{setName(e.target.value)}} />
//         <label for='email'>Email</label>
//         <input type='text' value={email} onChange={(e)=>{setEmail(e.target.value)}} />
//         <label for='password'>Password</label>
//         <input type='password' value={password} onChange={(e)=>{setPassword(e.target.value)}} />
//         <label for='role'>Join As :</label>
//         <select value={role} onChange={(e.target.value)}>
//           <option value="worker">Job Seeker</option>
//           <option value="employer">Job Provider</option>
//         </select>
//         <label for='phone'>Phone</label>
//         <input type='number' value={phone} onChange={(e)=>{setPhone(e.target.value)}} />
//         <label for='city'>City</label>
//         <input type='text' value={city} onChange={(e)=>{setCity(e.target.value)}} />
//            <button onClick={(e)=>{handleRegister}}>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default Register;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("worker");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await registerUser({
        name,
        email,
        password,
        role,
        phone,
        city,
      });

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
    }
  };

  return (
    // <div>
    //   <h1>Sign Up</h1>

    //   <form onSubmit={handleRegister}>
    //     <label htmlFor="name">Name</label>

    //     <input
    //       id="name"
    //       type="text"
    //       value={name}
    //       onChange={(e) => setName(e.target.value)}
    //     />

    //     <label htmlFor="email">Email</label>

    //     <input
    //       id="email"
    //       type="email"
    //       value={email}
    //       onChange={(e) => setEmail(e.target.value)}
    //     />

    //     <label htmlFor="password">Password</label>

    //     <input
    //       id="password"
    //       type="password"
    //       value={password}
    //       onChange={(e) => setPassword(e.target.value)}
    //     />

    //     <label htmlFor="role">Join As:</label>

    //     <select
    //       value={role}
    //       onChange={(e) => setRole(e.target.value)}
    //     >
    //       <option value="worker">Job Seeker</option>
    //       <option value="employer">Job Provider</option>
    //     </select>

    //     <label htmlFor="phone">Phone</label>

    //     <input
    //       id="phone"
    //       type="text"
    //       value={phone}
    //       onChange={(e) => setPhone(e.target.value)}
    //     />

    //     <label htmlFor="city">City</label>

    //     <input
    //       id="city"
    //       type="text"
    //       value={city}
    //       onChange={(e) => setCity(e.target.value)}
    //     />

    //     <button type="submit">Register</button>
    //   </form>
    // </div>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-violet-50 to-purple-100 relative overflow-hidden py-10 px-4">

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-violet-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-violet-100 p-8">

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚀</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join the platform and start your career journey
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Join As
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            >
              <option value="worker">Job Seeker</option>
              <option value="employer">Job Provider</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              City
            </label>

            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-700
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-violet-500
                focus:border-violet-500
              "
            />
          </div>

          <button
            type="submit"
            className="
              w-full
              py-3
              rounded-xl
              bg-violet-600
              text-white
              font-semibold
              hover:bg-violet-700
              hover:scale-[1.02]
              transition-all
              duration-300
              shadow-lg
              shadow-violet-200
            "
          >
            Create Account
          </button>
        </form>
        
        <p className="text-center text-gray-500 mt-6" onClick={()=>{navigate("/login");}}>
          Already have an account?{" "}
          <span className="text-violet-600 font-semibold cursor-pointer hover:underline">
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;