import React from "react";
import { useParams, Link } from "react-router-dom";

export default function SinglePost() {
  const { post_id } = useParams();

  const mockPosts: Record<string, any> = {
    "1": { 
      title: "פיצה דל מונדו", 
      city: "תל אביב", 
      category: "מסעדות", 
      rating: 4.5, 
      description: "מסעדת פיצה איטלקית מדהימה בלב תל אביב, עם אווירה חמה וודוד.",
      phone: "03-123456",
      hours: "10:00 - 22:00",
      price: "₪₪₪"
    },
    "2": { 
      title: "אנטריקוט", 
      city: "תל אביב", 
      category: "מסעדות", 
      rating: 4.8, 
      description: "מסעדת בשרים עם אווירה יוקרתית וסגנון אירופאי קלאסי.",
      phone: "03-654321",
      hours: "12:00 - 23:30",
      price: "₪₪₪₪"
    },
    "3": { 
      title: "סן סיטי", 
      city: "ירושלים", 
      category: "אטרקציות", 
      rating: 4.2, 
      description: "פארק קניות ובידור למשפחות עם קולנוע וטיילת.",
      phone: "02-555666",
      hours: "10:00 - 22:00",
      price: "₪₪"
    },
    "4": { 
      title: "טיול בנחל קדרון", 
      city: "ירושלים", 
      category: "טבע", 
      rating: 4.6, 
      description: "טיול קנוניה משומר בנחל קדרון עם נופים יוקרתיים ומים קרים.",
      phone: "02-888999",
      hours: "08:00 - 17:00",
      price: "₪₪"
    },
  };

  const post = mockPosts[post_id || ""] || {
    title: "פוסט לא נמצא",
    city: "לא ידוע",
    category: "לא ידוע",
    rating: 0,
    description: "הפוסט שחיפשת לא קיים בבסיס הנתונים",
    phone: "N/A",
    hours: "N/A",
    price: "N/A"
  };

  return (
    <article className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        {/* Header */}
        <div className="bg-card border border-border rounded-lg p-8 mb-12 shadow-sm">
          <h1 className="text-4xl font-bold text-foreground mb-6">{post.title}</h1>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">📍 עיר</p>
              <p className="text-lg font-semibold text-foreground">{post.city}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">🏷️ קטגוריה</p>
              <p className="text-lg font-semibold text-foreground">{post.category}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">⭐ דירוג</p>
              <p className="text-lg font-semibold text-primary">
                {post.rating}/5
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">💰 טווח מחירים</p>
              <p className="text-lg font-semibold text-foreground">{post.price}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">תיאור</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.description}
          </p>
        </section>

        {/* Details */}
        <section className="bg-card border border-border rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">פרטים נוספים</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-2">📱 טלפון</p>
              <p className="text-foreground font-semibold">{post.phone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-2">🕐 שעות פתיחה</p>
              <p className="text-foreground font-semibold">{post.hours}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-2">🌐 טווח מחירים</p>
              <p className="text-foreground font-semibold">{post.price}</p>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">💬 ביקורות מהקהילה</h2>
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex justify-between items-start mb-3">
                <p className="font-semibold text-foreground">משה כהן</p>
                <span className="text-primary font-bold">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-muted-foreground">
                אתר מדהים! מאוד מומלץ וחוזר שוב!
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex justify-between items-start mb-3">
                <p className="font-semibold text-foreground">שרה לוי</p>
                <span className="text-primary font-bold">⭐⭐⭐⭐</span>
              </div>
              <p className="text-muted-foreground">
                טוב מאוד, שווה בהחלט ביקור. ממלא המלצה לחברים!
              </p>
            </div>
          </div>
        </section>

        {/* Back Button */}
        <div className="flex justify-center pt-8 border-t border-border">
          <Link 
            to="/Tili"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            ← חזור לעמוד הבית
          </Link>
        </div>
      </div>
    </article>
  );
}
