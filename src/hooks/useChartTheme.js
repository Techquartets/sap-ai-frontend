import { useEffect, useState } from "react";
import { readCssVar } from "../theme";

function readChartTheme() {
  return {
    tick: readCssVar("--chart-tick", "#9CA3AF"),
    grid: readCssVar("--chart-grid", "rgba(255,255,255,0.06)"),
    cursor: readCssVar("--chart-cursor", "rgba(255,255,255,0.04)"),
  };
}

export default function useChartTheme() {
  const [theme, setTheme] = useState(readChartTheme);

  useEffect(() => {
    const update = () => setTheme(readChartTheme());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => observer.disconnect();
  }, []);

  return theme;
}
