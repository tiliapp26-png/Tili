import React from "react";

export default function Footer() {
  return (
    <footer style={{
      padding: "20px",
      backgroundColor: "#333",
      color: "white",
      textAlign: "right",
      direction: "rtl",
      marginTop: "40px",
      borderTop: "1px solid #555"
    }}>
      <p style={{ margin: 0 }}>© 2026 טילי - כל הזכויות שמורות</p>
      <p style={{ margin: "10px 0 0 0", fontSize: "12px", color: "#aaa" }}>
        אתר לתכנון טיולים ומסעדות בישראל
      </p>
    </footer>
  );
}
