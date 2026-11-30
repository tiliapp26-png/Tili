import React from "react";
import { useParams } from "react-router-dom";

export default function SinglePost() {
  const { post_id } = useParams();

  const mockPosts: Record<string, any> = {
    "1": { title: "פיצה דל מונדו", city: "תל אביב", category: "מסעדות", rating: 4.5, description: "מסעדת פיצה איטלקית מדהימה בלב תל אביב" },
    "2": { title: "אנטריקוט", city: "תל אביב", category: "מסעדות", rating: 4.8, description: "מסעדת בשרים עם אווירה יוקרתית" },
    "3": { title: "סן סיטי", city: "ירושלים", category: "אטרקציות", rating: 4.2, description: "פארק קניות ובידור למשפחות" },
    "4": { title: "טיול בנחל קדרון", city: "ירושלים", category: "טבע", rating: 4.6, description: "טיול קנוניה משומר בנחל קדרון" },
  };

  const post = mockPosts[post_id || ""] || {
    title: "פוסט לא נמצא",
    city: "לא ידוע",
    category: "לא ידוע",
    rating: 0,
    description: "הפוסט שחיפשת לא קיים בבסיס הנתונים"
  };

  return (
    <article style={{ 
      padding: "40px 20px", 
      maxWidth: "800px", 
      margin: "0 auto", 
      direction: "rtl" 
    }}>
      <div style={{
        backgroundColor: "#f5f5f5",
        padding: "30px",
        borderRadius: "8px",
        marginBottom: "30px"
      }}>
        <h1 style={{ marginTop: 0, marginBottom: "15px" }}>{post.title}</h1>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "15px",
          marginBottom: "20px"
        }}>
          <div>
            <p style={{ margin: "0 0 5px 0", color: "#666", fontSize: "12px" }}>📍 עיר</p>
            <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold" }}>{post.city}</p>
          </div>
          <div>
            <p style={{ margin: "0 0 5px 0", color: "#666", fontSize: "12px" }}>🏷️ קטגוריה</p>
            <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold" }}>{post.category}</p>
          </div>
          <div>
            <p style={{ margin: "0 0 5px 0", color: "#666", fontSize: "12px" }}>⭐ דירוג</p>
            <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold" }}>
              {Array(Math.floor(post.rating)).fill("⭐").join("")} {post.rating}/5
            </p>
          </div>
        </div>
      </div>

      <section style={{ marginBottom: "30px" }}>
        <h2>תיאור</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#333" }}>
          {post.description}
        </p>
      </section>

      <section style={{ marginBottom: "30px" }}>
        <h2>פרטים נוספים</h2>
        <ul style={{ textAlign: "right" }}>
          <li>📱 טלפון: 03-123456</li>
          <li>🕐 שעות פתיחה: 10:00 - 22:00</li>
          <li>💰 טווח מחירים: ₪₪₪</li>
          <li>🌐 אתר: example.com</li>
        </ul>
      </section>

      <section style={{
        backgroundColor: "#fff9e6",
        padding: "20px",
        borderRadius: "8px",
        border: "1px solid #ffd700"
      }}>
        <h3 style={{ marginTop: 0 }}>💬 ביקורות מהקהילה</h3>
        <div style={{ padding: "15px", backgroundColor: "white", borderRadius: "4px", marginBottom: "10px" }}>
          <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>משה כהן</p>
          <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
            ⭐⭐⭐⭐⭐ אתר מדהים! מאוד מומלץ
          </p>
        </div>
        <div style={{ padding: "15px", backgroundColor: "white", borderRadius: "4px" }}>
          <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>שרה לוי</p>
          <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
            ⭐⭐⭐⭐ טוב מאוד, שווה בהחלט ביקור
          </p>
        </div>
      </section>

      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <a 
          href="/Tili"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#666",
            color: "white",
            borderRadius: "4px",
            textDecoration: "none",
            fontSize: "16px"
          }}
        >
          ← חזור לעמוד הבית
        </a>
      </div>
    </article>
  );
}
