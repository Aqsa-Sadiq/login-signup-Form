import React from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function AuthForm({ isLogin, toggleForm }) {
  return (
    <div>
      <h2 className="title">{isLogin ? "Login" : "Create an Account"}</h2>
      {isLogin ? <LoginForm /> : <SignupForm />}

      <p className="toggle-text">
        {isLogin ? "Don’t have an account?" : "Already have an account?"}
        <button onClick={toggleForm} className="toggle-btn">
          {isLogin ? " Sign up" : " Login"}
        </button>
      </p>
    </div>
  );
}

export default AuthForm;