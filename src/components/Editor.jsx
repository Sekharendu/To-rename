import { useState, useRef, useCallback } from "react";
import { Square, X, MoreHorizontal } from "lucide-react";

const initialContent = `## Fundamentals

### Chapter 1: The Surprising Power of Atomic Habits

- British Cycling Team

- Started with companies not wanting to sell them gear because they were so bad

- In 5 years, won 60% of gold medals at Beijing and won 5 of 6 Tour de France races (never won before)

- Attributed to coach Dave Brailsford who preached 1 percent improvements

- 1 percent changes add up

  - .99 every day = .03`;

export default function Editor() {
  const [content, setContent] = useState(initialContent);
  const textareaRef = useRef(null);

  const lines = content.split("\n");
  const lineCount = lines.length;

  const handleChange = useCallback((e) => {
    setContent(e.target.value);
  }, []);

  const handleScroll = useCallback((e) => {
    const lineNumbers = document.getElementById("line-numbers");
    if (lineNumbers) {
      lineNumbers.scrollTop = e.target.scrollTop;
    }
  }, []);

  return (
    <div className="flex flex-col flex-1 h-full min-w-0">
      {/* Editor header */}
      <div className="flex items-center justify-between h-[36px] px-3 border-b border-dark-border shrink-0">
        <div className="flex items-center gap-2">
          <Square size={14} className="text-dark-text-muted" />
          <span className="text-sm text-dark-text-muted">Atomic Habits</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
            <X size={14} />
          </button>
          <button className="p-1 rounded hover:bg-dark-hover text-dark-text-muted hover:text-dark-text transition-colors">
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex flex-1 overflow-hidden bg-dark-editor">
        {/* Line numbers */}
        <div
          id="line-numbers"
          className="flex flex-col items-end pt-3 pr-3 pl-3 select-none overflow-hidden shrink-0"
          style={{ fontFamily: "'Courier New', Courier, monospace" }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div
              key={i}
              className="text-dark-line-num text-sm leading-6 h-6"
              style={{ fontSize: "13px" }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Text area */}
        <div className="flex-1 relative overflow-hidden">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            onScroll={handleScroll}
            spellCheck={false}
            className="absolute inset-0 w-full h-full resize-none bg-transparent text-dark-text pt-3 pr-4 pl-2 outline-none leading-6 overflow-auto"
            style={{
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: "13px",
              tabSize: 2,
            }}
          />
        </div>
      </div>
    </div>
  );
}
