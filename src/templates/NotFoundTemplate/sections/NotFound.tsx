import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4" dir="rtl">
      <div className="text-center max-w-2xl">
        {/* Large Emoji */}
        <div className="text-9xl mb-6">😕</div>
        
        {/* Title */}
        <h1 className="text-6xl font-bold text-foreground mb-4">
          404
        </h1>
        <h2 className="text-3xl font-semibold text-primary mb-6">
          דף לא נמצא
        </h2>
        
        {/* Description */}
        <p className="text-xl text-muted-foreground mb-12">
          דעתנו עליך! העמוד שחיפשת לא קיים או הועברה מקום.
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <Link 
            to="/Tili"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            ← חזור לעמוד הבית
          </Link>
          <Link 
            to="/Tili/search/all"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
          >
            🔍 חיפוש
          </Link>
        </div>

        {/* Helpful Tips */}
        <div className="bg-card border-2 border-primary/30 rounded-lg p-8 text-right">
          <h3 className="text-xl font-semibold text-foreground mb-4">💡 הצעות שימושיות:</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-muted-foreground">בדוק את הקישור בשוב</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-muted-foreground">חזור לעמוד הבית</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-muted-foreground">חפש את מה שחיפשת</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
