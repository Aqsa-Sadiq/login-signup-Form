import React, { useState } from "react";
import AuthForm from "./Components/AuthForm";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="container">
      <div className="form-box">
        <AuthForm isLogin={isLogin} toggleForm={toggleForm} />
      </div>
    </div>
  );
}

export default App;

