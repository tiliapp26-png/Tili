import React from "react";

export default function NotFound() {
  return (
    <section style={{ 
      padding: "80px 20px", 
      textAlign: "center", 
      direction: "rtl",
      minHeight: "400px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{ fontSize: "72px", marginBottom: "20px" }}>😕</div>
      <h1 style={{ fontSize: "48px", margin: "0 0 10px 0", color: "#333" }}>404 - דף לא נמצא</h1>
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "30px" }}>
        דעתנו עליך! העמוד שחיפשת לא קיים או הועברה מקום.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginTop: "40px" }}>
        <a 
          href="/Tili"
          style={{
            padding: "15px 30px",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "4px",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          ← חזור לעמוד הבית
        </a>
        <a 
          href="/Tili/search"
          style={{
            padding: "15px 30px",
            backgroundColor: "#28a745",
            color: "white",
            borderRadius: "4px",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          🔍 חיפוש
        </a>
      </div>

      <div style={{
        marginTop: "60px",
        padding: "30px",
        backgroundColor: "#f0f8ff",
        borderRadius: "8px",
        border: "1px solid #0066cc",
        maxWidth: "600px"
      }}>
        <h3 style={{ color: "#0066cc", marginTop: 0 }}>💡 הצעות שימושיות:</h3>
        <ul style={{ textAlign: "right", display: "inline-block" }}>
          <li>✓ בדוק את הקישור בשוב</li>
          <li>✓ בחזור לעמוד הבית</li>
          <li>✓ חפש את מה שחיפשת</li>
        </ul>
      </div>
    </section>
  );
}
