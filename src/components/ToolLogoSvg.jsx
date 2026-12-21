export default function ToolLogoSvg({ name, className = "h-7 w-7" }) {
  const key = String(name || "").toLowerCase();

  if (key.includes("chatgpt") || key.includes("openai")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#111827" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.52 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.78.78 0 0 0 .79 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.69Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.4.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    );
  }

  if (key.includes("gemini")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="geminiRealGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <path
          d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
          fill="url(#geminiRealGrad)"
        />
      </svg>
    );
  }

  if (key.includes("meta")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="metaRealGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0081fb" />
            <stop offset="100%" stopColor="#0064e0" />
          </linearGradient>
        </defs>
        <path
          d="M3.2 14.8C3.2 10.7 5.7 7.2 8.4 7.2C10.5 7.2 11.8 9.2 12 10.4C12.2 9.2 13.5 7.2 15.6 7.2C18.3 7.2 20.8 10.7 20.8 14.8C20.8 17.3 19.3 18.8 17.3 18.8C15.1 18.8 13.7 16.8 12 13.7C10.3 16.8 8.9 18.8 6.7 18.8C4.7 18.8 3.2 17.3 3.2 14.8Z"
          stroke="url(#metaRealGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("power")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="12.5" width="4.2" height="8.5" rx="1.4" fill="#c87e00" />
        <rect x="9.9" y="8" width="4.2" height="13" rx="1.4" fill="#e6a800" />
        <rect x="15.8" y="3.5" width="4.2" height="17.5" rx="1.4" fill="#f5c418" />
      </svg>
    );
  }

  if (key.includes("notion")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M4.5 4.8L15.6 3.5L19.8 6.1V19.6L6.6 20.5L4.5 17.6V4.8Z"
          fill="#ffffff"
          stroke="#111827"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9 16.5V8.5H10.8L14.5 14V8.5H16.2V16.5H14.5L10.7 10.9V16.5H9Z" fill="#111827" />
      </svg>
    );
  }

  if (key.includes("langchain")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M9.5 14.5L7.4 16.6a3.1 3.1 0 0 1-4.4-4.4l2.1-2.1a3.1 3.1 0 0 1 4.4 0"
          stroke="#0f766e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M14.5 9.5l2.1-2.1a3.1 3.1 0 0 1 4.4 4.4l-2.1 2.1a3.1 3.1 0 0 1-4.4 0"
          stroke="#10b981"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M9.5 14.5l5-5" stroke="#14b8a6" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M11.9 2.5c-4.7 0-4.4 2-4.4 2l.01 2.1h4.5v.6H5.7s-3.1-.35-3.1 4.5c0 4.85 2.7 4.7 2.7 4.7h1.6v-2.25s-.09-2.7 2.65-2.7h4.55s2.55.04 2.55-2.47V4.95S16.95 2.5 11.9 2.5Zm-2.5 1.4a.82.82 0 1 1 0 1.64.82.82 0 0 1 0-1.64Z"
          fill="#3776ab"
        />
        <path
          d="M12.1 21.5c4.7 0 4.4-2 4.4-2l-.01-2.1h-4.5v-.6h6.3s3.1.35 3.1-4.5c0-4.85-2.7-4.7-2.7-4.7h-1.6v2.25s.09 2.7-2.65 2.7H10.1s-2.55-.04-2.55 2.47v3.98s-.35 2.45 4.55 2.45Zm2.5-1.4a.82.82 0 1 1 0-1.64.82.82 0 0 1 0 1.64Z"
          fill="#ffd43b"
        />
      </svg>
    );
  }

  if (key.includes("midjourney")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#1e293b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 17.5c2.2 1 4.4 1 6.5 0 2.1 1 4.3 1 6.5 0 1.7.8 3.4.9 5 .2" />
        <path d="M6 15.5c1.5-4 4.5-8.5 7-11-.3 4.2.3 7.8 1.5 11" />
        <path d="M14.5 15.5c.8-2.8 2.4-5.5 4-7.2-.1 2.7.2 5 .8 7.2" />
      </svg>
    );
  }

  if (key.includes("dall")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="9" width="4" height="6" rx="1" fill="#0ea5e9" />
        <rect x="6" y="9" width="4" height="6" rx="1" fill="#10b981" />
        <rect x="10" y="9" width="4" height="6" rx="1" fill="#facc15" />
        <rect x="14" y="9" width="4" height="6" rx="1" fill="#f97316" />
        <rect x="18" y="9" width="4" height="6" rx="1" fill="#ef4444" />
      </svg>
    );
  }

  if (key.includes("copilot")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M7.5 5.5C5 5.5 3.5 7.6 3.5 10.5c0 2.8 1.6 5 4.2 5h2.8l1.5-5c.4-1.4 0-5-4.5-5Z" fill="#0ea5e9" />
        <path d="M16.5 8.5c2.5 0 4 2.1 4 5 0 2.8-1.6 5-4.2 5h-2.8l-1.5-5c-.4-1.4 0-5 4.5-5Z" fill="#6366f1" />
        <circle cx="12" cy="12" r="3" fill="#facc15" />
      </svg>
    );
  }

  if (key.includes("zapier")) {
    return (
      <svg viewBox="0 0 24 24" className={className} stroke="#ff4f00" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
        <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
      </svg>
    );
  }

  // Automation gear
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#7c3aed" aria-hidden="true">
      <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1a7.03 7.03 0 0 0-1.69-.98l-.38-2.65A.49.49 0 0 0 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
    </svg>
  );
}
