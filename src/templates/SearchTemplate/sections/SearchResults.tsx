import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SearchResults() {
  const [searchTerm, setSearchTerm] = useState("");

  const mockResults = [
    { id: 1, title: "פיצה דל מונדו", category: "מסעדות", city: "תל אביב", rating: 4.5 },
    { id: 2, title: "אנטריקוט", category: "מסעדות", city: "תל אביב", rating: 4.8 },
    { id: 3, title: "סן סיטי", category: "אטרקציות", city: "ירושלים", rating: 4.2 },
    { id: 4, title: "טיול בנחל קדרון", category: "טבע", city: "ירושלים", rating: 4.6 },
  ];

  const filtered = mockResults.filter(item => 
    searchTerm === "" || 
    item.title.includes(searchTerm) || 
    item.category.includes(searchTerm)
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16" dir="rtl">
      <h2 className="text-3xl font-bold text-primary mb-8">🔍 חיפוש</h2>
      
      <div className="mb-12">
        <input
          type="text"
          placeholder="חפש טיול, מסעדה או אטרקציה..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-2xl px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(result => (
            <Link
              key={result.id}
              to={`/Tili/post/post/${result.id}`}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {result.title}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-sm text-muted-foreground">
                  📍 {result.city}
                </p>
                <p className="text-sm text-muted-foreground">
                  🏷️ {result.category}
                </p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <span className="text-sm font-medium text-primary">
                  {'⭐'.repeat(Math.floor(result.rating))} {result.rating}
                </span>
                <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                  קרא עוד →
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-2xl mb-2">😕 לא נמצאו תוצאות</p>
          <p className="text-muted-foreground">נסה לחפש משהו אחר</p>
        </div>
      )}
    </section>
  );
}
