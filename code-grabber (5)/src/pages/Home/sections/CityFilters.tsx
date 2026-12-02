"use client";

import React, { useState } from "react";
import { MapPin, Accessibility, Check } from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";

export default function CityFilters() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [
    { id: "kosher-restaurants", label: "מסעדות כשרות" },
    { id: "kids-attractions", label: "אטרקציות לילדים" },
    { id: "adult-attractions", label: "אטרקציות למבוגרים" },
    { id: "nature-trips", label: "טיולים בטבע" },
  ];

  const handleCategoryClick = (id: string) => {
    setActiveCategory((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="city-and-accessibility-filters"
      data-nav="light"
      dir="rtl"
      className="relative bg-background text-foreground overflow-x-clip pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Right Column (RTL Start, cols 1-7): Text, Value Proposition, Interactive Filters */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Header Device & Headline */}
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-400 fill-mode-both">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-3">
                Tili
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground font-medium max-w-xl leading-relaxed">
                טיולים, מסעדות ואטרקציות לפי עיר
              </p>
            </div>

            {/* Interactive Filter Console */}
            <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-card text-card-foreground rounded-lg border border-border shadow-sm animate-in fade-in duration-500 delay-150 fill-mode-both">
              {/* Top Controls Row: City dropdown & Accessibility toggle */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pb-5 border-b border-border">
                {/* City Selection Dropdown */}
                <div className="flex-1">
                  <label
                    htmlFor="city-select-trigger"
                    className="block text-xs font-semibold text-muted-foreground mb-1.5"
                  >
                    בחר עיר
                  </label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger
                      id="city-select-trigger"
                      className="w-full bg-background border-border text-foreground hover:border-primary/50 focus-visible:ring-ring transition-colors"
                      aria-label="בחר עיר לסינון"
                    >
                      <div className="flex items-center gap-2">
                        <MapPin
                          className="size-4 text-primary shrink-0"
                          aria-hidden="true"
                        />
                        <SelectValue placeholder="בחר עיר" />
                      </div>
                    </SelectTrigger>
                    <SelectContent
                      dir="rtl"
                      className="bg-popover text-popover-foreground border-border"
                    >
                      <SelectItem value="all">כל הערים</SelectItem>
                      <SelectItem value="shemesh">בית שמש</SelectItem>
                      <SelectItem value="ashdod">אשדוד</SelectItem>
                      <SelectItem value="rehovot">רחובות</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Accessibility Toggle */}
                <div className="sm:self-end">
                  <span className="hidden sm:block text-xs font-semibold text-transparent select-none mb-1.5">
                    סינון
                  </span>
                  <Button
                    type="button"
                    variant={accessibleOnly ? "default" : "outline"}
                    onClick={() => setAccessibleOnly(!accessibleOnly)}
                    aria-pressed={accessibleOnly}
                    className={`w-full sm:w-auto h-9 px-4 gap-2 transition-colors ${
                      accessibleOnly
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-background text-foreground border-border hover:bg-accent"
                    }`}
                  >
                    <Accessibility className="size-4 shrink-0" aria-hidden="true" />
                    <span className="font-medium">נגיש</span>
                    {accessibleOnly && (
                      <Check className="size-3.5 mr-1" aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Category Choice Pills */}
              <div className="pt-4">
                <span className="block text-xs font-semibold text-muted-foreground mb-2.5">
                  קטגוריות
                </span>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="סינון לפי קטגוריה"
                >
                  {categories.map((cat, i) => {
                    const isSelected = activeCategory === cat.id;
                    return (
                      <Button
                        key={cat.id}
                        data-index={i}
                        type="button"
                        variant={isSelected ? "default" : "secondary"}
                        size="sm"
                        onClick={() => handleCategoryClick(cat.id)}
                        aria-pressed={isSelected}
                        className={`transition-all duration-180 rounded-md text-sm ${
                          isSelected
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground border border-border/60"
                        }`}
                      >
                        {cat.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Left Column (RTL End, cols 8-12): Documentary warm family hiking photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-lg border border-border shadow-md aspect-16/9 lg:aspect-4/3 bg-muted">
              <img
                src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/edited-20ea9a.png"
                alt="משפחה דתית בטיול רגלי בשביל בטבע"
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-102"
              />
              {/* Subtle signature badge */}
              <div className="absolute bottom-3 right-3 bg-card/90 backdrop-blur-xs text-foreground px-3 py-1.5 rounded-md text-xs font-medium border border-border flex items-center gap-1.5 shadow-2xs">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                <span>טיולים וטבע בישראל</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}