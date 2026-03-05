import React from "react";
import "../styles.css";

function Welcome({ user }) {

  const logout = () => {
    localStorage.removeItem("username");
    window.location.reload();
  };

  return (
    <div className="container">
      <h2>Welcome {user} 🎉</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Welcome;