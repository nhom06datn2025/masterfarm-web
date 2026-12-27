import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AutoCardCarousel({
  items = [],
  renderItem,
  intervalMs = 4000,
  ariaLabel = 'Danh sách trượt tự động',
}) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(next, intervalMs);
    return () => clearInterval(timer);
  }, [paused, maxIndex, next, intervalMs]);

  if (!items.length) return null;

  const slideWidthPct = 100 / visibleCount;
  const totalStops = maxIndex + 1;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      {/* Viewport */}
      <div className="overflow-hidden py-2">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * slideWidthPct}%)` }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id || item.slug || idx}
              style={{ flex: `0 0 ${slideWidthPct}%` }}
              className="px-3"
            >
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next Arrows */}
      {maxIndex > 0 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Mục trước"
            className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#CBE8D2] bg-white text-[#0B5D2A] shadow-md transition hover:border-[#68bd46] hover:bg-[#68bd46] hover:text-white md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Mục tiếp theo"
            className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#CBE8D2] bg-white text-[#0B5D2A] shadow-md transition hover:border-[#68bd46] hover:bg-[#68bd46] hover:text-white md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {totalStops > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: totalStops }).map((_, stopIdx) => (
            <button
              key={stopIdx}
              type="button"
              onClick={() => setIndex(stopIdx)}
              aria-label={`Chuyển đến nhóm ${stopIdx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                stopIdx === index
                  ? 'w-7 bg-[#68bd46]'
                  : 'w-2.5 bg-[#CBE8D2] hover:bg-[#68bd46]/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
