import React from "react";

function GuestPage({ onLogin }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Welcome Guest</h2>

      <p>Please login to book your tickets.</p>

      <button onClick={onLogin}>Login</button>
    </div>
  );
}

export default GuestPage;