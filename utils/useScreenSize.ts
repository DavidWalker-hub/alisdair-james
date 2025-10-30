import { useState, useEffect } from "react";

export function useScreenSize() {
  const [size, setSize] = useState({
    width: typeof window === "undefined" ? 1200 : window.innerWidth,
    height: typeof window === "undefined" ? 800 : window.innerHeight,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () =>
        setSize({
          ...size,
          width: window.innerWidth,
          height: window.innerHeight,
        });
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  return size;
}
