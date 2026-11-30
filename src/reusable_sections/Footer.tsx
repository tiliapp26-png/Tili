import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">טילי</h3>
            <p className="text-sm text-muted-foreground">
              פלטפורמה מקיפה לתכנון טיולים, מסעדות ואטרקציות בישראל
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">ניווט</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/Tili/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  בית
                </Link>
              </li>
              <li>
                <Link to="/Tili/search/all" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  חיפוש
                </Link>
              </li>
              <li>
                <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  עלינו
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">צור קשר</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📧 info@tili.co.il</li>
              <li>📱 +972-50-123-4567</li>
              <li>📍 תל אביב, ישראל</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8">
          <p className="text-center text-xs text-muted-foreground">
            © 2026 טילי - כל הזכויות שמורות | <a href="#privacy" className="hover:text-primary transition-colors">מדיניות פרטיות</a> | <a href="#terms" className="hover:text-primary transition-colors">תנאי שימוש</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
