import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "./page.css";

const API_URL = process.env.REACT_APP_API_URL;
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL;


const Signup = () => {
  const navigate = useNavigate();

  //store input of form 
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });

  //bar bar ek ek cheez na likhni padi isiliye store kiya hai
  const { email, password, username } = inputValue;

  //user jo bhi input field me type karega wo store jo jayega
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  //ye toast function error ya success ka msg flash karte hai 
  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

    //main logic form submit
  const handleSubmit = async (e) => {
    console.log("Submit clicked");
    e.preventDefault();
    try {
      //send data to backend
      const { data } = await axios.post(
        `${API_URL}/signup`,
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      //backend se 3 cheeze aa rahi hai success true / false , msg , authentication token
      const { success, message , token } = data;

      //agar successfully signUp ho gaya to token save kar lo or redirect dashboard
      if (success) {
        localStorage.setItem("token", token);
        handleSuccess(message);
        setTimeout(() => {
           window.location.href = DASHBOARD_URL;
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
    }
    //reset input field after successfully 
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
      username: "",
    });
  };

  return (
    <div className="form_container">
      <h2>Signup Account</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Enter your email"
            onChange={handleOnChange}
          />
        </div>
        <div>
          <label htmlFor="email">Username</label>
          <input
            type="text"
            name="username"
            value={username}
            placeholder="Enter your username"
            onChange={handleOnChange}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password"
            onChange={handleOnChange}
          />
        </div>
        <button type="submit">Submit</button>
        <span>
          Already have an account? <Link to={"/login"}>Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Signup;