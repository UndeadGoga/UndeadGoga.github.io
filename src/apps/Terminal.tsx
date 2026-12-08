import { ChevronRight, Command, Terminal as TerminalIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { executeCommand, getCommandNames } from "../terminal/commands";
import type { TerminalLine } from "../terminal/types";
import { useWindowManager } from "../window-manager/context";

let lineId = 0;

const initialLines: TerminalLine[] = [
  { id: lineId++, text: "SENTINEL OS virtual terminal", tone: "success" },
  { id: lineId++, text: "Read-only client interface. Type 'help' for available commands.", tone: "muted" },
];

export function Terminal() {
  const { open, close } = useWindowManager();
  const [lines, setLines] = useState<TerminalLine[]>(initialLines);
  const [input, setInput] = useState("");
  const [currentPath, setCurrentPath] = useState("/");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [completionIndex, setCompletionIndex] = useState(0);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => getCommandNames().filter((command) => command.startsWith(input.toLowerCase())), [input]);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [lines]);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const command = input.trim();
    if (!command) return;

    const result = executeCommand(command, { currentPath });
    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);
    setCompletionIndex(0);
    setInput("");

    if (result.nextPath === "__clear__") {
      setLines([]);
      return;
    }

    if (result.nextPath) setCurrentPath(result.nextPath);
    if (result.openApp) open(result.openApp);
    if (result.shouldExit) {
      close("terminal");
      return;
    }

    setLines((current) => [
      ...current,
      { id: lineId++, text: `${currentPath === "/" ? "~" : currentPath} $ ${command}`, tone: "input" },
      ...result.lines.map((line) => ({ id: lineId++, text: line.text, tone: line.tone ?? "output" })),
    ]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = Math.min(history.length, historyIndex + 1);
      setHistoryIndex(nextIndex === history.length ? -1 : nextIndex);
      setInput(nextIndex === history.length ? "" : history[nextIndex] ?? "");
    } else if (event.key === "Tab") {
      event.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[completionIndex % suggestions.length]);
        setCompletionIndex((current) => current + 1);
      }
    }
  };

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <header className="terminal-header">
        <span><TerminalIcon size={16} aria-hidden="true" /> visitor@sentinel:~{currentPath === "/" ? "" : currentPath}</span>
        <span className="terminal-readonly"><Command size={13} aria-hidden="true" /> VIRTUAL / READ-ONLY</span>
      </header>
      <div className="terminal-output" ref={outputRef} role="log" aria-live="polite">
        {lines.map((line) => <p className={`terminal-line terminal-line--${line.tone}`} key={line.id}>{line.text}</p>)}
      </div>
      <form className="terminal-input-row" onSubmit={submit}>
        <label htmlFor="terminal-command" className="terminal-prompt"><ChevronRight size={14} aria-hidden="true" /> visitor@sentinel:{currentPath === "/" ? "~" : currentPath}$</label>
        <input ref={inputRef} id="terminal-command" autoComplete="off" spellCheck={false} value={input} onChange={(event) => { setInput(event.target.value); setCompletionIndex(0); }} onKeyDown={handleKeyDown} aria-label="Virtual terminal command" />
      </form>
      {input && suggestions.length > 0 && <p className="terminal-hint">TAB: {suggestions.slice(0, 5).join(" · ")}</p>}
    </div>
  );
}
