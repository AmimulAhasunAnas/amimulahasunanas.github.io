import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import { Reveal, useInView, usePrefersReducedMotion } from "./CyberComponents";

/* A quiet terminal strip — a nod to the SOC floor, kept as a content card.
   Lines type in sequence when scrolled into view (static under reduced motion). */

const LINES = [
  { prompt: "siem@soc:~$", text: "tail -f /var/log/detections.log" },
  { text: "[OK]  QRadar offense pipeline healthy — 0 dropped events", tone: "ok" },
  { text: "[OK]  Splunk indexers balanced — RF/SF met across the cluster", tone: "ok" },
  { text: "[OK]  20+ use cases firing on schedule, false positives −40%", tone: "ok" },
  { text: "[..]  Watching for the next adversary move", tone: "dim" },
] as const;

function useTypedLines(active: boolean, reduced: boolean) {
  const [shown, setShown] = useState<number[]>(LINES.map(() => 0));

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setShown(LINES.map((l) => l.text.length));
      return;
    }
    let line = 0;
    let char = 0;
    let timer = 0;
    const step = () => {
      if (line >= LINES.length) return;
      char += 1;
      const currentLine = line;
      const currentChar = char;
      setShown((prev) => {
        const next = [...prev];
        next[currentLine] = currentChar;
        return next;
      });
      if (char >= LINES[line].text.length) {
        line += 1;
        char = 0;
        timer = window.setTimeout(step, 260);
      } else {
        timer = window.setTimeout(step, 14);
      }
    };
    timer = window.setTimeout(step, 250);
    return () => window.clearTimeout(timer);
  }, [active, reduced]);

  return shown;
}

export default function ConsoleStrip() {
  const { ref, visible } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const shown = useTypedLines(visible, reduced);
  const activeLine = shown.findIndex((n, i) => n < LINES[i].text.length);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <Reveal>
        <div className="terminal-card" ref={ref}>
          <div className="terminal-head">
            <span className="terminal-dot bg-[#ff5f57]" aria-hidden />
            <span className="terminal-dot bg-[#febc2e]" aria-hidden />
            <span className="terminal-dot bg-[#28c840]" aria-hidden />
            <span className="ml-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-3">
              <Terminal className="h-3.5 w-3.5" aria-hidden />
              soc-console
            </span>
          </div>
          <div className="min-h-[132px] space-y-1.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
            {LINES.map((line, i) => {
              const text = line.text.slice(0, shown[i]);
              const typing = i === activeLine;
              if ("prompt" in line) {
                return (
                  <p key={i} className={`text-fg ${typing ? "caret" : ""}`}>
                    <span className="text-accent">{line.prompt}</span> {text}
                  </p>
                );
              }
              return (
                <p key={i} className={`${line.tone === "ok" ? "text-fg-2" : "text-fg-3"} ${typing ? "caret" : ""}`}>
                  {text}
                </p>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
