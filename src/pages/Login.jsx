
import { useState } from "react";

function Login() {

  // Login State
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  // Registration State
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  // Login Input Change
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  // Registration Input Change
  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  // Login Submit
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(loginData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Login successful!");

        setLoginData({
          email: "",
          password: ""
        });
      } else {
        alert(data.message || "Login failed!");
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert("Login backend is not connected!");
    }
  };

  // Registration Submit
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(registerData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Registration successful!");

        setRegisterData({
          name: "",
          email: "",
          phone: "",
          password: ""
        });
      } else {
        alert(data.message || "Registration failed!");
      }

    } catch (error) {
      console.error("Registration Error:", error);
      alert("Registration backend is not connected!");
    }
  };

  return (
    <>
      <div className="md:pb-10 bg-black pt-20 grid grid-cols-1 md:grid-cols-2">

        {/* LOGIN FORM */}
        <div>
          <form
            onSubmit={handleLogin}
            className="max-w-sm mx-auto shadow-[0_0_15px_rgba(255,255,255,0.5)] bg-gray-800 pt-10 pb-10 pl-10 pr-10 rounded-sm mb-10"
          >

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your email
              </label>

              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your password
              </label>

              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center mb-5 text-white">
              <input
                type="checkbox"
                required
                className="w-4 h-4"
              />

              <p className="ml-2 text-sm text-white">
                I agree with the terms and conditions.
              </p>
            </div>

            <button
              type="submit"
              className="text-white bg-blue-500 hover:bg-blue-700 rounded-lg text-sm px-4 py-2.5 cursor-pointer"
            >
              Login
            </button>

          </form>
        </div>

        {/* REGISTRATION FORM */}
        <div>
          <form
            onSubmit={handleRegister}
            className="max-w-sm mx-auto shadow-[0_0_15px_rgba(255,255,255,0.5)] bg-gray-800 pt-10 pb-10 pl-10 pr-10 rounded-sm mb-5"
          >

            <center>
              <h1 className="text-3xl text-white font-medium mb-3">
                REGISTRATION FORM
              </h1>
            </center>

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={registerData.name}
                onChange={handleRegisterChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={registerData.email}
                onChange={handleRegisterChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your Mobile Number
              </label>

              <input
                type="tel"
                name="phone"
                value={registerData.phone}
                onChange={handleRegisterChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your number"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2.5 text-3xl font-medium text-white">
                Your password
              </label>

              <input
                type="password"
                name="password"
                value={registerData.password}
                onChange={handleRegisterChange}
                className="bg-gray-800 border text-sm block w-full px-3 py-2.5 text-white"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex items-center mb-5 text-white">
              <input
                type="checkbox"
                required
                className="w-4 h-4"
              />

              <p className="ml-2 text-sm text-white">
                I agree with the terms and conditions.
              </p>
            </div>

            <button
              type="submit"
              className="text-white bg-blue-500 hover:bg-blue-700 rounded-lg text-sm px-4 py-2.5 cursor-pointer"
            >
              Register
            </button>

          </form>
        </div>

      </div>
    </>
  );
}

export default Login;
