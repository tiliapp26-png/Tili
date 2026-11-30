import React from "react";

export default function Header() {
  return (
    <header style={{ 
      padding: "20px", 
      backgroundColor: "#f5f5f5", 
      borderBottom: "1px solid #ddd",
      textAlign: "right",
      direction: "rtl"
    }}>
      <h1 style={{ margin: 0 }}>🗺️ טילי</h1>
      <p style={{ margin: "5px 0 0 0", color: "#666" }}>תכנון טיולים, מסעדות ואטרקציות</p>
    </header>
  );
}
