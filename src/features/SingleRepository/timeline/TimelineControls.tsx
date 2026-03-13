import { useSearchParams } from "react-router-dom";
import { useCallback, useRef, useEffect, useState } from "react";

type Props = {
  index: number;     // 1-based for UI
  maxIndex: number;  // 1-based for UI
};

export default function TimelineControls({ index, maxIndex }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [localIndex, setLocalIndex] = useState(index);

  // Sync local index when prop changes (e.g., URL param changes externally)
  useEffect(() => {
    setLocalIndex(index);
  }, [index]);

  const canSlide = maxIndex > 1;

  // Debounced onChange - waits 300ms after user stops dragging
  const debouncedOnChange = useCallback(
    (v: number) => {
      // Clear existing timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      // Set new timeout
      debounceTimeoutRef.current = setTimeout(() => {
        const next = new URLSearchParams(searchParams);
        next.set("index", String(v));
        setSearchParams(next, { replace: true });
      }, 300);
    },
    [searchParams, setSearchParams]
  );

  const handleChange = (v: number) => {
    // Update local state immediately for smooth UI feedback
    setLocalIndex(v);
    // Debounce the actual backend call
    debouncedOnChange(v);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex items-center gap-4 w-full p-4 bg-gray-900 rounded-lg">
      <div className="text-xs text-gray-400 min-w-15 text-center">
        {localIndex} / {maxIndex}
      </div>

      <div className="flex-1">
        <input
          type="range"
          min={1}
          max={Math.max(1, maxIndex)}
          value={Math.min(Math.max(localIndex, 1), Math.max(1, maxIndex))}
          onChange={(e) => {
            const v = parseInt(e.target.value, 10);
            if (!Number.isNaN(v)) handleChange(v);
          }}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          disabled={!canSlide}
          aria-label="timeline-scrubber"
        />
      </div>

      {!canSlide && <div className="text-xs text-gray-500">No timeline</div>}
    </div>
  );
}
