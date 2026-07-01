// import React, { useState } from 'react'

// const Login = () => {
//   const [email,setEmail] = useState('');
//   const [password,setPassword] = useState('');
//   return (
//      <div>
//       <h1>Sign In</h1>
//       <form>
//          <label for='email'>Email</label>
//         <input type='text' value={email} onChange={(e)=>{setEmail(e.target.value)}} />
//         <label for='password'>Password</label>
//         <input type='password' value={password} onChange={(e)=>{setPassword(e.target.value)}} />
//        <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default Login;

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await loginUser({
      email,
      password,
    });

    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));

    if (res.user.role === "worker") {
      navigate("/worker-dashboard");
    } else {
      navigate("/provider-dashboard");
    }
  } catch (error) {
    console.log(error);
  }
};
  return (
    // <div>
    //   <h1>Sign In</h1>

    //   <form onSubmit={handleLogin}>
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

    //     <button type="submit">Login</button>
    //   </form>
    // </div>
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-violet-50 to-purple-100 relative overflow-hidden px-4">

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-violet-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-violet-100 p-8">

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">💼</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue your career journey
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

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
                transition
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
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
                transition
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
            Login
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6"  onClick={()=>{navigate("/register")}} >
          Don't have an account?{" "}
          <span className="text-violet-600 font-semibold cursor-pointer hover:underline">
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;