import React, { useState } from "react";

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState("all");
  const cities = ["תל אביב", "ירושלים", "חיפה", "בית שמש", "אשדוד", "רחובות"];
  const categories = [
    { id: "restaurants", label: "🍽️ מסעדות", emoji: "🍽️" },
    { id: "attractions", label: "🎢 אטרקציות", emoji: "🎢" },
    { id: "nature", label: "🏕️ טבע", emoji: "🏕️" },
  ];

  return (
    <main style={{ padding: "40px 20px", textAlign: "center", direction: "rtl", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>🎉 ברוכים הבאים לטילי!</h1>
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "40px" }}>
        אתר מקיף לתכנון טיולים, מסעדות ואטרקציות בישראל
      </p>

      <section style={{ 
        backgroundColor: "#f9f9f9", 
        padding: "30px", 
        borderRadius: "8px",
        marginBottom: "40px",
        border: "1px solid #ddd"
      }}>
        <h2 style={{ marginTop: 0 }}>בחר עיר להתחלה</h2>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "10px",
          marginBottom: "20px"
        }}>
          <button 
            onClick={() => setSelectedCity("all")}
            style={{
              padding: "12px",
              border: selectedCity === "all" ? "2px solid #007bff" : "1px solid #ddd",
              backgroundColor: selectedCity === "all" ? "#e7f3ff" : "white",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: selectedCity === "all" ? "bold" : "normal"
            }}
          >
            📍 כל הערים
          </button>
          {cities.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              style={{
                padding: "12px",
                border: selectedCity === city ? "2px solid #007bff" : "1px solid #ddd",
                backgroundColor: selectedCity === city ? "#e7f3ff" : "white",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: selectedCity === city ? "bold" : "normal"
              }}
            >
              {city}
            </button>
          ))}
        </div>

        {selectedCity !== "all" && (
          <p style={{ color: "#007bff", fontWeight: "bold", marginBottom: "20px" }}>
            בחרת את {selectedCity} ✓
          </p>
        )}
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>קטגוריות:</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}>
          {categories.map(cat => (
            <div
              key={cat.id}
              style={{
                padding: "30px",
                backgroundColor: "#fff",
                border: "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "48px", marginBottom: "10px" }}>{cat.emoji}</div>
              <h3 style={{ margin: "0", fontSize: "18px" }}>{cat.label}</h3>
              <a 
                href={`/Tili/search/${cat.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#007bff",
                  color: "white",
                  borderRadius: "4px",
                  textDecoration: "none",
                  fontSize: "14px"
                }}
              >
                חפש →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        backgroundColor: "#f0f8ff",
        padding: "30px",
        borderRadius: "8px",
        border: "1px solid #0066cc"
      }}>
        <h2 style={{ color: "#0066cc" }}>ℹ️ על האתר</h2>
        <p>טילי היא פלטפורמה המאפשרת לך:</p>
        <ul style={{ textAlign: "right", display: "inline-block" }}>
          <li>✓ חיפוש טיולים מחלקות שונות</li>
          <li>✓ מציאת מסעדות מומלצות</li>
          <li>✓ גילוי אטרקציות חדשות</li>
          <li>✓ קריאת ביקורות מהקהילה</li>
        </ul>
      </section>
    </main>
  );
}
