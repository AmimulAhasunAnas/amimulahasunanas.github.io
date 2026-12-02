import { Terminal } from "lucide-react";
import { Reveal } from "./CyberComponents";

/* A quiet terminal strip — a nod to the SOC floor, kept as a content card. */

const LINES = [
  { prompt: "siem@soc:~$", text: "tail -f /var/log/detections.log" },
  { text: "[OK]  QRadar offense pipeline healthy — 0 dropped events", tone: "ok" },
  { text: "[OK]  Splunk indexers balanced — RF/SF met across the cluster", tone: "ok" },
  { text: "[OK]  20+ use cases firing on schedule, false positives −40%", tone: "ok" },
  { text: "[..]  Watching for the next adversary move", tone: "dim" },
] as const;

export default function ConsoleStrip() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
      <Reveal>
        <div className="terminal-card">
          <div className="terminal-head">
            <span className="terminal-dot bg-[#ff5f57]" aria-hidden />
            <span className="terminal-dot bg-[#febc2e]" aria-hidden />
            <span className="terminal-dot bg-[#28c840]" aria-hidden />
            <span className="ml-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-3">
              <Terminal className="h-3.5 w-3.5" aria-hidden />
              soc-console
            </span>
          </div>
          <div className="space-y-1.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
            {LINES.map((line, i) =>
              "prompt" in line ? (
                <p key={i} className="text-fg">
                  <span className="text-accent">{line.prompt}</span> {line.text}
                </p>
              ) : (
                <p key={i} className={line.tone === "ok" ? "text-fg-2" : "text-fg-3"}>
                  {line.text}
                </p>
              ),
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
