import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { isItemSaved, SAVED_ITEMS_KEY, setItemSaved } from "../utils/savedItems";

type SaveButtonProps = {
  itemId: string;
  itemName: string;
  className?: string;
};

export function SaveButton({ itemId, itemName, className = "" }: SaveButtonProps) {
  const [saved, setSaved] = useState(() => isItemSaved(itemId));

  useEffect(() => {
    const syncSavedState = () => setSaved(isItemSaved(itemId));
    window.addEventListener(SAVED_ITEMS_KEY, syncSavedState);
    window.addEventListener("storage", syncSavedState);

    return () => {
      window.removeEventListener(SAVED_ITEMS_KEY, syncSavedState);
      window.removeEventListener("storage", syncSavedState);
    };
  }, [itemId]);

  const toggleSaved = () => {
    const nextSaved = !saved;
    setItemSaved(itemId, nextSaved);
    setSaved(nextSaved);
  };

  return (
    <button
      type="button"
      onClick={toggleSaved}
      aria-label={saved ? `Remove ${itemName} from saved items` : `Save ${itemName}`}
      aria-pressed={saved}
      title={saved ? "Remove from saved items" : "Save item"}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55ddc1] focus-visible:ring-offset-2 ${saved
        ? "border-[#55ddc1] bg-[#55ddc1] text-[#08231d]"
        : "border-white/20 bg-[#111922]/90 text-white hover:border-[#55ddc1] hover:text-[#55ddc1]"
        } ${className}`}
    >
      <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
