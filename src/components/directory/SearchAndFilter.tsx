"use client";

import React, { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface FilterOptions {
  searchQuery: string;
  category?: string;
  city?: string;
  tags: string[];
}

export interface SearchAndFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
  categories: Array<{ value: string; label: string }>;
  cities: Array<{ value: string; label: string }>;
  tags: Array<{ value: string; label: string }>;
  initialFilters?: FilterOptions;
}

export function SearchAndFilter({
  onFilterChange,
  categories,
  cities,
  tags,
  initialFilters,
}: SearchAndFilterProps) {
  const [filters, setFilters] = useState<FilterOptions>(
    initialFilters || { searchQuery: "", tags: [] }
  );
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearchChange = (value: string) => {
    const newFilters = { ...filters, searchQuery: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCategoryChange = (value: string) => {
    const newFilters = { ...filters, category: value === "" ? undefined : value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCityChange = (value: string) => {
    const newFilters = { ...filters, city: value === "" ? undefined : value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleTagToggle = (tagValue: string) => {
    const newTags = filters.tags.includes(tagValue)
      ? filters.tags.filter((t) => t !== tagValue)
      : [...filters.tags, tagValue];
    const newFilters = { ...filters, tags: newTags };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const newFilters = { searchQuery: "", tags: [] };
    setFilters(newFilters);
    setShowAdvanced(false);
    onFilterChange(newFilters);
  };

  const hasActiveFilters =
    filters.searchQuery ||
    filters.category ||
    filters.city ||
    filters.tags.length > 0;

  return (
    <div dir="rtl" className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="חיפוש מקומות וקופונים..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="rounded-full bg-card pr-10 text-foreground transition-colors focus-visible:border-primary"
        />
      </div>

      {/* Quick Filters - Category & City */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            קטגוריה
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors focus-visible:border-primary"
          >
            <option value="">כל הקטגוריות</option>
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">
            עיר
          </label>
          <select
            value={filters.city || ""}
            onChange={(e) => handleCityChange(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors focus-visible:border-primary"
          >
            <option value="">כל הערים</option>
            {cities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Advanced Filters - Tags */}
      <div>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm font-medium text-primary hover:underline transition-colors"
        >
          {showAdvanced ? "הסתר" : "עוד אפשרויות"} - תגיות
        </button>

        {showAdvanced && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag.value}
                variant={
                  filters.tags.includes(tag.value) ? "default" : "outline"
                }
                className="cursor-pointer transition-colors hover:opacity-80"
                onClick={() => handleTagToggle(tag.value)}
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {filters.tags.length > 0 && (
              <>
                {filters.tags.length} תגיה
                {filters.tags.length !== 1 ? "ות" : ""}
              </>
            )}
            {filters.searchQuery && (
              <>
                {filters.tags.length > 0 && ", "}
                חיפוש: "{filters.searchQuery}"
              </>
            )}
            {filters.category && (
              <>
                {(filters.tags.length > 0 || filters.searchQuery) && ", "}
                {categories.find((c) => c.value === filters.category)?.label}
              </>
            )}
            {filters.city && (
              <>
                {(filters.tags.length > 0 ||
                  filters.searchQuery ||
                  filters.category) && ", "}
                {cities.find((c) => c.value === filters.city)?.label}
              </>
            )}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-xs"
          >
            <X className="size-3.5" />
            איפוס
          </Button>
        </div>
      )}
    </div>
  );
}
