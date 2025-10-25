import React, { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";

const LogInPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");
  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-tittle">
          <h1>{currState} </h1>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {currState === "Login" ? (
            <> </>
          ) : (
            <input type="text" placeholder="Enter Your Name" required />
          )}

          <input type="email" placeholder="Enter Your Email" required />
          <input type="password" placeholder="Enter your password " required />
        </div>
        <button>
          {" "}
          {currState === "Sign Up " ? "Create account" : "Login "}{" "}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p> By counting, I agree to the terms of use & privacy.</p>
        </div>

        {currState === "Login" ? (
          <p>
         
            Create a new account ? <span onClick={()=> setCurrState("Sign Up")}  > Click here</span>
          </p>
        ) : (
          <p>
            All ready have an account ? <span onClick={()=> setCurrState("Login") }> Login here </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LogInPopup;
