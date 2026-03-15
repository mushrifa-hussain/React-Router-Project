import React from "react";

function Home() {
  const time = new Date().toLocaleTimeString();

  return (
    <div className="card">
      <h2>🏠 Welcome to Home Page</h2>
      <p>This is the main page of our router demo.</p>
      <p>Current Time: {time}</p>
    </div>
  );
}

export default Home;