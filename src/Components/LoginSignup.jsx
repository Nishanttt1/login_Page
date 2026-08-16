import React, { useState } from "react";
import "./LoginSignup.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faUser, faLock } from "@fortawesome/free-solid-svg-icons";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      {action === "Login" ? null : (
        <div className="inputs">
          <div className="input">
            <FontAwesomeIcon icon={faUser} />
            <input type="text" placeholder="Name" />
          </div>
        </div>
      )}

      <div className="inputs">
        <div className="input">
          <FontAwesomeIcon icon={faEnvelope} />
          <input type="email" placeholder="Email" />
        </div>
      </div>

      <div className="inputs">
        <div className="input">
          <FontAwesomeIcon icon={faLock} />
          <input type="password" placeholder="Password" />
        </div>
      </div>

      {action === "Sign Up" ? null : (
        <div className="forgot">
          Forgot password? <button type="button">Click Here!</button>
        </div>
      )}

      <div className="submit-btn">
        <button
          type="button"
          className={action === "Login" ? "gray" : ""}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </button>
        <button
          type="button"
          className={action === "Sign Up" ? "gray" : ""}
          onClick={() => setAction("Login")}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginSignup;
