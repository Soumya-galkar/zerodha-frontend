
import React, { useState } from "react"; import { Link, useNavigate } from "react-router-dom"; import axios from "axios"; import { ToastContainer, toast } from "react-toastify"; import Navbar from "../../Navbar"; import Footer from "../../Footer"; const Signup = () => { const navigate = useNavigate(); const [inputValue, setInputValue] = useState({ email: "", password: "", username: "", }); const { email, password, username } = inputValue; const handleOnChange = (e) => { const { name, value } = e.target; setInputValue({ ...inputValue, [name]: value, }); }; const handleError = (err) => toast.error(err, { position: "bottom-left", }); const handleSuccess = (msg) => toast.success(msg, { position: "bottom-right", }); const handleSubmit = async (e) => { e.preventDefault(); try { const { data } = await axios.post( "http://localhost:4000/signup", { ...inputValue, }, { withCredentials: true } ); const { success, message } = data; if (success) { handleSuccess(message); setTimeout(() => { navigate("/"); }, 1000); } else { handleError(message); } } catch (error) { console.log(error); } setInputValue({ ...inputValue, email: "", password: "", username: "", }); }; return (


<div className="container mt-5">
  <div className="row justify-content-center">
    <div className="col-md-5 shadow p-4 rounded bg-light">
      <h3 className="text-center mb-4">Signup Account</h3>

      <form onSubmit={handleSubmit} noValidate>
        
        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className={`form-control ${
              email === "" ? "" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                ? "is-valid"
                : "is-invalid"
            }`}
            value={email}
            placeholder="Enter your email"
            onChange={handleOnChange}
            required
          />
          <div className="invalid-feedback">
            Please enter a valid email.
          </div>
        </div>

        {/* Username */}
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            type="text"
            name="username"
            className={`form-control ${
              username === "" ? "" : username.length >= 3
                ? "is-valid"
                : "is-invalid"
            }`}
            value={username}
            placeholder="Enter your username"
            onChange={handleOnChange}
            required
          />
          <div className="invalid-feedback">
            Username must be at least 3 characters.
          </div>
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className={`form-control ${
              password === "" ? "" : password.length >= 6
                ? "is-valid"
                : "is-invalid"
            }`}
            value={password}
            placeholder="Enter your password"
            onChange={handleOnChange}
            required
          />
          <div className="invalid-feedback">
            Password must be at least 6 characters.
          </div>
        </div>

        <button onClick={()=>window.location.href="http://localhost:3001/"
        } type="submit" className="btn btn-primary w-100" >
          Submit
        </button>

        <div className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  </div>

  <ToastContainer />
</div>
); };
export default Signup;