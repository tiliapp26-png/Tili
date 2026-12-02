import React, { useState } from 'react';
import { ChevronDown, Menu, X, Star, ArrowRight } from 'lucide-react';

export function ModernLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const colors = {
    heroBg: '#101010',
    heroText: '#ffffff',
    primary: '#007cba',
    text: '#2D3748',
    textLight: '#718096',
    background: '#ffffff',
    bgLight: '#F7FAFC',
    border: '#E2E8F0'
  };

  const testimonials = [
    {
      name: 'דוד כהן',
      company: 'TechStart',
      rating: 5,
      text: 'הפתרון הזה שינה את הדרך שלנו לעבוד. תוצאות מדהימות!',
      avatar: '👨‍💼'
    },
    {
      name: 'שרה לוי',
      company: 'DesignCo',
      rating: 5,
      text: 'שימוש פשוט אך עוצמתי. בדיוק מה שחיפשנו.',
      avatar: '👩‍💼'
    },
    {
      name: 'אלי ברק',
      company: 'StartupHub',
      rating: 5,
      text: 'התמיכה טובה מאוד והשירות מעולה.',
      avatar: '👨‍🔧'
    }
  ];

  const features = [
    { title: 'קל להשתמש', description: 'ממשק אינטואיטיבי שכל אחד יכול להשתמש בו מיד', icon: '📱' },
    { title: 'מהיר וחזק', description: 'ביצועים מעולים גם עם כמויות גדולות של נתונים', icon: '⚡' },
    { title: 'עיצוב מודרני', description: 'ממשק יפה ונקי שעובד על כל התקן', icon: '🎨' },
    { title: 'בטוח ומאובטח', description: 'הנתונים שלך מוגנים בתקנים הגבוהים ביותר', icon: '🔒' },
    { title: 'ניתוח עמוק', description: 'דוחות מפורטים שעוזרים לך להבין את המצב', icon: '📊' },
    { title: 'שמות לעברית', description: 'תמיכה מלאה בעברית וכל השפות העיקריות', icon: '🌐' }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div dir="rtl" style={{ minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif', color: colors.text }}>
      {/* Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: colors.background,
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '20px 24px'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>
            🚀 TiliApp
          </div>
          
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="#features" style={{ textDecoration: 'none', color: colors.textLight, fontWeight: 500, transition: 'color 0.3s' }}>תכונות</a>
            <a href="#testimonials" style={{ textDecoration: 'none', color: colors.textLight, fontWeight: 500, transition: 'color 0.3s' }}>חוות דעה</a>
            <a href="#cta" style={{ textDecoration: 'none', color: colors.textLight, fontWeight: 500, transition: 'color 0.3s' }}>התחל עכשיו</a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div style={{ padding: '16px', backgroundColor: colors.bgLight }}>
            <a href="#features" style={{ display: 'block', padding: '8px', color: colors.text, textDecoration: 'none' }}>תכונות</a>
            <a href="#testimonials" style={{ display: 'block', padding: '8px', color: colors.text, textDecoration: 'none' }}>חוות דעה</a>
            <a href="#cta" style={{ display: 'block', padding: '8px', color: colors.text, textDecoration: 'none' }}>התחל עכשיו</a>
          </div>
        )}
      </header>

      {/* Hero Section - Blocksy Dark Pattern */}
      <section style={{
        backgroundColor: colors.heroBg,
        color: colors.heroText,
        padding: '96px 24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '48px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}>
            {/* Text Column */}
            <div>
              <p style={{ fontSize: '14px', fontWeight: 500, marginBottom: '16px', opacity: 0.75 }}>דולור מנה אוליקווה</p>
              <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '24px', lineHeight: 1.2 }}>
                הפתרון המושלם לעסק שלך
              </h1>
              <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '40px', lineHeight: 1.6 }}>
                פלטפורמה מודרנית, מהירה וקלה להשתמש שתעזור לך להגיע למטרות שלך בקלות ובמהירות
              </p>
              
              <div style={{ display: 'flex', gap: '24px' }}>
                <button style={{
                  fontWeight: 'bold',
                  padding: '16px 32px',
                  backgroundColor: '#ffffff',
                  color: '#101010',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s'
                }}>
                  התחל עכשיו →
                </button>
                <button style={{
                  fontWeight: 'bold',
                  padding: '16px 32px',
                  backgroundColor: 'transparent',
                  color: '#fefefe',
                  border: '2px solid #fefefe',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'background 0.3s'
                }}>
                  צפה בתיאור
                </button>
              </div>
            </div>

            {/* Stats Column */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '32px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>300+</p>
                <p style={{ opacity: 0.75 }}>לקוחות מרוצים</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>17k</p>
                <p style={{ opacity: 0.75 }}>שעות שימוש</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>83%</p>
                <p style={{ opacity: 0.75 }}>שיעור הצלחה</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>125+</p>
                <p style={{ opacity: 0.75 }}>תכונות</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '96px 24px', backgroundColor: colors.background }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: colors.primary, marginBottom: '24px' }}>
              ✨ תכונות עיקריות
            </h2>
            <p style={{ fontSize: '20px', color: colors.textLight }}>כל מה שאתה צריך במקום אחד</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: colors.bgLight,
                  padding: '32px',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${colors.primary}`,
                  transition: 'all 0.3s'
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '24px' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: colors.text }}>
                  {feature.title}
                </h3>
                <p style={{ color: colors.textLight, fontSize: '16px', lineHeight: 1.8 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" style={{ backgroundColor: colors.bgLight, padding: '96px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: colors.primary, marginBottom: '24px' }}>
              💬 חוות דעה מהלקוחות שלנו
            </h2>
            <p style={{ fontSize: '20px', color: colors.textLight }}>אנשים שבחרו בנו</p>
          </div>

          <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: colors.background, padding: '40px', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <span key={i} style={{ fontSize: '20px', color: '#FCD34D' }}>⭐</span>
              ))}
            </div>

            <p style={{ fontSize: '18px', fontStyle: 'italic', marginBottom: '24px', color: colors.textLight, lineHeight: 1.8 }}>
              "{testimonials[currentTestimonial].text}"
            </p>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', alignItems: 'center' }}>
              <div style={{ fontSize: '48px' }}>{testimonials[currentTestimonial].avatar}</div>
              <div>
                <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text }}>
                  {testimonials[currentTestimonial].name}
                </h4>
                <p style={{ color: colors.textLight, fontSize: '14px' }}>
                  {testimonials[currentTestimonial].company}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={prevTestimonial}
                style={{
                  padding: '8px',
                  backgroundColor: colors.bgLight,
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                ➜
              </button>
              <div style={{ display: 'flex', gap: '8px' }}>
                {testimonials.map((_, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: idx === currentTestimonial ? colors.primary : colors.border,
                      cursor: 'pointer',
                      transition: 'background 0.3s'
                    }}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                style={{
                  padding: '8px',
                  backgroundColor: colors.bgLight,
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transform: 'scaleX(-1)'
                }}
              >
                ➜
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" style={{
        background: `linear-gradient(135deg, ${colors.primary} 0%, #1a73e8 100%)`,
        color: 'white',
        padding: '96px 24px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '24px' }}>
            🚀 מוכן להתחיל?
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '40px', opacity: 0.95, maxWidth: '600px', margin: '0 auto 40px auto' }}>
            הצטרף לעשרות אנשים שכבר מרוויחים יותר עם TiliApp
          </p>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              fontWeight: 'bold',
              padding: '16px 32px',
              backgroundColor: 'white',
              color: colors.primary,
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              קבל חשבון חינמי
            </button>
            <button style={{
              fontWeight: 'bold',
              padding: '16px 32px',
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              צור קשר עם המכירות
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.text, color: 'white', padding: '64px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '48px',
            marginBottom: '48px'
          }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '24px' }}>קישורים</h3>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>עמוד הבית</a></li>
                <li style={{ marginBottom: '12px' }}><a href="#features" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>תכונות</a></li>
                <li style={{ marginBottom: '12px' }}><a href="#testimonials" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>חוות דעה</a></li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '24px' }}>עקוב אחרינו</h3>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>Facebook</a></li>
                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>Twitter</a></li>
                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>LinkedIn</a></li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '24px' }}>צור קשר</h3>
              <ul style={{ listStyle: 'none' }}>
                <li style={{ marginBottom: '12px' }}><a href="mailto:info@tili.co.il" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>info@tili.co.il</a></li>
                <li style={{ marginBottom: '12px' }}><a href="tel:+972-50-123-4567" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>972-50-123-4567</a></li>
                <li style={{ marginBottom: '12px' }}><a href="#" style={{ color: 'white', textDecoration: 'none', opacity: 0.75 }}>כתובת במפה</a></li>
              </ul>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '24px',
            textAlign: 'center',
            opacity: 0.8
          }}>
            <p>© 2024 TiliApp. All rights reserved. | Built with WordPress Design Patterns</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
