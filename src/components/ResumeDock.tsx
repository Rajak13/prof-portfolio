import { useState } from "react";
import { PORTFOLIO_CONFIG } from "../config/portfolio";

export function ResumeDock() {
  const [status, setStatus] = useState<
    "default" | "resume" | "copy" | "copied"
  >("default");
  const [imgFailed, setImgFailed] = useState(false);

  const labelText =
    status === "resume"
      ? "Click to download my resume"
      : status === "copy"
        ? "Please take my email with you"
        : status === "copied"
          ? "Email copied!"
          : PORTFOLIO_CONFIG.pillLabel;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setStatus("copied");
    } catch {
      window.location.href = `mailto:${PORTFOLIO_CONFIG.email}`;
    }
    window.setTimeout(() => setStatus("default"), 2000);
  };

  return (
    <div
      className="resume-dock"
      role="region"
      aria-label="Resume and contact dock"
    >
      <div className="resume-dock__avatar">
        {!imgFailed ? (
          <img
            src={PORTFOLIO_CONFIG.avatarUrl}
            alt={PORTFOLIO_CONFIG.name}
            onError={() => setImgFailed(true)}
          />
        ) : (
          "AR"
        )}
      </div>

      <span className="resume-dock__label">{labelText}</span>

      <div className="resume-dock__actions">
        <a
          href={PORTFOLIO_CONFIG.resumeUrl}
          download="Abdul-Razzaq-Ansari-CV.pdf"
          className="dock-icon-btn"
          aria-label="Download resume (PDF)"
          onMouseEnter={() => setStatus("resume")}
          onMouseLeave={() => setStatus("default")}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12" />
            <path d="m7 11 5 5 5-5" />
            <path d="M5 21h14" />
          </svg>
        </a>

        <button
          type="button"
          className="dock-icon-btn"
          aria-label="Copy email address"
          onClick={handleCopyEmail}
          onMouseEnter={() => status !== "copied" && setStatus("copy")}
          onMouseLeave={() => status !== "copied" && setStatus("default")}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
      </div>
    </div>
  );
}
