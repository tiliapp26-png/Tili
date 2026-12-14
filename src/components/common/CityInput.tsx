import { useId } from "react";
import { X } from "lucide-react";
import { LOCALITIES } from "@/lib/data/places-search";

/**
 * Type-to-search city box over every locality in Israel (native datalist: fast, accessible, works on phones).
 * `value` is the text in the box; the caller resolves it with resolveCity().
 */
export function CityInput({
  id,
  value,
  onChange,
  className = "",
  placeholder = "כל הערים והיישובים",
  "aria-label": ariaLabel,
}: {
  id?: string;
  value: string;
  onChange: (text: string) => void;
  className?: string;
  placeholder?: string;
  "aria-label"?: string;
}) {
  const auto = useId();
  const inputId = id ?? `${auto}-city`;
  const listId = `${inputId}-list`;
  return (
    <span className="relative flex w-full items-center">
      <input
        id={inputId}
        type="search"
        list={listId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        enterKeyHint="search"
        className={`w-full min-w-0 bg-transparent outline-none [&::-webkit-search-cancel-button]:hidden ${className}`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="ניקוי העיר"
          className="absolute left-0 grid size-7 place-items-center rounded-full text-muted-foreground hover:bg-primary/10 hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      )}
      <datalist id={listId}>
        {LOCALITIES.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
    </span>
  );
}
