function FlourishSvg() {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 4 C 4 40, 4 60, 30 66 C 50 71, 40 88, 58 90"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M4 4 C 40 4, 60 4, 66 30 C 71 50, 88 40, 90 58"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M4 4 C 20 8, 24 24, 8 20"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="58" cy="90" r="2.2" fill="currentColor" />
      <circle cx="90" cy="58" r="2.2" fill="currentColor" />
      <path
        d="M30 66 C 34 60, 42 60, 44 68"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M66 30 C 60 34, 60 42, 68 44"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DecorativeFrame() {
  return (
    <div aria-hidden="true">
      <div className="frame-line hidden sm:block" />
      <div className="flourish-corner flourish-tl hidden sm:block">
        <FlourishSvg />
      </div>
      <div className="flourish-corner flourish-tr hidden sm:block">
        <FlourishSvg />
      </div>
      <div className="flourish-corner flourish-bl hidden sm:block">
        <FlourishSvg />
      </div>
      <div className="flourish-corner flourish-br hidden sm:block">
        <FlourishSvg />
      </div>
      <div className="paper-grain" />
    </div>
  );
}
