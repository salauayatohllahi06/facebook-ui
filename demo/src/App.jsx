
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import { FaMeta } from "react-icons/fa6";
import Home from "./Home";
import heroImage from "./assets/facebook-hero.png";


function Login() {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  async function loginUser() {

  const data = new FormData();

  data.append("email", email);
  data.append("password", password);

  const response = await fetch(
    "http://localhost/facebook-ui/demo/backend/login.php",
    {
      method: "POST",
      body: data
    }
  );

  const result = await response.text();

  console.log(result);

  if (result.trim() === "Login successful") {
    navigate("/home");
  } else {
    alert(result);
  }
}

  return (
    <div className="min-h-screen bg-white">

      <main className="flex min-h-screen">


        <div className="hidden lg:flex w-2/3 border-r border-gray-300 flex-col">


          <div className="p-10">

            <div className="bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center text-5xl font-bold">
              f
            </div>

          </div>


          <div className="flex-1 flex items-center justify-center relative">


            <div className="absolute left-10 bottom-10">

              <h1 className="text-6xl font-bold leading-tight">

                Explore
                <br />

                the
                <br />

                things
                <br />

                <span className="text-blue-600">
                  you love
                </span>

                .

              </h1>

            </div>


            {/* Image */}

            <img
              src={heroImage}
              cursor-pointer
              alt="Facebook"
              className="w-150"
            />

          </div>


          {/* Languages */}

          <div className="border-t border-gray-300 p-6">

            <div className="flex justify-center gap-6 text-sm text-gray-500">

              <span>English (UK)</span>
              <span>Hausa</span>
              <span>Français (France)</span>
              <span>Português (Brasil)</span>
              <span>Español</span>
              <span>العربية</span>
              <span>Bahasa Indonesia</span>
              <span>More languages...</span>

            </div>

          </div>

        </div>



        <div className="w-full lg:w-1/3 flex items-center justify-center p-6">

          <div className="w-full max-w-md">


            <h2 className="text-lg font-semibold mb-6">
              Log in to Facebook
            </h2>



            <input
              type="text"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                p-4
                border
                border-gray-300
                rounded-2xl
                outline-none
                focus:border-blue-600
              "
            />



            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                p-4
                border
                border-gray-300
                rounded-2xl
                outline-none
                focus:border-blue-600
                mt-3
              "
            />

            <button
              onClick={loginUser}
              className="
                w-full
                bg-blue-600
                text-white
                p-3
                cursor-pointer
                rounded-full
                font-semibold
                mt-5
                hover:bg-blue-700
              "
            >
              Log in
            </button>



            <button
              className="
                block
                mx-auto
                cursor-pointer
                mt-5
                hover:underline
              "
            >
              Forgotten password?
            </button>



            <button
              onClick={() => navigate("/signup")}
              className="
                w-full
                cursor-pointer
                border
                border-blue-600
                text-blue-600
                p-3
                rounded-full
                font-semibold
                mt-16
                hover:bg-blue-50
              "
            >
              Create new account
            </button>



            <div className="flex justify-center items-center gap-1 mt-6">
            <FaMeta className="text-blue-600 text-xl" />
            <span>Meta</span>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}


function App() {

  return (

    <BrowserRouter>

          <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/home" element={<Home />} />

      </Routes>

    </BrowserRouter>

  );

}


export default App;