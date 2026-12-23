import { useEffect, useRef } from "react";

import { SongthaewButton } from "@/components/Songthaew";

/** A strip of road at the bottom of the window. The truck shows how far down the page you are. */
export function ScrollRoad() {
  const road = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    function drive() {
      const strip = road.current;
      if (!strip) return;
      const y = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      // The truck in the first picture is still on screen until about half a window down
      strip.toggleAttribute("data-open", y > window.innerHeight * 0.6);
      strip.style.setProperty("--progress", String(height > 0 ? Math.min(y / height, 1) : 0));
      strip.style.setProperty("--wheel", `${y * 1.5}deg`);
      if (y !== last) strip.style.setProperty("--facing", y > last ? "1" : "-1");
      last = y;
    }
    drive();
    window.addEventListener("scroll", drive, { passive: true });
    window.addEventListener("resize", drive);
    return () => {
      window.removeEventListener("scroll", drive);
      window.removeEventListener("resize", drive);
    };
  }, []);

  return (
    <div
      ref={road}
      className="scroll-road road pointer-events-none invisible fixed inset-x-0 bottom-0 z-20 h-7 translate-y-24 transition-[translate,visibility] duration-300 data-open:visible data-open:translate-y-0"
    >
      <div className="scroll-truck absolute bottom-1.5 left-0 w-24">
        <SongthaewButton className="pointer-events-auto" />
      </div>
    </div>
  );
}
