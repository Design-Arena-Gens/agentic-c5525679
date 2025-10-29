"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const CONFIG = {
  uiTitle: "Album Automation UI",
};

type LogEntry = {
  id: string;
  message: string;
  timestamp: Date;
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });

export default function HomePage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [panelVisible, setPanelVisible] = useState(true);
  const logBoxRef = useRef<HTMLTextAreaElement | null>(null);

  const logMessage = useCallback((message: string) => {
    setLogs((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        message,
        timestamp: new Date(),
      },
    ]);
  }, []);

  useEffect(() => {
    logMessage("UI panel is now visible.");
    logMessage("✅ Album Automation UI loaded.");
  }, [logMessage]);

  useEffect(() => {
    const logBox = logBoxRef.current;
    if (logBox) {
      logBox.scrollTop = logBox.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    if (logs.length === 0) {
      return;
    }

    const latest = logs[logs.length - 1];
    // Fallback logging for environments without the UI panel (mirrors ScriptUI behaviour)
    console.log(`[LOG] ${latest.message}`);
  }, [logs]);

  const combinedLogs = useMemo(
    () =>
      logs
        .map((entry) => `[${formatTime(entry.timestamp)}] ${entry.message}`)
        .join("\n"),
    [logs]
  );

  const handleStart = () => {
    window.alert("Start button clicked. ScriptUI is working.");
    logMessage("Start button clicked. ScriptUI is working.");
  };

  const handleClose = () => {
    logMessage("Panel hidden. Click \"Reopen Panel\" to show it again.");
    setPanelVisible(false);
  };

  const handleReopen = () => {
    setPanelVisible(true);
    logMessage("Panel reopened.");
  };

  return (
    <main className="page">
      <section className="panel-wrapper">
        <header className="panel-header">
          <h1>{CONFIG.uiTitle}</h1>
        </header>

        {panelVisible ? (
          <div className="panel">
            <div className="status-row" aria-live="polite">
              <span role="img" aria-label="status">
                ✅
              </span>
              <span>ScriptUI Loaded!</span>
            </div>

            <div className="controls">
              <button className="button button--primary" onClick={handleStart}>
                Start Processing
              </button>
              <button className="button" onClick={handleClose}>
                Close
              </button>
            </div>

            <div className="log-panel">
              <div className="log-panel__title">Log</div>
              <textarea
                aria-label="Log output"
                ref={logBoxRef}
                className="log-panel__textarea"
                value={combinedLogs}
                readOnly
              />
            </div>
          </div>
        ) : (
          <div className="panel panel--hidden">
            <p className="panel--hidden__text">The panel is hidden.</p>
            <button className="button button--primary" onClick={handleReopen}>
              Reopen Panel
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
