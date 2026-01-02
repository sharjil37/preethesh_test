import React from "react";
import "../App.css";

function HomePage() {
  const role = localStorage.getItem("userRole");

  return (
    <div className="home-container">
      <h1>Welcome {role}</h1>
      <p>You have successfully logged in.</p>
    </div>
  );
}

export default HomePage;

// Hello Bajil boi
