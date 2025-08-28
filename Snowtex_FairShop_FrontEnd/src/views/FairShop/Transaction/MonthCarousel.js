// src/components/MonthCarousel.jsx
import React, { useEffect, useRef } from "react";


const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export default function MonthCarousel({ data }) {
  const scrollerRef = useRef(null);

  useEffect(() => {
    if (!data || !scrollerRef.current) return;

    const items = [];
    for (const yearObj of data) {
      const y = yearObj.YearValue;
      for (const m of MONTHS) {
        const val = yearObj[m];
        if (val == null) continue;
        const shortYear = String(y).slice(-2);
        const displayVal =
          Number.isInteger(val) || Math.abs(val - Math.round(val)) < 1e-9
            ? Math.round(val)
            : val;
        items.push({ label: `${m}-${shortYear}`, value: displayVal });
      }
    }

    const scroller = scrollerRef.current;
    scroller.innerHTML = ""; // clear old

    const renderItems = (arr) => {
      return arr
        .map(
          (it) =>
            `<div class="item">
              <div class="meta">#${it.label} = </div>
              <div class="value">${it.value}.</div>
            </div>`
        )
        .join("");
    };

    // Duplicate for infinite scroll
    scroller.innerHTML =
      renderItems(items) + renderItems(items);

    const baseSecondsPerItem = 2;
    const totalItemCount = items.length || 1;
    const totalDuration = Math.max(
      8,
      Math.round(totalItemCount * baseSecondsPerItem)
    );
    scroller.style.setProperty("--duration", `${totalDuration}s`);
  }, [data]);

  return (
    <div className="carousel-wrap">
      <div className="viewport">
        <div className="scroller" ref={scrollerRef}></div>
      </div>
    </div>
  );
}
