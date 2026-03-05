import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";

function App() {

  const [user, setUser] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("username");

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  return (
    <div>
      {user ? (
        <Welcome user={user} />
      ) : (
        <Login setUser={setUser} />
      )}
    </div>
  );
}

export default App;