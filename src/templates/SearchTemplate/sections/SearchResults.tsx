import React, { useState } from "react";

export default function SearchResults() {
  const [searchTerm, setSearchTerm] = useState("");

  const mockResults = [
    { id: 1, title: "פיצה דל מונדו", category: "מסעדות", city: "תל אביב", rating: 4.5 },
    { id: 2, title: "אנטריקוט", category: "מסעדות", city: "תל אביב", rating: 4.8 },
    { id: 3, title: "סן סיטי", category: "אטרקציות", city: "ירושלים", rating: 4.2 },
    { id: 4, title: "טיול בנחל קדרון", category: "טבע", city: "ירושלים", rating: 4.6 },
  ];

  return (
    <section style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto", direction: "rtl" }}>
      <h2 style={{ marginTop: 0 }}>🔍 חיפוש</h2>
      
      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="חפש טיול, מסעדה או אטרקציה..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "500px",
            padding: "12px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {mockResults
          .filter(item => 
            searchTerm === "" || 
            item.title.includes(searchTerm) || 
            item.category.includes(searchTerm)
          )
          .map(result => (
            <div
              key={result.id}
              style={{
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                textAlign: "right"
              }}
            >
              <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{result.title}</h3>
              <p style={{ margin: "5px 0", color: "#666", fontSize: "14px" }}>
                📍 {result.city}
              </p>
              <p style={{ margin: "5px 0", color: "#666", fontSize: "14px" }}>
                🏷️ {result.category}
              </p>
              <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #eee" }}>
                <span style={{ color: "#ffa500", fontSize: "16px" }}>
                  {'⭐'.repeat(Math.floor(result.rating))} {result.rating}
                </span>
              </div>
              <a
                href={`/Tili/post/post/${result.id}`}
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
                קרא עוד
              </a>
            </div>
          ))}
      </div>

      {mockResults.filter(item => 
        searchTerm === "" || 
        item.title.includes(searchTerm) || 
        item.category.includes(searchTerm)
      ).length === 0 && (
        <div style={{
          padding: "40px",
          textAlign: "center",
          color: "#999"
        }}>
          <p style={{ fontSize: "18px" }}>😕 לא נמצאו תוצאות</p>
          <p style={{ color: "#bbb" }}>נסה לחפש משהו אחר</p>
        </div>
      )}
    </section>
  );
}
