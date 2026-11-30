import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState("all");
  const cities = ["תל אביב", "ירושלים", "חיפה", "בית שמש", "אשדוד", "רחובות"];
  const categories = [
    { id: "restaurants", label: "מסעדות", emoji: "🍽️", href: "/Tili/search/restaurants" },
    { id: "attractions", label: "אטרקציות", emoji: "🎢", href: "/Tili/search/attractions" },
    { id: "nature", label: "טבע", emoji: "🏕️", href: "/Tili/search/nature" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold text-primary mb-4">
            🎉 ברוכים הבאים לטילי!
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            אתר מקיף לתכנון טיולים, מסעדות ואטרקציות בישראל
          </p>
        </div>

        {/* City Selection */}
        <section className="bg-card border border-border rounded-lg p-8 mb-12 shadow-sm">
          <h2 className="text-2xl font-semibold text-foreground mb-6">בחר עיר להתחלה</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <button 
              onClick={() => setSelectedCity("all")}
              className={`p-3 rounded-lg border-2 transition-all font-medium ${
                selectedCity === "all" 
                  ? "border-primary bg-primary/10 text-primary" 
                  : "border-border bg-background hover:border-primary/50"
              }`}
            >
              📍 כל הערים
            </button>
            {cities.map(city => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`p-3 rounded-lg border-2 transition-all font-medium ${
                  selectedCity === city 
                    ? "border-primary bg-primary/10 text-primary" 
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                {city}
              </button>
            ))}
          </div>

          {selectedCity !== "all" && (
            <p className="text-primary font-semibold mt-6">
              בחרת את {selectedCity} ✓
            </p>
          )}
        </section>

        {/* Categories Grid */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">קטגוריות:</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={cat.href}
                className="group bg-card border border-border rounded-lg p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{cat.emoji}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {cat.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  חפש ותגלה עוד
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Info Section */}
        <section className="bg-card border-2 border-primary/30 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-6">ℹ️ על האתר</h2>
          <p className="text-muted-foreground mb-6">טילי היא פלטפורמה המאפשרת לך:</p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-foreground">חיפוש טיולים מחלקות שונות</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-foreground">מציאת מסעדות מומלצות</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-foreground">גילוי אטרקציות חדשות</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-foreground">קריאת ביקורות מהקהילה</span>
            </li>
          </ul>
        </section>
      </section>
    </main>
  );
}
