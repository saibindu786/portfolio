import { useEffect, useState } from "react";

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-0 transition-transform duration-100 ease-out"
      style={{
        left: pos.x - 250,
        top: pos.y - 250,
        width: 500,
        height: 500,
        background:
          "radial-gradient(circle, rgba(80,180,255,0.10), rgba(150,100,255,0.06) 40%, transparent 70%)",
      }}
    />
  );
}