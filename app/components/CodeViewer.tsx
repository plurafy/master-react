import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";

export type SourceFile = {
  name: string;
  code: string;
  language: "css" | "tsx";
};

export const CodeViewer = ({ files }: { files: SourceFile[] }) => {
  const [activeFileName, setActiveFileName] = useState(files[0]?.name);
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "failed"
  >("idle");
  const activeFile =
    files.find((file) => file.name === activeFileName) ?? files[0];

  if (!activeFile) {
    return null;
  }

  const copyCode = async () => {
    if (!navigator.clipboard) {
      setCopyStatus("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1500);
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <section
      className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-gray-700 bg-slate-950 shadow-lg"
      aria-label="Source code"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-700 bg-slate-900">
        <div className="flex min-w-0 overflow-x-auto" role="tablist">
          {files.map((file) => (
            <button
              key={file.name}
              type="button"
              role="tab"
              aria-selected={file.name === activeFile.name}
              className={`shrink-0 border-b-2 px-4 py-3 font-mono text-xs ${
                file.name === activeFile.name
                  ? "border-sky-400 bg-slate-950 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => {
                setActiveFileName(file.name);
                setCopyStatus("idle");
              }}
            >
              {file.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mr-3 rounded-md px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white disabled:text-emerald-400"
          onClick={copyCode}
          disabled={copyStatus === "copied"}
        >
          {copyStatus === "copied"
            ? "Copied"
            : copyStatus === "failed"
              ? "Copy failed"
              : "Copy"}
        </button>
      </div>

      <Highlight
        theme={themes.nightOwl}
        code={activeFile.code.trimEnd()}
        language={activeFile.language}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} min-h-0 flex-1 overflow-auto p-4 text-sm leading-6`}
            style={style}
            tabIndex={0}
          >
            {tokens.map((line, lineIndex) => (
              <div
                key={lineIndex}
                {...getLineProps({ line })}
                className="table-row"
              >
                <span
                  className="table-cell w-10 select-none pr-4 text-right text-slate-600"
                  aria-hidden="true"
                >
                  {lineIndex + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </section>
  );
};
