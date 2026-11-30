import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          <nav className="flex gap-6 items-center">
            <Link to="/Tili/" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
              🏠 בית
            </Link>
            <Link to="/Tili/search/all" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
              🔍 חיפוש
            </Link>
            <a href="#about" className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
              ℹ️ עלינו
            </a>
          </nav>
          
          <div className="text-right">
            <h1 className="text-3xl font-bold text-primary">🗺️ טילי</h1>
            <p className="text-xs text-muted-foreground font-medium">תכנון טיולים ומסעדות</p>
          </div>
        </div>
      </div>
    </header>
  );
}
