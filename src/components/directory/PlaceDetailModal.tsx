"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Globe,
  Clock,
  Star,
  Share2,
  Bookmark,
  Copy,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { type Place } from "@/lib/data/places";
import {
  isSaved,
  toggleSaved,
} from "@/lib/storage/savedItems";

export interface PlaceDetailModalProps {
  place: Place | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PlaceDetailModal({
  place,
  open,
  onOpenChange,
}: PlaceDetailModalProps) {
  const [isSaved_state, setIsSaved] = useState(place ? isSaved(place.id) : false);
  const [copied, setCopied] = useState(false);

  if (!place) return null;

  const handleSave = () => {
    const newState = toggleSaved(place.id, "place", place.name, { image: place.image, subtitle: place.description });
    setIsSaved(newState);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(place.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: place.name,
        text: place.description,
        url: window.location.href,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">{place.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image Placeholder */}
          {place.image && (
            <div className="h-48 w-full overflow-hidden rounded-lg bg-muted">
              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleSave}
              className="rounded-full"
            >
              <Bookmark
                className={`size-4 ${isSaved_state ? "fill-current" : ""}`}
              />
              {isSaved_state ? "שמור" : "שמור"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="rounded-full"
            >
              <Share2 className="size-4" />
              שתף
            </Button>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-muted-foreground">
            {place.description}
          </p>

          {/* Rating */}
          {place.rating && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 ${
                      i < Math.floor(place.rating!) ?
                        "fill-secondary text-secondary" :
                        "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">
                {place.rating} ({place.reviewCount} ביקורות)
              </span>
            </div>
          )}

          {/* Contact Info */}
          <div className="space-y-2.5 border-y border-border/40 py-4">
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <span className="text-sm">{place.phone}</span>
              <button
                onClick={handleCopy}
                className="ml-auto text-xs text-primary hover:underline"
              >
                {copied ? (
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="size-3.5" />
                    הועתק
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Copy className="size-3.5" />
                    העתק
                  </span>
                )}
              </button>
            </div>

            {place.address && (
              <div className="flex items-start gap-2">
                <MapPin className="size-4 shrink-0 text-primary" />
                <span className="text-sm">{place.address}</span>
              </div>
            )}

            {place.website && (
              <div className="flex items-center gap-2">
                <Globe className="size-4 text-primary" />
                <a
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  בקרו בעמוד הבית
                </a>
              </div>
            )}

            {place.hours && (
              <div className="flex items-start gap-2">
                <Clock className="size-4 text-primary" />
                <span className="text-sm">{place.hours}</span>
              </div>
            )}
          </div>

          {/* Kashrut Details */}
          {place.kosherDetails && (
            <div className="space-y-2 rounded-lg bg-muted/50 p-3">
              <h4 className="text-sm font-semibold">פרטי כשרות</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">רמה:</span>{" "}
                  {place.kosherDetails.level === "kosher" && "כשר"}
                  {place.kosherDetails.level === "mehadrin" && "כשר מהודר"}
                  {place.kosherDetails.level === "mehadrin-strict" && "מהודר בחומרא"}
                </p>
                {place.kosherDetails.certifier && (
                  <p>
                    <span className="font-medium text-foreground">מאשר:</span>{" "}
                    {place.kosherDetails.certifier}
                  </p>
                )}
                {place.kosherDetails.notes && (
                  <p>
                    <span className="font-medium text-foreground">הערות:</span>{" "}
                    {place.kosherDetails.notes}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {place.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {place.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Navigation Links */}
          {place.mapsUrl && (
            <Button
              asChild
              className="w-full rounded-full bg-primary text-primary-foreground"
            >
              <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer">
                ניווט עם Google Maps
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
