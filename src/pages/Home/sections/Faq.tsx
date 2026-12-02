"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "item-1",
    question: "איך מממשים את הקופונים בעסק?",
    answer:
      "המימוש פשוט ונוח: לוחצים על כפתור \"קבלת קופון\" בכרטיס המקום, ומציגים את הקוד שמופיע על המסך לצוות העסק בעת ההזמנה או בקופה. אין צורך להדפיס שום דבר מראש.",
  },
  {
    id: "item-2",
    question: "איך אתם מוודאים את רמות הכשרות של המסעדות?",
    answer:
      "כל מקום באתר מציג את תעודת הכשרות הרשמית שלו (בד\"ץ, מהדרין או רבנות מקומית) יחד עם שם גוף הכשרות המפקח. אנו ממליצים תמיד לוודא את תוקף התעודה הפיזית במקום לפני הסעודה.",
  },
  {
    id: "item-3",
    question: "האם כל המקומות באתר סגורים בשבת?",
    answer:
      "בהחלט. Tili מיועד לשומרי מסורת, דתיים וחרדים, ולכן כל בתי העסק והאטרקציות המופיעים בפלטפורמה סגורים בשבתות ובמועדי ישראל ואינם מחללים שבת.",
  },
  {
    id: "item-4",
    question: "כיצד אוכל לדעת אם מקום נגיש לעגלות ילדים או לכיסאות גלגלים?",
    answer:
      "בכל כרטיס מקום מופיע סעיף נגישות מפורט. כמו כן, ניתן להפעיל בראש המדריך את מתג \"מקומות נגישים בלבד\" כדי לראות אך ורק אתרים עם מעברים מונגשים ומעליות.",
  },
  {
    id: "item-5",
    question: "מהם הטיפים שלכם לתכנון יום כיף משפחתי מוצלח בבין הזמנים?",
    answer:
      "אנו ממליצים לשלב אטרקציה אחת מרכזית בבוקר, עצירה לפיקניק או מסעדה כשרה בצהריים, ומסלול טבע קליל ומוצל לקראת שקיעה. מומלץ לוודא הגעה מוקדמת בימי עומס.",
  },
  {
    id: "item-6",
    question: "האם בעלי עסקים משלמים על הצגת הקופון באתר?",
    answer:
      "אנו מציעים מודל שיתוף פעולה גמיש והוגן לבעלי עסקים המעוניינים בחשיפה ממוקדת לקהל איכותי. פרטים מלאים ניתנים בעת ההרשמה בטופס ההצטרפות.",
  },
];

export default function Faq() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>({
    threshold: 0.15,
  });

  return (
    <section
      id="שאלות-נפוצות-וטיפים"
      data-nav="light"
      ref={ref}
      dir="rtl"
      className="bg-background text-foreground py-16 sm:py-20 border-t border-border overflow-x-clip"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header Block */}
          <div
            className={`text-center space-y-3 mb-10 sm:mb-12 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              מידע ושקיפות מלאה
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight">
              <span>שאלות נפוצות</span>{" "}
              <span className="text-muted-foreground font-normal">
                וטיפים לתכנון יום מושלם
              </span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              כל מה שחשוב לדעת על מימוש הקופונים, בדיקות הכשרות, שמירת השבת והנגישות באתר.
            </p>
          </div>

          {/* Accordion Stack */}
          <div
            className={`bg-card text-card-foreground rounded-xl border border-border px-6 sm:px-8 py-3 shadow-xs transition-all duration-700 delay-150 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  data-index={i}
                  className="border-border py-1.5 group"
                >
                  <AccordionTrigger className="text-base sm:text-lg font-medium text-foreground group-hover:text-primary transition-colors py-4 text-right no-underline hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 pt-1">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}